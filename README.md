# TaskMaster Backend API

A simple and secure backend API built using **Node.js**, **Express**, and **MongoDB Atlas**.  
This API supports **User Authentication**, **Projects**, and **Tasks**, following a clean RESTful structure.

---

## 🚀 Features

### 🔐 User Authentication
- Register new users
- Login with JWT token
- Password hashing using bcrypt

### 📁 Projects
- Create, Read, Update, Delete (CRUD)
- Each project belongs to a specific user
- Protected routes

### ✅ Tasks
- Nested under projects
- CRUD operations
- Each task belongs to a project + user
- Ownership validation

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt password hashing

---

## 📦 Installation

```bash
npm install
