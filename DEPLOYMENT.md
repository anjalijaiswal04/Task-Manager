# Railway Deployment Guide

Complete guide to deploy the Task Manager application to Railway.

## Prerequisites

- GitHub account with repository
- Railway account (sign up at [railway.app](https://railway.app))
- MongoDB Atlas account with a cluster
- Code pushed to GitHub

## Step 1: Prepare Your Repository

Make sure your GitHub repository has:

```
Task Manager/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── Procfile
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── README.md
├── QUICK_START.md
└── DEPLOYMENT.md
```

Add the repository to GitHub:

```bash
git init
git add .
git commit -m "Initial commit: Full stack Task Manager MERN app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git push -u origin main
```

## Step 2: Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create/Login to your account
3. Create a new project
4. Create a new cluster (select free tier)
5. Wait for cluster to be created (~5-10 minutes)
6. Click "Connect"
7. Choose "Connect your application"
8. Copy the connection string
9. Replace `<password>` and `<dbname>`
10. Save this string - you'll need it for Railway

Example format:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/taskmanager?retryWrites=true&w=majority
```

## Step 3: Create Backend Service on Railway

1. Go to [Railway.app](https://railway.app)
2. Click "Create New Project"
3. Select "Deploy from GitHub repo"
4. Connect your GitHub account if needed
5. Select the `task-manager` repository
6. Select the root directory or `backend` directory
7. Railway will auto-detect it's a Node.js project
8. Wait for initial deployment (will fail without env vars)

## Step 4: Configure Backend Environment Variables

In Railway dashboard:

1. Click on the backend service
2. Click "Variables" tab
3. Add the following variables:

```
MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET = generate-a-random-strong-string-here
PORT = 5000
NODE_ENV = production
```

To generate JWT_SECRET, use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

4. Click "Deploy" to redeploy with new variables
5. Check logs to ensure it connects to MongoDB

## Step 5: Get Backend URL

Once backend is deployed:

1. Click on backend service in Railway
2. Click "Settings"
3. Find your service URL (looks like: `https://task-manager-backend-production-xxxx.railway.app`)
4. Copy this URL - you'll need it for frontend

## Step 6: Create Frontend Service on Railway

### Option A: Deploy as Node Server (Recommended for simplicity)

1. In Railway project, click "New Service"
2. Connect GitHub repo again
3. Railway should detect `frontend/package.json`
4. Set environment variables:
   - `VITE_API_URL` = Your backend Railway URL with `/api` (e.g., `https://task-manager-backend-production-xxxx.railway.app/api`)
5. Building might fail at first - see troubleshooting
6. Manually set up build and start commands

### Option B: Deploy Frontend Separately (Alternative)

You can also deploy frontend to Vercel/Netlify for better frontend hosting:

**Vercel:**
1. Go to [vercel.com](https://vercel.com)
2. Connect GitHub repo
3. Select frontend folder
4. Add environment variable: `VITE_API_URL=YOUR_BACKEND_URL/api`
5. Deploy

## Step 7: Update Frontend API URL

In `frontend/.env.production`:
```
VITE_API_URL=https://your-backend-railway-url.railway.app/api
```

##Step 8: Configure Custom Domain (Optional)

1. In Railway dashboard, click service
2. Click "Settings"
3. Add custom domain
4. Point DNS records to Railway CNAME

## Step 9: Monitor Deployments

1. Click on service in Railway
2. View "Logs" tab for real-time logs
3. Check "Deployments" tab for history
4. Redeploy manually if needed

## Troubleshooting

### Backend won't connect to MongoDB

**Error: `MongoNetworkError`**

Solution:
- Verify connection string is correct
- Check IP whitelist in MongoDB Atlas
- Go to Security > Network Access
- Add your Railway IP to whitelist
- Or use "Allow access from anywhere" (not recommended for production)

### Frontend can't reach backend API

**Error: `CORS` errors or `404` on API calls**

Solution:
- Verify `VITE_API_URL` environment variable is set correctly
- Check backend is running (check logs)
- Ensure backend has CORS enabled
- Use full URL with `/api` (e.g., `https://backend.railway.app/api`)

### Deployment keeps restarting

**Problem: Service crashes after deployment**

Solution:
- Check logs for error messages
- Verify MongoDB connection string is correct
- Ensure JWT_SECRET is set
- Check Node.js version is compatible

### Build fails with "module not found"

**Error: `Cannot find module`**

Solution:
```bash
# Clear cache
rm -rf node_modules package-lock.json

# Reinstall
npm install

# commit and push
git add .
git commit -m "Reinstall dependencies"
git push
```

Then redeploy from Railway.

### Environment variables not loading

**Problem: Variables not appearing in application**

Solution:
- In Railway, variables must be set for that specific service
- Click the service, then "Variables" tab
- Raw editor sometimes works better than form
- Restart deployment after adding variables
- Check variable names exactly match your code

## Testing Deployment

Once both services are deployed:

1. Visit your frontend URL
2. Try to signup/login
3. Create a project
4. Add a member
5. Create a task
6. Check dashboard stats

## Continuous Deployment

Railway automatically deploys when you push to main branch:

```bash
# Make changes locally
git add .
git commit -m "Deploy new feature"
git push origin main

# Railway automatically redeploys
```

To disable auto-deploy:
1. Click service in Railway
2. Settings > Auto Deploy
3. Turn off

## Performance Optimization

To optimize Railway deployment costs:

1. Use MongoDB Atlas free tier
2. Use Railway free tier for development
3. Consider Railway pay-as-you-go for production
4. Monitor usage in Railway dashboard

## Scaling

As your app grows:

1. Upgrade MongoDB Atlas tier
2. Upgrade Railway plan if needed
3. Add caching layer (Redis)
4. Setup CDN for static assets
5. Use environment variables for feature flags

## Monitoring

Setup alerts in Railway:

1. Click project
2. Settings > Alerts
3. Configure memory/CPU alerts
4. Setup logging alerts

## Security Checklist

Before production:

- [ ] Change JWT_SECRET to something secure
- [ ] Use strong MongoDB password
- [ ] Enable HTTPS (Railway does this automatically)
- [ ] Set NODE_ENV to production
- [ ] Disable debug logging in production
- [ ] Review CORS settings
- [ ] Rotate secrets regularly
- [ ] Setup monitoring and alerts

## Rollback

If deployment breaks:

1. In Railway, click service
2. Go to "Deployments" tab
3. Find previous working deployment
4. Click the deployment
5. Click "Redeploy"

## Support

- Railway Docs: https://docs.railway.app
- MongoDB Docs: https://docs.mongodb.com
- Express Docs: https://expressjs.com
- React Docs: https://react.dev

## Next Steps

1. Monitor application logs daily
2. Keep dependencies updated
3. Setup backups for MongoDB
4. Plan scaling strategy
5. Document database schemas
