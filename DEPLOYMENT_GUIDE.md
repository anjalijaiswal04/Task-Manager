# 🚀 Deployment Guide - Railway

Deploy your Task Manager application to Railway in 5 minutes!

## What is Railway?

Railway is a cloud platform for deploying applications. Free tier includes:
- 5 GB bandwidth/month
- 100 GB storage
- Perfect for hosting this app

Website: https://railway.app

---

## Deployment Steps

### **Step 1: Prepare Your Code**

1. Make sure everything works locally
2. Commit all changes to git:

```bash
cd "C:\Users\LAVANYA JAISWAL\Desktop\Task Manager"

git init
git add .
git commit -m "Initial commit: Task Manager MERN app"
```

---

### **Step 2: Create Railway Account**

1. Go to https://railway.app
2. Click "Sign up"
3. Sign in with GitHub or email
4. Authorize Railway to access your repositories

---

### **Step 3: Create New Project**

1. Click "New Project" button
2. Select "Deploy from GitHub"
3. Connect your GitHub account
4. Select your Task Manager repository
5. Click "Deploy"

Railway will automatically detect Node.js and start building!

---

### **Step 4: Configure Backend Variables**

After deploy starts:

1. Go to your Railway project
2. Click on the "Backend" service
3. Go to "Variables" tab
4. Add these variables:

```
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxx.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=your-production-secret-key-change-this
NODE_ENV=production
PORT=5000
```

5. Save variables

---

### **Step 5: Deploy Backend**

Railway should auto-deploy. Check:

1. Go to "Deployments" tab
2. Wait for green checkmark
3. Click on deployment to see logs
4. Look for: `✓ Server running on port 5000`

**Get your backend URL:**
- Look for "Domain" in service settings
- Copy the URL (e.g., `https://backend-prod-xxx.up.railway.app`)

---

### **Step 6: Deploy Frontend**

Create another Railway service for frontend:

1. Click "New Service"
2. Select "GitHub"
3. Select same repository
4. Railway will ask for build steps

**Build Command:**
```bash
cd frontend && npm run build
```

**Start Command:**
```bash
npm start
```

Or use a static hosting service (Vercel, Netlify)

---

### **Step 7: Connect Frontend to Backend**

Update frontend environment variables:

1. In railway, go to Frontend service
2. Go to "Variables" tab
3. Add:

```
VITE_API_URL=https://your-backend-domain.up.railway.app/api
```

4. Save and redeploy

---

### **Step 8: Test Deployed App**

1. Get your frontend URL from Railway
2. Open it in browser
3. Test all features:
   - Sign up
   - Login
   - Create project
   - Create task
   - Update status

✅ If working, you're deployed!

---

## Alternative: Deploy with Docker

### Create Dockerfile for Backend

`backend/Dockerfile`:
```dockerfile
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### Create Dockerfile for Frontend

`frontend/Dockerfile`:
```dockerfile
FROM node:18 as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:18
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Build fails** | Check logs in Railway. Ensure all dependencies are in package.json |
| **MongoDB connection error** | Check MONGODB_URI variable. Whitelist Railway IP in MongoDB Atlas |
| **Port issues** | Railway auto-assigns ports. Don't hardcode port numbers |
| **Frontend can't reach backend** | Check VITE_API_URL. Should be your deployed backend URL |
| **Environment variables not working** | Redeploy after adding variables |
| **Service won't start** | Check deployment logs for errors |

---

## Environment Variables Reference

### Backend (.env on Railway)
```
MONGODB_URI=mongodb+srv://user:password@cluster0.xxx.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=5000
```

### Frontend (.env on Railway)
```
VITE_API_URL=https://your-backend-domain.up.railway.app/api
```

---

## Performance Tips

1. **Use CDN** - Railway serves from multiple regions
2. **Database** - MongoDB Atlas is free for small apps
3. **Caching** - Implement browser caching for frontend
4. **Monitoring** - Check Railway logs regularly

---

## Free Tier Limits

- **Bandwidth**: 5 GB/month
- **Storage**: 100 GB
- **Compute**: 500 hours/month
- **Always free for small projects**

If you exceed:
- Pay only for what you use
- Typical small app: $5-10/month

---

## Scale Your App

When traffic increases:

1. **Upgrade Database Plan** - More connections
2. **Add Caching Layer** - Redis
3. **Database Indexing** - Better query performance
4. **API Rate Limiting** - Protect from abuse
5. **Load Balancing** - Multiple backend instances

---

## Domain Setup

### Custom Domain

1. Buy domain (Namecheap, GoDaddy, etc.)
2. In Railway, go to service settings
3. Click "Custom Domain"
4. Add your domain
5. Update domain DNS to point to Railway
6. Wait 24-48 hours for DNS propagation

---

## Monitoring

Check your app health:

1. Railway Dashboard → Logs
2. Look for errors
3. Check response times
4. Monitor database queries

---

## Common Errors

### 502 Bad Gateway
- Backend service crashed
- Check logs for errors
- Restart deployment

### CORS Error
- Frontend domain not authorized in backend
- Add frontend URL to CORS whitelist in backend/server.js

### MongoDB Connection Timeout
- IP not whitelisted
- Connection string incorrect
- Database not ready

---

## Rollback to Previous Version

1. Go to Deployments tab
2. Find previous successful deployment
3. Click "Redeploy"

---

## Cost Estimation

| Component | Cost |
|-----------|------|
| Backend (Node.js) | Free tier or $5-10/month |
| Frontend (Static) | Free on Railway or Vercel |
| Database (MongoDB) | Free tier (Atlas) |
| **Total** | **Free to $10/month** |

---

## Next Steps

1. **Monitor your deployment**
2. **Set up error alerts**
3. **Plan for scaling**
4. **Add more features**

---

## Support

- Railway Docs: https://docs.railway.app
- MongoDB Atlas: https://docs.atlas.mongodb.com
- GitHub: Push code to update automatically

---

**Your app is now live! 🎉**

Share the URL with others and get feedback!

---

## Quick Reference

```bash
# Local development
npm run dev

# Deploy
git push origin main
# Railway auto-deploys

# Check logs
# Visit Railway dashboard → Logs

# Update code
git commit -am "Changes"
git push origin main
# Railway redeploys automatically
```
