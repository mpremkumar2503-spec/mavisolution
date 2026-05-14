# ✅ Setup Checklist

Use this checklist to verify your project is set up correctly before running.

## Prerequisites

- [ ] Node.js v14+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MongoDB running locally or MongoDB Atlas account ready
- [ ] Port 5000 available (Backend)
- [ ] Port 5173 available (Frontend - Vite)

## Frontend Setup

- [ ] `package.json` exists in root folder
- [ ] `node_modules/` folder exists after running `npm install`
- [ ] `src/pages/` folder contains:
  - [ ] Home.jsx
  - [ ] Login.jsx
  - [ ] Signup.jsx
  - [ ] Dashboard.jsx
- [ ] `src/App.jsx` has React Router setup
- [ ] `src/main.jsx` is the entry point
- [ ] All CSS files exist

## Backend Setup

- [ ] `backend/` folder exists
- [ ] `backend/package.json` exists
- [ ] `backend/node_modules/` folder exists after running `npm install`
- [ ] `backend/.env` file exists with:
  - [ ] MONGODB_URI set correctly
  - [ ] JWT_SECRET defined
  - [ ] PORT=5000
- [ ] `backend/server.js` exists
- [ ] `backend/models/User.js` exists with schema
- [ ] `backend/routes/auth.js` exists with endpoints:
  - [ ] POST /api/auth/signup
  - [ ] POST /api/auth/login
  - [ ] GET /api/auth/me
- [ ] `backend/middleware/auth.js` exists

## Database Setup

- [ ] MongoDB is running (local test: `mongodb://localhost:27017`)
- [ ] OR MongoDB Atlas connection string is ready
- [ ] Connection string properly set in `backend/.env`

## Testing Steps

### 1. Start Backend
```powershell
cd backend
npm start
```
- [ ] See "MongoDB connected"
- [ ] See "Server running on port 5000"
- [ ] No errors in console

### 2. Start Frontend
```powershell
npm run dev
```
- [ ] See Vite startup message
- [ ] No errors in console

### 3. Test Frontend
- [ ] http://localhost:5173 opens in browser
- [ ] Home page loads with navbar
- [ ] Can click on "Sign Up" button
- [ ] Can click on "Login" button

### 4. Test Signup
- [ ] Form displays all fields:
  - [ ] Name input
  - [ ] Email input
  - [ ] Address input
  - [ ] Password input
  - [ ] Confirm Password input
  - [ ] Submit button
- [ ] Fill form with test data
- [ ] Click Sign Up
- [ ] See success or error message
- [ ] Redirects to dashboard on success

### 5. Test Dashboard
- [ ] Shows "Welcome, [Name]!"
- [ ] Displays user email
- [ ] Displays user address
- [ ] Logout button exists and works
- [ ] After logout, redirects to home

### 6. Test Login
- [ ] Can access /login page
- [ ] Form displays:
  - [ ] Email input
  - [ ] Password input
  - [ ] Submit button
- [ ] Fill with credentials from previous signup
- [ ] Click Login
- [ ] Redirects to dashboard with correct user data

### 7. MongoDB Verification
```powershell
# In MongoDB shell or Atlas UI:
use mavi-db
db.users.find()
```
- [ ] See user document with:
  - [ ] name field
  - [ ] email field
  - [ ] address field
  - [ ] password field (hashed)
  - [ ] createdAt timestamp
  - [ ] updatedAt timestamp

## API Testing (Optional - Using Postman/Thunder Client)

### Signup Endpoint
- [ ] POST `http://localhost:5000/api/auth/signup`
- [ ] Headers: `Content-Type: application/json`
- [ ] Body: Valid user data
- [ ] Response: 201 status with token and user data

### Login Endpoint
- [ ] POST `http://localhost:5000/api/auth/login`
- [ ] Headers: `Content-Type: application/json`
- [ ] Body: Valid email and password
- [ ] Response: 200 status with token and user data

### Get Me Endpoint
- [ ] GET `http://localhost:5000/api/auth/me`
- [ ] Headers: `Authorization: Bearer [token_from_login]`
- [ ] Response: 200 status with user data

## Browser DevTools Verification

- [ ] Open DevTools (F12)
- [ ] After login, check Application tab
- [ ] localStorage should contain:
  - [ ] `token` - JWT token
  - [ ] `user` - User object as JSON
- [ ] No CORS errors in Console
- [ ] No 404 errors for API calls

## File Structure Verification

```
d:\react\mavi\
├── backend/
│   ├── models/User.js ✓
│   ├── routes/auth.js ✓
│   ├── middleware/auth.js ✓
│   ├── server.js ✓
│   ├── package.json ✓
│   ├── .env ✓
│   └── node_modules/ ✓
├── src/
│   ├── pages/
│   │   ├── Home.jsx ✓
│   │   ├── Home.css ✓
│   │   ├── Login.jsx ✓
│   │   ├── Signup.jsx ✓
│   │   ├── Dashboard.jsx ✓
│   │   ├── Auth.css ✓
│   │   └── Dashboard.css ✓
│   ├── App.jsx ✓
│   ├── App.css ✓
│   ├── main.jsx ✓
│   └── index.css ✓
├── package.json ✓
├── index.html ✓
└── vite.config.js ✓
```

## Success Criteria

You've successfully set up the project when:

✅ Backend starts without errors
✅ Frontend starts without errors
✅ Can navigate to http://localhost:5173
✅ Can view home page
✅ Can sign up with new user
✅ User data appears in MongoDB
✅ Can login with created credentials
✅ Dashboard shows correct user info
✅ Logout works properly

---

**Note:** If any of these checks fail, refer to the QUICKSTART.md or README.md for troubleshooting.

Good luck! 🚀
