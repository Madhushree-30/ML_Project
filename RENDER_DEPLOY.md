# Deploy to Render - Step by Step Guide

## ✅ Prerequisites Check

Your project is ready! Git is initialized and all files are committed.

---

## 🚀 Deployment Steps

### Step 1: Create Render Account

1. Go to **https://render.com**
2. Click **"Get Started for Free"** or **"Sign Up"**
3. Choose **"Sign up with GitHub"** (recommended - easiest option)
   - This connects your GitHub account to Render
   - Render can automatically access your repositories

---

### Step 2: Create New Web Service

1. Once logged in, you'll see the Render dashboard
2. Click the **"New +"** button (top right)
3. Select **"Web Service"**

---

### Step 3: Connect Your Repository

**Option A: If you connected GitHub account:**
1. Render will show your GitHub repositories
2. Find and select your **MACHINE_LEARNING** repository
3. Click **"Connect"**

**Option B: If repository is not public or you need manual setup:**
1. Click **"Configure manually"**
2. You'll need to push your code to a Git repository first
3. Or use Render's GitHub integration

---

### Step 4: Configure Service Settings

Render should **auto-detect** your `render.yaml` file! If it does:

✅ **Just click "Apply"** and skip to Step 6

If it doesn't auto-detect, manually configure:

#### Basic Settings:
- **Name**: `crop-recommendation-system` (or any name you like)
- **Region**: Choose closest to you (e.g., `Oregon (US West)`)
- **Branch**: `main` (or `master` if that's your default branch)
- **Root Directory**: Leave blank (or `./`)

#### Build & Deploy:
- **Environment**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `python app.py`

#### Plan:
- Select **"Free"** (free tier available!)
  - Note: Free tier services sleep after 15 minutes of inactivity
  - First request after sleep takes ~30 seconds to wake up

---

### Step 5: Environment Variables (Optional)

Render will automatically set:
- `PORT` - Automatically set by Render (your app already uses this!)
- `PYTHON_VERSION` - Set to 3.11.7 (from render.yaml)

You don't need to add any additional environment variables.

---

### Step 6: Deploy!

1. Review all settings
2. Click **"Create Web Service"** at the bottom
3. Render will start building your application:
   - Installing dependencies
   - Starting your Flask app
   - This takes 2-5 minutes

---

### Step 7: Monitor Deployment

Watch the build logs in real-time:
- You'll see pip installing packages
- Model files being uploaded
- Flask server starting

**Success indicators:**
```
✓ Build successful
✓ Starting service
✓ Service is live
```

---

### Step 8: Access Your App

Once deployment completes:

1. You'll see a **green "Live"** indicator
2. Your app URL will be: `https://crop-recommendation-system.onrender.com`
   (or whatever name you chose + `.onrender.com`)
3. Click the URL or the **"Open Live URL"** button

---

## 🎉 You're Live!

Your Crop Recommendation System is now deployed and accessible worldwide!

---

## 📝 Important Notes

### Free Tier Limitations:
- ⚠️ **Spins down after 15 minutes** of inactivity
- ⏱️ **First request** after spin-down takes ~30 seconds (waking up)
- 💾 **512 MB RAM** limit
- 📊 **100 GB bandwidth** per month

### To Keep Service Active:
- Render offers a **Starter Plan ($7/month)** to keep service always-on
- Or use a service like **UptimeRobot** to ping your app every 10 minutes (keeps it awake)

### Updating Your App:
1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update app"
   git push origin main
   ```
3. Render will **automatically deploy** the new version!

---

## 🔍 Troubleshooting

### Build Fails:
- **Check logs**: Scroll up in build logs to see error
- **Common issues**:
  - Missing `requirements.txt` → Make sure it's committed
  - Model files missing → Ensure `crop_model.pkl` and `scaler.pkl` are in repo
  - Python version mismatch → Check `runtime.txt` or render.yaml

### App Crashes:
- **Check logs**: Go to "Logs" tab in Render dashboard
- **Common issues**:
  - Port binding error → Your app already uses `PORT` env var ✅
  - Model file not found → Check file paths in `app.py`
  - Missing dependencies → Check `requirements.txt`

### Static Files Not Loading:
- ✅ Your app uses `/styles.css` and `/script.js` paths
- ✅ Flask is configured to serve from `static/` folder
- If issues persist, check file paths in `index.html`

---

## 🎯 Next Steps After Deployment

1. **Test your deployed app**:
   - Fill in the form with sample data
   - Submit a prediction
   - Verify it works correctly

2. **Share your app**:
   - Send the Render URL to friends/users
   - Add it to your portfolio/resume

3. **Monitor usage**:
   - Check Render dashboard for logs
   - Monitor resource usage

4. **Custom Domain (Optional)**:
   - Render supports custom domains
   - Go to Settings → Custom Domains
   - Add your domain

---

## 📞 Need Help?

- **Render Docs**: https://render.com/docs
- **Render Community**: https://community.render.com
- **Check deployment logs** in Render dashboard

---

**Good luck with your deployment! 🌾🚀**

