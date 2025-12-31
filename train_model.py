import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler
from sklearn.ensemble import GradientBoostingClassifier
import joblib
import os

# Load the dataset
df = pd.read_csv('CropRecommendation.csv')

# Drop STATE and CROP_PRICE columns as done in the notebook
df = df.drop(['STATE', 'CROP_PRICE'], axis=1)

# Prepare features and target
X = df.drop(['CROP'], axis=1)
y = df['CROP']

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Scale the features
scaler = MinMaxScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train the Gradient Boosting Classifier (best accuracy: 99.7%)
model = GradientBoostingClassifier()
model.fit(X_train_scaled, y_train)

# Save the model and scaler
joblib.dump(model, 'crop_model.pkl')
joblib.dump(scaler, 'scaler.pkl')

print("Model trained and saved successfully!")
print(f"Model accuracy: {model.score(X_test_scaled, y_test):.2%}")

