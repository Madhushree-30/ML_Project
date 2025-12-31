# Quick Deployment Checklist

## Before You Deploy

1. ✅ **Train the model**: 
   ```bash
   python train_model.py
   ```
   Ensure `crop_model.pkl` and `scaler.pkl` exist

2. ✅ **Test locally**:
   ```bash
   python app.py
   ```
   Visit http://localhost:5000 and test a prediction

3. ✅ **Commit all files to Git**:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   ```

---

## Choose Your Platform

### 🚀 Quickest: Render (Recommended)

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Render will auto-detect `render.yaml`
6. Click "Create Web Service"
7. Done! 🎉

**Your app will be live at**: `https://your-app-name.onrender.com`

---

### 🐳 Docker (Most Flexible)

1. Build: `docker build -t crop-app .`
2. Run: `docker run -p 5000:5000 crop-app`
3. Deploy to any platform that supports Docker

---

### 🚂 Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. New Project → Deploy from GitHub
4. Select your repo
5. Railway auto-detects and deploys

---

### 🎯 Heroku

```bash
heroku login
heroku create your-app-name
git push heroku main
heroku open
```

---

## Files Created for Deployment

- ✅ `Procfile` - For Heroku/Railway
- ✅ `runtime.txt` - Python version for Heroku
- ✅ `render.yaml` - Render configuration
- ✅ `railway.json` - Railway configuration
- ✅ `Dockerfile` - Docker container setup
- ✅ `.dockerignore` - Docker build exclusions
- ✅ `DEPLOYMENT.md` - Full deployment guide
- ✅ `.gitignore` - Git exclusions
- ✅ `app.py` - Updated for production

---

## Troubleshooting

**Problem**: Model files not found  
**Fix**: Make sure `crop_model.pkl` and `scaler.pkl` are committed to Git

**Problem**: App crashes on startup  
**Fix**: Check logs on your platform. Common issues:
- Missing dependencies (check requirements.txt)
- Wrong Python version
- Model files not found

**Problem**: Static files not loading  
**Fix**: Verify `static/` folder structure is correct

---

## Need More Help?

See `DEPLOYMENT.md` for detailed instructions for each platform.

