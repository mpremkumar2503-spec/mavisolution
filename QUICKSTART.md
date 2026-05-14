# 🚀 Quick Start Guide

## 5-Minute Setup

### Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas connection string

### Step 1: Install Dependencies (2 min)

```powershell
# In the main project folder (d:\react\mavi)
npm install

# Then in the backend folder
cd backend
npm install
cd ..
```

### Step 2: Configure Backend (1 min)

Edit `backend/.env`:

**For Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/mavi-db
JWT_SECRET=test-secret-key
PORT=5000
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/mavi-db?retryWrites=true&w=majority
JWT_SECRET=test-secret-key
PORT=5000
```

### Step 3: Start the Servers (2 min)

**Open Terminal 1:**
```powershell
cd backend
npm start
```

You should see: `MongoDB connected` and `Server running on port 5000`

**Open Terminal 2 (in the root folder):**
```powershell
npm run dev
```

You should see: `VITE v[version] ready in [time] ms`

### Step 4: Visit the App

Open your browser and go to: **http://localhost:5173**

### Step 5: Test the App

1. Click "Sign Up"
2. Fill in the form:
   - Name: Your name
   - Email: Your email
   - Address: Your address
   - Password: Any 6+ character password
3. Click "Sign Up"
4. ✅ You're logged in! Your data is in MongoDB!

---

## 📍 Project Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express server entry point |
| `backend/models/User.js` | User database schema |
| `backend/routes/auth.js` | Login/Signup API routes |
| `src/pages/Home.jsx` | Landing page |
| `src/pages/Signup.jsx` | Registration form |
| `src/pages/Login.jsx` | Login form |
| `src/pages/Dashboard.jsx` | User dashboard |

## 🐛 Common Issues

### MongoDB Connection Error
- **Local:** Make sure MongoDB is running (`mongod` command)
- **Atlas:** Check your connection string and IP whitelist

### Port Already in Use
- Change `PORT` in `backend/.env` (e.g., `PORT=5001`)
- Update Axios base URL in the React pages if needed

### CORS Error
- Make sure backend is running on `http://localhost:5000`
- Clear browser cache and try again

## 📊 Database

When you sign up, this data is stored in MongoDB:

```javascript
{
  _id: ObjectId,
  name: "Your Name",
  email: "your@email.com",
  address: "Your Address",
  password: "hashed-password-bcryptjs",
  createdAt: ISODate,
  updatedAt: ISODate
}
```

## ✅ What Works

✅ Sign up with email and password
✅ Password hashing with bcryptjs
✅ Login with stored credentials
✅ JWT token authentication
✅ Protected dashboard
✅ Data persistence in MongoDB
✅ Responsive design
✅ Beautiful UI

---

## 🎯 Interview Tips

This project demonstrates:

1. **Full Stack Development**: Frontend (React) + Backend (Node.js)
2. **Database Design**: MongoDB schema with proper fields
3. **Authentication**: JWT + Password hashing
4. **REST API**: Clean API routes with proper handling
5. **Frontend**: Modern React with routing
6. **Security**: Password hashing, protected routes
7. **Code Organization**: Clean folder structure
8. **Error Handling**: User-friendly error messages

---

Happy coding! 🎉
