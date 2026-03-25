# Product Management Web Application
 # Full Stack Product Manager

A full-stack web application to manage products with **Add, Edit, Delete, and View** functionality using modern technologies.

---

## Features

* Add new products
* Edit existing products
* Delete products
* View product list
* REST API integration
* Real-time UI updates

---

## Tech Stack

### Frontend

* React.js
* HTML, CSS, JavaScript

### Backend

* Spring Boot
* Java
* REST APIs

### Database

* H2 / MySQL (depending on configuration)

---

## Project Structure

```
demo/
 ├── src/main/java/com/example/demo
 │   ├── controller
 │   ├── model
 │   ├── repository
 │
frontend/
 ├── src/
 │   ├── App.js
 │   ├── index.js
```

---

## Setup Instructions

### Backend (Spring Boot)

1. Open project in IntelliJ
2. Run `DemoApplication.java`
3. Server runs on:

```
http://localhost:8081
```

---

### Frontend (React)

```
cd frontend
npm install
npm start
```

Runs on:

```
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| GET    | /products      | Get all products |
| POST   | /products      | Add product      |
| PUT    | /products/{id} | Update product   |
| DELETE | /products/{id} | Delete product   |

---

## Future Improvements

* Authentication (Login/Register)
* Dashboard analytics
* Deploy frontend & backend
* Cart functionality

---

## Author

**Santhosh Prasann**
