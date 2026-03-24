import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  // NEW STATES
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // GET products
  useEffect(() => {
    fetch("http://localhost:8081/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  // ADD or UPDATE
  const handleSubmit = () => {
    if (!name || !price) {
      alert("Enter product name and price");
      return;
    }

    if (editingId) {
      // UPDATE
      fetch(`http://localhost:8081/products/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price }),
      })
        .then((res) => res.json())
        .then((updatedProduct) => {
          setProducts(
            products.map((p) =>
              p.id === editingId ? updatedProduct : p
            )
          );
          setEditingId(null);
          setName("");
          setPrice("");
          setMessage("✏️ Product updated!");
        });
    } else {
      // ADD
      fetch("http://localhost:8081/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price }),
      })
        .then((res) => res.json())
        .then((newProduct) => {
          setProducts([...products, newProduct]);
          setName("");
          setPrice("");
          setMessage("✅ Product added!");
        });
    }
  };

  // DELETE
  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    fetch(`http://localhost:8081/products/${id}`, {
      method: "DELETE",
    }).then(() => {
      setProducts(products.filter((p) => p.id !== id));
      setMessage("🗑️ Product deleted!");
    });
  };

  // EDIT
  const editProduct = (p) => {
    setName(p.name);
    setPrice(p.price);
    setEditingId(p.id);
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Segoe UI, sans-serif",
        background: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        🛒 Product Manager
      </h1>

      {/* MESSAGE */}
      {message && (
        <p style={{ textAlign: "center", color: "green" }}>
          {message}
        </p>
      )}

      {/* FORM */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "200px",
          }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "120px",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            background: editingId ? "#ff9800" : "#4caf50",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "250px",
          display: "block",
          margin: "0 auto 20px auto",
        }}
      />

      {/* PRODUCTS */}
      {loading ? (
        <p style={{ textAlign: "center" }}>⏳ Loading...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {products.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          ).length === 0 ? (
            <p style={{ textAlign: "center", color: "gray" }}>
              🚫 No products found
            </p>
          ) : (
            products
              .filter((p) =>
                p.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((p) => (
                <div
                  key={p.id}
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    textAlign: "center",
                  }}
                >
                  <h3>{p.name}</h3>
                  <p style={{ fontWeight: "bold" }}>₹{p.price}</p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    <button
                      onClick={() => editProduct(p)}
                      style={{
                        background: "#2196f3",
                        color: "white",
                        border: "none",
                        padding: "8px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(p.id)}
                      style={{
                        background: "#f44336",
                        color: "white",
                        border: "none",
                        padding: "8px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;