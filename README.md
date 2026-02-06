# TaskFlow – Full Stack Task Management Application

TaskFlow is a full-stack CRUD web application built to manage daily tasks.  
It demonstrates end-to-end integration between a React frontend, Node.js + Express backend, and a MySQL database.

This project was developed to understand the complete flow of a real-world full stack application and to explain it confidently in interviews.

---

## 🚀 Features

- Add new tasks
- View all tasks
- Mark tasks as completed
- Delete tasks
- Dynamic UI updates without page reload
- Clean card-based UI with dark background
- RESTful API design

---

## 🛠 Tech Stack

**Frontend**
- React
- JavaScript (ES6)
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MySQL

---

## 🧱 Application Architecture

React (Frontend)
↓ HTTP Requests (fetch API)
Node.js + Express (REST APIs)
↓ SQL Queries
MySQL Database


---

## 📁 Project Structure

taskflow-fullstack/
├── taskflow-backend/
│ ├── server.js
│ └── package.json
│
├── taskflow-frontend/
│ ├── src/
│ │ ├── App.js
│ │ └── App.css
│ └── package.json
│
└── README.md


---

## 🔄 API Endpoints

| HTTP Method | Endpoint      | Description                |
|------------|---------------|----------------------------|
| GET        | /tasks        | Fetch all tasks            |
| POST       | /tasks        | Add a new task             |
| PUT        | /tasks/:id    | Update task status         |
| DELETE     | /tasks/:id    | Delete a task              |

---

