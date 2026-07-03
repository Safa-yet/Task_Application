# Role-Based Authentication & Authorization System

A full-stack web application built with **React**, **Express.js**, **MongoDB**, and **JWT Authentication**. The application implements a secure role-based authentication and authorization system with three user roles: **User**, **Manager**, and **Admin**.

## 🚀 Features

### Authentication

* User registration with encrypted passwords using bcrypt
* Secure login using JWT
* Authentication with HTTP-only cookies
* Persistent user sessions
* Secure logout

### Role-Based Authorization

#### User

* Register and log in
* Access the Home page
* View their current role
* Submit a request to become a Manager
* View the status of their role request

#### Manager

* Access all User features
* Create new posts
* Manage posts

#### Admin

* View all role change requests
* Approve or reject Manager requests
* Automatically update user roles after approval

---

## 📄 Pages

### Home Page

* Displays user information
* Shows the current user role
* Allows Users to request Manager access
* Displays request status (Pending, Approved, or Rejected)

### Posting Page

* Accessible only by Managers (and Admins if permitted)
* Create and manage posts
* Protected through role-based authorization

---

## 🛠️ Tech Stack

### Frontend

* React
* React Router
* Context API
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB (Official Node.js Driver)
* JWT (JSON Web Token)
* bcrypt
* cookie-parser
* CORS

---

## 📁 Project Structure

```text
project-root
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── layouts
│   │   ├── routes
│   │   ├── hooks
│   │   ├── context
│   │   ├── services
│   │   └── utils
│   │
│   └── package.json
│
├── server
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   ├── utils
│   │   └── app.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔐 User Roles

| Role    | Permissions                                    |
| ------- | ---------------------------------------------- |
| User    | View Home page, submit Manager request         |
| Manager | All User permissions + Create and manage posts |
| Admin   | Manage role requests and update user roles     |

---

## 📦 Installation

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_LINK>
```

### Move into the project

```bash
cd project-folder
```

---

## Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000

DB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173
```

Start the backend server.

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## API Overview

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`
* POST `/api/auth/logout`
* GET `/api/auth/me`

### Role Requests

* POST `/api/role-request`
* GET `/api/role-request`
* PATCH `/api/role-request/:id`

### Posts

* GET `/api/posts`
* POST `/api/posts`
* PATCH `/api/posts/:id`
* DELETE `/api/posts/:id`

---

## Authentication Flow

```text
Register
        │
        ▼
User Created
        │
        ▼
Login
        │
        ▼
JWT Generated
        │
        ▼
HTTP-only Cookie
        │
        ▼
Authenticated User
```

---

## Role Request Flow

```text
User
    │
    ▼
Submit Manager Request
    │
    ▼
Pending
    │
    ▼
Admin Review
    │
 ┌──┴─────┐
 │        │
 ▼        ▼
Approve  Reject
 │
 ▼
User Role Updated
 │
 ▼
Manager Access Granted
```

---

## Security Features

* Password hashing with bcrypt
* JWT authentication
* HTTP-only cookies
* Protected API routes
* Role-based authorization
* Input validation
* Secure CORS configuration

---

## Future Improvements

* Email verification
* Password reset
* Refresh tokens
* User profile management
* Search and filtering
* Pagination
* Unit and integration testing

---

## Live Demo

Frontend: **YOUR_FRONTEND_URL**

Backend: **YOUR_BACKEND_URL**

---

## Repository

GitHub: **YOUR_GITHUB_REPOSITORY_LINK**

---

## Author

**Md Safayet**

Thank you for reviewing this project. Feedback and suggestions are always welcome.
