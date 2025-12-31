# Deployment Guide for Crop Recommendation System

This guide provides step-by-step instructions for deploying the Crop Recommendation System to various cloud platforms.

## Prerequisites

1. **Ensure model files exist**: Make sure you have trained the model by running:
   ```bash
   python train_model.py
   ```
   This will create `crop_model.pkl` and `scaler.pkl` files.

2. **Install dependencies locally** (for testing):
   ```bash
   pip install -r requirements.txt
   ```

3. **Test locally**:
   ```bash
   python app.py
   ```
   Visit `http://localhost:5000` to verify everything works.

---

## Deployment Options

### Option 1: Heroku (Recommended for Beginners)

Heroku is one of the easiest platforms to deploy Python applications.

#### Steps:

1. **Install Heroku CLI**
   - Download from: https://devcenter.heroku.com/articles/heroku-cli

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create a Heroku app**
   ```bash
   heroku create your-app-name
   ```

4. **Ensure you have Git initialized**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

5. **Set Python buildpack**
   ```bash
   heroku buildpacks:set heroku/python
   ```

6. **Deploy to Heroku**
   ```bash
   git push heroku main
   ```
   (or `git push heroku master` if you're using master branch)

7. **Open your app**
   ```bash
   heroku open
   ```

#### Important Notes for Heroku:
- The `Procfile` tells Heroku how to run your app
- The `runtime.txt` specifies Python version
- Heroku will automatically set the `PORT` environment variable
- Free tier is no longer available, but they offer low-cost options

---

### Option 2: Render

Render offers a free tier and is easy to use.

#### Steps:

1. **Create a Render account**
   - Go to: https://render.com
   - Sign up with GitHub

2. **Create a new Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Or manually deploy using the `render.yaml` file

3. **Configure the service:**
   - **Name**: crop-recommendation-system
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`
   - **Plan**: Free (or paid for better performance)

4. **Add Environment Variables:**
   - `PORT`: 10000 (Render will override this)
   - `PYTHON_VERSION`: 3.11.7

5. **Deploy**
   - Render will automatically build and deploy
   - Your app will be available at: `https://your-app-name.onrender.com`

#### Using render.yaml (Recommended):
- The `render.yaml` file in the root directory contains all configuration
- Render will automatically detect and use it

---

### Option 3: Railway

Railway is simple and provides a free tier.

#### Steps:

1. **Create a Railway account**
   - Go to: https://railway.app
   - Sign up with GitHub

2. **Create a new project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure deployment:**
   - Railway will auto-detect Python
   - Ensure the root command is: `python app.py`
   - Railway automatically sets PORT environment variable

4. **Deploy**
   - Railway will build and deploy automatically
   - Get your app URL from the dashboard

#### Alternative: Deploy using Railway CLI
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

---

### Option 4: Docker (Universal Deployment)

You can deploy the Docker container to any platform that supports Docker (AWS, Google Cloud, Azure, DigitalOcean, etc.).

#### Steps:

1. **Build the Docker image**
   ```bash
   docker build -t crop-recommendation-system .
   ```

2. **Test locally**
   ```bash
   docker run -p 5000:5000 crop-recommendation-system
   ```

3. **Push to Docker Hub (optional)**
   ```bash
   docker tag crop-recommendation-system yourusername/crop-recommendation-system
   docker push yourusername/crop-recommendation-system
   ```

4. **Deploy to platforms:**
   - **DigitalOcean App Platform**: Connect Docker Hub or GitHub
   - **AWS ECS/Fargate**: Use the Dockerfile
   - **Google Cloud Run**: `gcloud run deploy --source .`
   - **Azure Container Instances**: Use Azure CLI with Dockerfile

#### Deploy to Google Cloud Run:
```bash
# Install Google Cloud SDK first
gcloud run deploy crop-recommendation \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

### Option 5: PythonAnywhere (Simple Hosting)

PythonAnywhere is great for simple Python web apps.

#### Steps:

1. **Create account**: https://www.pythonanywhere.com

2. **Upload files**:
   - Use Files tab to upload all project files
   - Make sure `crop_model.pkl` and `scaler.pkl` are included

3. **Open Bash console** and install dependencies:
   ```bash
   pip3.10 install --user -r requirements.txt
   ```

4. **Create Web App**:
   - Go to Web tab
   - Click "Add a new web app"
   - Choose Flask
   - Set path to `/home/yourusername/app.py`

5. **Configure WSGI file**:
   ```python
   import sys
   path = '/home/yourusername'
   if path not in sys.path:
       sys.path.append(path)
   
   from app import app as application
   ```

6. **Reload the web app**

---

## Environment Variables

The application uses the following environment variables:

- `PORT`: Port number (default: 5000). Most platforms set this automatically.
- `FLASK_DEBUG`: Set to `True` for development, `False` for production (default: False)

---

## Troubleshooting

### Issue: Model files not found
**Solution**: Make sure `crop_model.pkl` and `scaler.pkl` are committed to your repository and deployed.

### Issue: Port binding error
**Solution**: The app now uses the `PORT` environment variable. Cloud platforms set this automatically.

### Issue: Dependencies not installing
**Solution**: 
- Check that `requirements.txt` has all dependencies
- Verify Python version compatibility (3.11+ recommended)

### Issue: Static files not loading
**Solution**: 
- Verify `static/` folder structure is correct
- Check that file paths in HTML are correct (`/styles.css`, `/script.js`)

### Issue: CORS errors
**Solution**: Flask-CORS is already configured. If issues persist, check that CORS is properly enabled in production.

---

## Post-Deployment Checklist

- [ ] Test the homepage loads correctly
- [ ] Test a prediction request
- [ ] Verify all static assets (CSS, JS) load
- [ ] Check error handling works
- [ ] Test on mobile devices
- [ ] Monitor logs for any errors

---

## Updating Your Deployment

After making changes:

1. **Commit changes**:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```

2. **Platforms with auto-deploy**: Changes will deploy automatically (Render, Railway, Heroku with GitHub integration)

3. **Manual deploy**: 
   - Heroku: `git push heroku main`
   - Railway: `railway up`
   - Docker: Rebuild and redeploy

---

## Cost Comparison

| Platform | Free Tier | Paid Tier (Basic) | Best For |
|----------|-----------|-------------------|----------|
| Heroku | ❌ | ~$7/month | Ease of use |
| Render | ✅ | $7/month | Free tier + GitHub integration |
| Railway | ✅ ($5 credit) | $5/month | Simple deployments |
| PythonAnywhere | ✅ (limited) | $5/month | Beginner-friendly |
| Docker (Cloud) | Varies | Varies | Flexibility |

---

## Security Notes

1. **Never commit sensitive data** (API keys, passwords)
2. **Use environment variables** for configuration
3. **Enable HTTPS** on all platforms (usually automatic)
4. **Keep dependencies updated** regularly
5. **Monitor logs** for suspicious activity

---

## Need Help?

- Check platform-specific documentation
- Review application logs on your platform
- Test locally first to isolate issues
- Verify all files are properly committed

---

**Happy Deploying! 🌾**

