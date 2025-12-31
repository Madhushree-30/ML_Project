// Debug: Check if page loaded
console.log('Script loaded successfully');

const form = document.getElementById('cropForm');
const submitBtn = document.getElementById('submitBtn');
const resultContainer = document.getElementById('resultContainer');
const errorContainer = document.getElementById('errorContainer');
const loader = document.getElementById('loader');

// Verify elements exist
if (!form) console.error('Form not found!');
if (!submitBtn) console.error('Submit button not found!');
if (!resultContainer) console.error('Result container not found!');

// Add real-time input validation feedback
const inputs = document.querySelectorAll('input[type="number"]');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        if (this.value && this.checkValidity()) {
            this.style.borderColor = 'var(--primary-color)';
            this.style.background = 'linear-gradient(to right, #ffffff 0%, #f0fdf4 100%)';
        } else {
            this.style.borderColor = '';
            this.style.background = '';
        }
    });
    
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide previous results
    resultContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');
    
    // Show loading state with animation
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    submitBtn.style.transform = 'scale(0.95)';
    
    // Get form data
    const formData = {
        n_soil: document.getElementById('n_soil').value,
        p_soil: document.getElementById('p_soil').value,
        k_soil: document.getElementById('k_soil').value,
        temperature: document.getElementById('temperature').value,
        humidity: document.getElementById('humidity').value,
        ph: document.getElementById('ph').value,
        rainfall: document.getElementById('rainfall').value
    };
    
    try {
        console.log('Sending request with data:', formData);
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        console.log('Response status:', response.status);
        const data = await response.json();
        console.log('Response data:', data);
        
        if (data.success) {
            displayResults(data);
        } else {
            showError(data.error || 'An error occurred while making the prediction.');
        }
    } catch (error) {
        console.error('Fetch error:', error);
        showError('Failed to connect to the server. Make sure the Flask server is running on port 5000. Error: ' + error.message);
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.style.transform = '';
    }
});

function displayResults(data) {
    console.log('Displaying results:', data);
    const mainPrediction = document.getElementById('mainPrediction');
    const confidenceFill = document.getElementById('confidenceFill');
    const confidenceText = document.getElementById('confidenceText');
    const alternativesList = document.getElementById('alternativesList');
    
    // Hide error container
    errorContainer.classList.add('hidden');
    
    // Display main prediction
    if (data.top_predictions && data.top_predictions.length > 0) {
        const mainCrop = data.top_predictions[0];
        
        // Animate crop name appearance
        mainPrediction.style.opacity = '0';
        mainPrediction.style.transform = 'scale(0.8)';
        mainPrediction.textContent = mainCrop.crop;
        
        // Display confidence
        const confidence = parseFloat(mainCrop.confidence).toFixed(1);
        confidenceFill.style.width = '0%';
        confidenceFill.textContent = '';
        confidenceText.textContent = `Calculating confidence...`;
        
        // Show results container first
        resultContainer.classList.remove('hidden');
        
        // Animate crop name with bounce
        setTimeout(() => {
            mainPrediction.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            mainPrediction.style.opacity = '1';
            mainPrediction.style.transform = 'scale(1) rotate(0deg)';
        }, 100);
        
        // Animate confidence bar
        setTimeout(() => {
            confidenceFill.style.width = `${confidence}%`;
            confidenceFill.textContent = `${confidence}%`;
            confidenceText.textContent = `Confidence: ${confidence}%`;
        }, 400);
        
        // Display alternatives (skip the first one as it's the main prediction)
        alternativesList.innerHTML = '';
        if (data.top_predictions.length > 1) {
            data.top_predictions.slice(1).forEach((prediction, index) => {
                setTimeout(() => {
                    const altItem = document.createElement('div');
                    altItem.className = 'alternative-item';
                    altItem.style.opacity = '0';
                    altItem.style.transform = 'translateY(20px)';
                    altItem.innerHTML = `
                        <div class="alternative-crop-name">${prediction.crop}</div>
                        <div class="alternative-confidence">${parseFloat(prediction.confidence).toFixed(1)}% confidence</div>
                    `;
                    alternativesList.appendChild(altItem);
                    
                    // Animate in with bounce
                    setTimeout(() => {
                        altItem.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                        altItem.style.opacity = '1';
                        altItem.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                    
                    // Add click interaction
                    altItem.addEventListener('click', function() {
                        this.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            this.style.transform = '';
                        }, 150);
                    });
                }, 600 + (index * 100));
            });
        }
        
        // Scroll to results
        setTimeout(() => {
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
    } else {
        showError('No predictions received from server.');
    }
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorContainer.classList.remove('hidden');
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

