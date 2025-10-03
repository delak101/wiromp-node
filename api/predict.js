// Weather Prediction API Endpoint
// Accepts date and location as query parameters and returns mock weather predictions

export default function handler(req, res) {
  // Set CORS headers for cross-origin requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request for CORS preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
      message: 'Only GET requests are supported'
    });
  }

  // Extract query parameters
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
  res.status(200).json({
    date: date,
    location: location,
    prediction: prediction
  });
}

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
