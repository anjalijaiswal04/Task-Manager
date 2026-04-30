# 🚀 Quick Start Guide - Task Manager

Get the application running in **5 minutes**!

## Prerequisites Check

```bash
# Check Node.js (should be v14+)
node --version

# Check npm (should be v6+)
npm --version
```

If not installed, download from **https://nodejs.org**

---

## Setup Steps

### **Step 1: Setup MongoDB (2 minutes)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or login
3. Create a free cluster
4. Click "Connect" → "Connect your application"
5. Copy your connection string
6. Update `<username>` and `<password>`

Example:
```
mongodb+srv://myuser:mypass@cluster0.abc123.mongodb.net/taskmanager?retryWrites=true&w=majority
```

---

### **Step 2: Configure Backend (1 minute)**

Edit `backend/.env`:

```env
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxx.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=super-secret-key-here
PORT=5000
NODE_ENV=development
```

---

### **Step 3: Install All Dependencies (2 minutes)**

Open PowerShell/Terminal in Task Manager folder:

```bash
cd "C:\Users\LAVANYA JAISWAL\Desktop\Task Manager"

npm install-all
```

This installs:
- Root packages
- Backend packages
- Frontend packages

✅ Wait for all to complete!

---

### **Step 4: Start Backend (Terminal 1)**

```bash
npm run backend:dev
```

**Expected Output:**
```
✓ MongoDB connected successfully
✓ Server running on port 5000
```

✅ **Keep this terminal open!**

---

### **Step 5: Start Frontend (Terminal 2 - NEW)**

Open another PowerShell/Terminal window:

```bash
cd "C:\Users\LAVANYA JAISWAL\Desktop\Task Manager"

npm run frontend
```

**Expected Output:**
```
VITE v4.5.0  ready in 234 ms
➜  Local:   http://localhost:3000/
➜  press h to show help
```

---

### **Step 6: Open Browser**

Visit: **http://localhost:3000** 

👀 You should see the **Task Manager Login Page!**

---

## Test It Out (5 minutes)

### 1️⃣ Sign Up
```
Name:     John Doe
Email:    john@test.com
Password: test123
→ Click "Sign Up"
```

✅ You're logged in! See Dashboard

---

### 2️⃣ Create Project
```
1. Click "Projects" in navbar
2. Click "Create Project"
3. Enter name: "My First Project"
4. Click "Create"
```

✅ Project card appears!

---

### 3️⃣ Create Task
```
1. Click on project card
2. Click "Create Task"
3. Enter:
   - Title: "Write Documentation"
   - Deadline: Pick a date
   - Priority: High
4. Click "Create"
```

✅ Task appears in project!

---

### 4️⃣ Update Task Status
```
1. Go to "My Tasks" in navbar
2. Find your task
3. Click status dropdown
4. Change: "Todo" → "In Progress"
```

✅ Status updated immediately!

---

### 5️⃣ View Dashboard Stats
```
1. Click "Dashboard"
2. See statistics:
   - Total Tasks: 1
   - Completed: 0
   - Pending: 1
   - Overdue: 0
```

✅ Stats update as you work!

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| **"Unknown command: install-all"** | Your package.json wasn't updated. Delete `node_modules` and try `npm install-all` again |
| **"MongoDB connection failed"** | Check your URI in `backend/.env`. Also whitelist IP in MongoDB Atlas |
| **"Port 5000 already in use"** | Change `PORT=5001` in `backend/.env` and try again |
| **"Port 3000 already in use"** | Run `npm run frontend -- --port 3001` instead |
| **"Module not found"** | Run `cd frontend && npm install` then `cd ../backend && npm install` |

---

## Full Features Checklist

- ✅ User Authentication (Signup/Login)
- ✅ Role-Based Access (Admin/Member)
- ✅ Create & Manage Projects
- ✅ Add Team Members
- ✅ Create & Assign Tasks
- ✅ Track Task Status
- ✅ Dashboard Statistics
- ✅ Deadline & Priority Support
- ✅ Overdue Detection
- ✅ User-Specific Views

---

## API Endpoints Reference

**Auth:**
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

**Projects:**
- `POST /api/projects` - Create
- `GET /api/projects` - List
- `GET /api/projects/:id` - Details
- `POST /api/projects/:id/members` - Add member
- `DELETE /api/projects/:id/members` - Remove member

**Tasks:**
- `POST /api/tasks/:projectId` - Create
- `GET /api/tasks/project/:projectId` - List
- `GET /api/tasks/user/tasks` - My tasks
- `PATCH /api/tasks/:taskId/status` - Update
- `DELETE /api/tasks/:taskId` - Delete

---

## Useful Commands

```bash
# Install all
npm install-all

# Run backend only
npm run backend:dev

# Run frontend only
npm run frontend

# Run both (requires concurrently)
npm run dev

# Build for production
npm run frontend:build

# Check Node version
node -v

# Check npm version
npm -v
```

---

## Screenshots of Pages

### Login Page
```
┌─────────────────────────┐
│   Task Manager          │
│                         │
│ Email:    [_________]   │
│ Password: [_________]   │
│                         │
│ [   Login   ]           │
│ Sign up?                │
└─────────────────────────┘
```

### Dashboard
```
┌──────────────────────────────┐
│ Dashboard                    │
│                              │
│ [5]   [2]   [3]   [1]        │
│ Total Completed Pending Overdue
│                              │
│ Recent Tasks:                │
│ - Task 1 (Todo)              │
│ - Task 2 (In Progress)       │
│ - Task 3 (Done)              │
└──────────────────────────────┘
```

### Projects
```
┌──────────────────────────────┐
│ Projects  [+ Create Project] │
│                              │
│ ┌─────────────────────────┐  │
│ │ Website Redesign        │  │
│ │ Redesign company site   │  │
│ │ 5 members  [Admin Badge]│  │
│ └─────────────────────────┘  │
│                              │
│ ┌─────────────────────────┐  │
│ │ Mobile App              │  │
│ │ Build iOS app           │  │
│ │ 3 members  [Admin Badge]│  │
│ └─────────────────────────┘  │
└──────────────────────────────┘
```

---

## Need Help?

1. **GitHub Issues**: Check project issues
2. **Common Issues**: See Troubleshooting section above
3. **Logs**: Check Terminal output for error messages
4. **MongoDB**: https://docs.mongodb.com/atlas

---

## Next Steps

- Deploy to Railway (see README.md)
- Add more features
- Optimize performance
- Add real-time updates

---

**You're all set! 🎉**

Happy task managing! 📋
