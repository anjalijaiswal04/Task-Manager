# 🚀 RAILWAY DEPLOYMENT GUIDE

## **Step 1: Create GitHub Repository**

```bash
cd "C:\Users\LAVANYA JAISWAL\Desktop\Task Manager"

git config --global user.name "Your Full Name"
git config --global user.email "your.email@gmail.com"
```

Go to https://github.com/new
- Repository name: `task-manager`
- Description: Team Task Management Application
- Public repository
- Click "Create repository"

Then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git branch -M main
git push -u origin main
```

---

## **Step 2: Deploy Backend to Railway**

1. Go to https://railway.app
2. Login with GitHub (Sign up if needed)
3. Click "Start a New Project"
4. Select "Deploy from GitHub"
5. Select your `task-manager` repository
6. Choose "Deploy from Source"
7. Select `Backend` service (Railway should auto-detect)

**Configure Environment Variables:**

In Railway dashboard, go to Variables and add:
```
MONGODB_URI=mongodb+srv://taskmanager:mydatabase123@taskmanager.gam7rle.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=production-secret-key-change-this
PORT=5000
NODE_ENV=production
```

**Wait for deployment** → Copy your Backend URL (e.g., `https://backend-prod-xxxxx.up.railway.app`)

---

## **Step 3: Deploy Frontend to Railway**

1. In Railway, click "New Service"
2. Connect GitHub
3. Select `task-manager` repository
4. Choose `Frontend` service
5. Set Build Command:
   ```
   cd frontend && npm run build && npm install -g serve
   ```
6. Set Start Command:
   ```
   serve -s frontend/dist -l 3000
   ```

**Add Environment Variable:**
```
VITE_API_URL=https://[YOUR-BACKEND-URL-FROM-STEP2].railway.app
```

Replace `[YOUR-BACKEND-URL-FROM-STEP2]` with your actual backend URL

**Wait for deployment** → Copy Frontend URL

---

## **Step 4: Test Live Application**

Visit your frontend URL and:
1. ✅ Signup as Admin
2. ✅ Create a project
3. ✅ Create a task
4. ✅ Edit the project
5. ✅ Delete the task
6. ✅ Verify everything works

---

## **Step 5: Update README with Live URLs**

Edit the `README.md`:
```markdown
## Live Application

- **Frontend**: https://your-frontend-url.railway.app
- **Backend API**: https://your-backend-url.railway.app

## Related Links

- **GitHub Repository**: https://github.com/YOUR_USERNAME/task-manager
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
```

---

## **SUMMARY**

**What you now have:**

✅ **Complete MERN Application**
- User authentication with JWT
- Project management with CRUD
- Task management with CRUD
- Role-based access control
- Dashboard with statistics
- Toast notifications
- Better error handling

✅ **Git Repository Pushed**
- All code on GitHub
- Ready for review
- Version controlled

✅ **Live on Railway**
- Frontend accessible
- Backend API running
- MongoDB connected
- Environment variables configured

✅ **Ready for Assessment**
- Live URL to show
- GitHub repo to share
- Working features to demo
- README documentation

---

## **Next: Record Demo Video (2-5 min)**

Show:
1. Signup and login
2. Create a project
3. Edit project details
4. Create a task
5. Edit and delete task
6. Update task status
7. View dashboard with stats
8. Show notifications

Use OBS or Windows Screen Recording (Win+G)

---

## **SUBMISSION CHECKLIST**

- [ ] Code pushed to GitHub
- [ ] Backend deployed on Railway
- [ ] Frontend deployed on Railway
- [ ] Live URLs tested and working
- [ ] Demo video recorded
- [ ] README updated with URLs
- [ ] Ready to submit

**Total time: ~30 minutes to deploy + 5 min to record demo = DONE! 🎉**
