# Quick Start Guide

## Step-by-Step Instructions

### Step 1: Install Python Dependencies
Open PowerShell/Terminal in this folder and run:
```bash
pip install -r requirements.txt
```

### Step 2: Train the Model
This creates the model files needed for predictions:
```bash
python train_model.py
```

### Step 3: Start the Web Server
```bash
python app.py
```

### Step 4: Open in Browser
Once the server starts, open your browser and go to:
```
http://localhost:5000
```

## Troubleshooting

- **If port 5000 is busy**: The app will show an error. Close other applications using port 5000 or modify the port in `app.py`
- **If model files missing**: Make sure you ran `train_model.py` first
- **If dependencies error**: Make sure you're using Python 3.7 or higher

## What You'll See

1. A form with 7 input fields for soil and weather data
2. Enter values and click "Get Crop Recommendation"
3. See the recommended crop with confidence percentage
4. View alternative crop options below

