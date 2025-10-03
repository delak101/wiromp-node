const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  next();
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Weather Prediction API',
    version: '1.0.0',
    endpoints: {
      predict: '/api/predict?date=YYYY-MM-DD&location=LocationName'
    },
    example: '/api/predict?date=2025-10-10&location=New York'
  });
});

// Weather prediction endpoint
app.get('/api/predict', (req, res) => {
  const { date, location } = req.query;

  // Validate required parameters
  if (!date || !location) {
    return res.status(400).json({
      error: 'Missing required parameters',
      message: 'Both "date" and "location" query parameters are required',
      example: '/api/predict?date=2025-10-10&location=New York'
    });
  }

  // Validate date format (basic validation)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return res.status(400).json({
      error: 'Invalid date format',
      message: 'Date must be in YYYY-MM-DD format',
      example: '2025-10-10'
    });
  }

  // Generate mock weather prediction
  const prediction = generateMockPrediction();

  // Return the prediction response
  res.json({
    date: date,
    location: location,
    prediction: prediction
  });
});

/**
 * Generates a mock weather prediction with random values
 * @returns {Object} Weather prediction object
 */
function generateMockPrediction() {
  // Randomly determine if it will rain (50% chance)
  const rain = Math.random() < 0.5;

  // Generate random temperature between -5°C and 35°C
  const minTemp = -5;
  const maxTemp = 35;
  const temperature = Math.floor(Math.random() * (maxTemp - minTemp + 1)) + minTemp;

  return {
    rain: rain,
    temperature: `${temperature}°C`
  };
}

// Start server (for local development)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Weather Prediction API running on port ${port}`);
    console.log(`Try: http://localhost:${port}/api/predict?date=2025-10-10&location=New York`);
  });
}

module.exports = app;
