# Mavi Solution - Full Stack Authentication App

A complete full-stack application with React frontend and Node.js/Express backend, featuring user authentication with email and address storage in MongoDB.

## 📋 Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Technologies Used](#technologies-used)

## ✨ Features

✅ **User Authentication**
- Secure signup with email and password
- Email-based login
- Password hashing with bcryptjs
- JWT token-based authentication

✅ **User Profile**
- Store email and physical address
- Protected dashboard showing user information
- Session management with localStorage

✅ **Modern UI**
- Beautiful responsive design
- Professional landing page
- Features showcase
- Smooth transitions and animations

✅ **Backend API**
- RESTful API with Express
- MongoDB integration
- Protected routes with JWT middleware
- Error handling

## 📁 Project Structure

```
mavi/
├── backend/                 # Node.js/Express server
│   ├── models/
│   │   └── User.js         # Mongoose User schema
│   ├── routes/
│   │   └── auth.js         # Authentication routes
│   ├── middleware/
│   │   └── auth.js         # JWT verification middleware
│   ├── server.js           # Express server setup
│   ├── package.json
│   └── .env                # Environment variables
│
├── src/                     # React frontend
│   ├── pages/
│   │   ├── Home.jsx        # Landing page
│   │   ├── Home.css
│   │   ├── Login.jsx       # Login form
│   │   ├── Signup.jsx      # Sign up form
│   │   ├── Auth.css
│   │   ├── Dashboard.jsx   # User dashboard
│   │   └── Dashboard.css
│   ├── App.jsx             # Main App with routing
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Git

## 📦 Installation

### Step 1: Navigate to Project

```bash
cd d:\react\mavi
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

## ⚙️ Configuration

### Backend Setup (.env)

The backend `.env` file is already created at `backend/.env`. Update it with your MongoDB URI:

```env
MONGODB_URI=mongodb://localhost:27017/mavi-db
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
```

**For MongoDB:**

#### Local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/mavi-db
```

#### MongoDB Atlas (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mavi-db?retryWrites=true&w=majority
```

### Frontend Configuration

The frontend is configured to connect to `http://localhost:5000` by default.

## 🚀 Running the Application

### Terminal 1 - Start Backend Server

```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

### Terminal 2 - Start Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 🔌 API Endpoints

### POST `/api/auth/signup`
Register a new user

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "address": "123 Main Street",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

### POST `/api/auth/login`
Login user

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### GET `/api/auth/me`
Get current user (requires JWT token)

## 🛠️ Technologies Used

**Frontend:** React 19, React Router 6, Axios, Vite
**Backend:** Node.js, Express, MongoDB, Mongoose, bcryptjs, JWT
**Database:** MongoDB

## 🔐 Security

✅ Password hashing with bcryptjs
✅ JWT token authentication
✅ Protected routes
✅ Input validation
✅ CORS protection

## 📝 User Data Stored

```
User:
- name (string)
- email (string, unique)
- address (string)
- password (hashed)
- createdAt (timestamp)
- updatedAt (timestamp)
```

## 🧪 Quick Test

1. Navigate to http://localhost:5173
2. Click "Sign Up"
3. Fill the form and submit
4. You'll be logged in and see your dashboard
5. Your data is stored in MongoDB!

Good luck with your interview! 🚀

