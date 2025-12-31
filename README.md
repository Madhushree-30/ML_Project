# Crop Recommendation System

A machine learning-based web application that recommends the best crop to grow based on soil nutrients and weather conditions.

## Features

- 🌾 AI-powered crop recommendations using Gradient Boosting Classifier (99.7% accuracy)
- 📊 Input fields for Nitrogen, Phosphorus, Potassium, Temperature, Humidity, pH, and Rainfall
- 🎯 Top 3 crop recommendations with confidence scores
- 🎨 Modern, responsive UI design
- ⚡ Fast and efficient predictions

## Setup Instructions

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Train and Save the Model

First, train the model and save it:

```bash
python train_model.py
```

This will create two files:
- `crop_model.pkl` - The trained model
- `scaler.pkl` - The feature scaler

### 3. Run the Flask Server

Start the Flask backend server:

```bash
python app.py
```

The server will start on `http://localhost:5000`

### 4. Open the Frontend

Open your browser and navigate to:
```
http://localhost:5000
```

## Usage

1. Enter the soil and weather parameters:
   - **Nitrogen (N)** in soil (0-150)
   - **Phosphorus (P)** in soil (0-150)
   - **Potassium (K)** in soil (0-150)
   - **Temperature** in Celsius (0-50°C)
   - **Humidity** percentage (0-100%)
   - **pH Level** (0-14)
   - **Rainfall** in mm (0-500mm)

2. Click "Get Crop Recommendation"

3. View the recommended crop along with alternative options and their confidence scores

## Model Information

The system uses a **Gradient Boosting Classifier** which achieved:
- **Accuracy**: 99.7%
- **Training Data**: 2200 samples
- **Features**: 7 input features
- **Output**: 22 different crop types

## Project Structure

```
.
├── app.py                 # Flask backend server
├── train_model.py         # Script to train and save the model
├── CropRecommendation.csv # Dataset
├── requirements.txt       # Python dependencies
├── static/
│   ├── index.html        # Frontend HTML
│   ├── styles.css        # Frontend CSS
│   └── script.js         # Frontend JavaScript
└── README.md             # This file
```

## Technologies Used

- **Backend**: Flask (Python)
- **Machine Learning**: scikit-learn
- **Frontend**: HTML, CSS, JavaScript
- **Model**: Gradient Boosting Classifier

## Notes

- Make sure the `CropRecommendation.csv` file is in the same directory as `train_model.py`
- The model needs to be trained before running the Flask app
- The server runs on port 5000 by default

