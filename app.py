from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import joblib
import numpy as np
import os
import traceback

app = Flask(__name__, static_folder='static')
CORS(app)

# Load the model and scaler
model = joblib.load('crop_model.pkl')
scaler = joblib.load('scaler.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # Extract features in the correct order
        features = np.array([[
            float(data['n_soil']),
            float(data['p_soil']),
            float(data['k_soil']),
            float(data['temperature']),
            float(data['humidity']),
            float(data['ph']),
            float(data['rainfall'])
        ]])
        
        # Scale the features
        features_scaled = scaler.transform(features)
        
        # Make prediction
        prediction = model.predict(features_scaled)[0]
        
        # Get prediction probabilities
        probabilities = model.predict_proba(features_scaled)[0]
        classes = model.classes_
        
        # Get top 3 predictions
        top_indices = probabilities.argsort()[-3:][::-1]
        top_predictions = [
            {'crop': classes[idx], 'confidence': float(probabilities[idx]) * 100}
            for idx in top_indices
        ]
        
        return jsonify({
            'success': True,
            'prediction': prediction,
            'top_predictions': top_predictions
        })
    
    except Exception as e:
        print(f"Error in prediction: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/')
def index():
    return send_from_directory('static', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    # Don't serve .pkl files
    if path.endswith('.pkl'):
        return "Not found", 404
    return send_from_directory('static', path)

if __name__ == '__main__':
    # Check if model files exist
    if not os.path.exists('crop_model.pkl') or not os.path.exists('scaler.pkl'):
        print("Model files not found! Please run train_model.py first.")
    else:
        # Use environment variable for port (required by cloud platforms)
        port = int(os.environ.get('PORT', 5000))
        # Debug mode should be False in production
        debug = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
        app.run(debug=debug, host='0.0.0.0', port=port)

