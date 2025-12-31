# Testing Guide

## Quick Test Steps

1. **Make sure the server is running:**
   ```bash
   python app.py
   ```
   You should see: `Running on http://127.0.0.1:5000`

2. **Open your browser and go to:**
   ```
   http://localhost:5000
   ```

3. **Test with sample data:**
   - Nitrogen: 90
   - Phosphorus: 42
   - Potassium: 43
   - Temperature: 20.88
   - Humidity: 82.00
   - pH: 6.50
   - Rainfall: 202.94

4. **Click "Get Crop Recommendation"**

5. **Check the browser console (F12) for any errors**

## Troubleshooting

### If you see no UI:
- Check browser console (F12) for errors
- Make sure `styles.css` is loading (check Network tab)
- Try hard refresh: Ctrl+F5

### If form doesn't submit:
- Open browser console (F12)
- Check for JavaScript errors
- Verify the Flask server is running
- Check Network tab to see if `/predict` request is being made

### If you get an error message:
- Check the error message displayed on the page
- Check Flask server terminal for error details
- Make sure model files (`crop_model.pkl` and `scaler.pkl`) exist

## Expected Behavior

1. Form should be visible with all 7 input fields
2. Button should show loading spinner when clicked
3. Results should appear below the form with:
   - Main recommended crop (large text)
   - Confidence bar (animated)
   - Top 3 alternative crops

## Debug Mode

Open browser console (F12) and you should see:
- "Script loaded successfully"
- When submitting: "Sending request with data: ..."
- Response status and data

