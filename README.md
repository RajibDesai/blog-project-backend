# 🚀 Blog Management API Backend

A robust, production-ready RESTful API for a Blog Management System built with **Node.js, Express.js, TypeScript, MongoDB, and Mongoose**. This project features Role-Based Access Control (RBAC), JWT Authentication, Zod Validation, and dynamic blog querying capabilities.

---

## 🌐 Live URL & Repository
- **Live Server:** [https://blog-project-backend-fxrv.onrender.com](https://blog-project-backend-fxrv.onrender.com)
- **GitHub Repository:** [https://github.com/RajibDesai/blog-project-backend](https://github.com/RajibDesai/blog-project-backend)
- **Project Overview Video:** [https://www.loom.com/share/9f1203f20d1b42a4a5e3f0e304274bb8](https://www.loom.com/share/9f1203f20d1b42a4a5e3f0e304274bb8)

---

## 🔑 Admin Credentials (For Testing)
- **Email:** `desai@example.com`
- **Password:** `mySecurePassword12345`

---

## ✨ Features
- **Authentication & Authorization:** Secure JWT-based authentication with bcrypt password hashing.
- **Role-Based Access Control (RBAC):** Distinct roles for `admin` and `user`.
- **Blog Operations:** CRUD operations for blogs with ownership checks.
- **Admin Privileges:** Admins can block users and delete any blog post.
- **Advanced Querying:** Search blogs by title/content, filter by author, and sort dynamically.
- **Validation:** Strict request data validation using **Zod**.
- **Global Error Handling:** Unified and consistent JSON error response format across all endpoints.

---

## 🛠️ Technology Stack
- **Language:** TypeScript
- **Runtime Environment:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose (ODM)
- **Authentication:** JSON Web Token (JWT) & bcrypt
- **Validation:** Zod

---

## 📖 API Endpoints Summary

### Auth Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and receive JWT

### Blog Routes (Public & User)
- `POST /api/blogs` - Create a blog (Logged-in User)
- `PATCH /api/blogs/:id` - Update own blog
- `DELETE /api/blogs/:id` - Delete own blog
- `GET /api/blogs` - Get all blogs (Supports `search`, `sortBy`, `sortOrder`, `filter`)

### Admin Routes
- `PATCH /api/admin/users/:userId/block` - Block a specific user
- `DELETE /api/admin/blogs/:id` - Delete any blog

---

## ⚙️ Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/RajibDesai/blog-project-backend.git](https://github.com/RajibDesai/blog-project-backend.git)
   cd blog-project-backend