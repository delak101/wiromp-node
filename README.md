# Weather Prediction API

A simple Node.js API that provides mock weather predictions based on date and location parameters. Built with Express.js and ready for deployment on Vercel.

## Features

- **Mock Weather Predictions**: Returns random weather data including temperature and rain probability
- **Input Validation**: Validates date format and required parameters
- **CORS Support**: Configured for cross-origin requests
- **Vercel Ready**: Optimized for serverless deployment on Vercel
- **Local Development**: Can run locally with Express.js

## API Endpoint

### `GET /api/predict`

Returns a mock weather prediction for a given date and location.

#### Query Parameters

- `date` (required): Date in YYYY-MM-DD format
- `location` (required): Location name (e.g., "New York", "London")

#### Example Request

```
GET /api/predict?date=2025-10-10&location=New York
```

#### Example Response

```json
{
  "date": "2025-10-10",
  "location": "New York",
  "prediction": {
    "rain": true,
    "temperature": "22°C"
  }
}
```

#### Error Responses

**Missing Parameters (400)**
```json
{
  "error": "Missing required parameters",
  "message": "Both \"date\" and \"location\" query parameters are required",
  "example": "/api/predict?date=2025-10-10&location=New York"
}
```

**Invalid Date Format (400)**
```json
{
  "error": "Invalid date format",
  "message": "Date must be in YYYY-MM-DD format",
  "example": "2025-10-10"
}
```

## Setup and Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Vercel CLI (for deployment)

### Local Development

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd weather-prediction-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # For local Express.js server
   npm start
   
   # OR for Vercel development server (recommended)
   npm run dev
   ```

4. **Test the API**
   ```bash
   # Using curl
   curl "http://localhost:3000/api/predict?date=2025-10-10&location=New York"
   
   # Or open in browser
   http://localhost:3000/api/predict?date=2025-10-10&location=Paris
   ```

## Deployment on Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI globally**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy the project**
   ```bash
   # For preview deployment
   vercel
   
   # For production deployment
   npm run deploy
   # OR
   vercel --prod
   ```

### Method 2: GitHub Integration

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect and deploy your project

### Method 3: Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag and drop your project folder
3. Click "Deploy"

## Project Structure

```
weather-prediction-api/
├── api/
│   └── predict.js          # Vercel serverless function
├── index.js                # Express.js server for local development
├── package.json            # Project dependencies and scripts
├── vercel.json            # Vercel configuration
└── README.md              # This file
```

## Configuration Files

### `vercel.json`
```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ]
}
```

This configuration tells Vercel to:
- Build all JavaScript files in the `api/` directory as serverless functions
- Route all `/api/*` requests to the corresponding function

## How It Works

### Mock Data Generation

The API generates random weather predictions:

- **Rain**: 50% probability (true/false)
- **Temperature**: Random integer between -5°C and 35°C

### Serverless Architecture

When deployed on Vercel:
- Each request to `/api/predict` triggers the serverless function in `api/predict.js`
- No server management required
- Automatic scaling based on traffic
- Pay-per-execution pricing model

### Local vs. Production

- **Local Development**: Uses Express.js server (`index.js`)
- **Vercel Production**: Uses serverless functions (`api/predict.js`)

## Testing

### Manual Testing

```bash
# Valid request
curl "https://your-app.vercel.app/api/predict?date=2025-10-10&location=Tokyo"

# Missing parameters
curl "https://your-app.vercel.app/api/predict?date=2025-10-10"

# Invalid date format
curl "https://your-app.vercel.app/api/predict?date=10-10-2025&location=Tokyo"
```

### Expected Responses

All responses include appropriate HTTP status codes and JSON formatting.

## Environment Variables

No environment variables are required for basic functionality. The API uses:
- `PORT`: Server port for local development (defaults to 3000)

## Troubleshooting

### Common Issues

1. **"Module not found" errors**: Run `npm install` to install dependencies
2. **Port already in use**: Change the port in `index.js` or kill the process using the port
3. **Vercel deployment fails**: Ensure `vercel.json` is properly configured and all files are committed

### Debug Mode

For local development with detailed logs:
```bash
DEBUG=* npm start
```

## License

MIT License - feel free to use and modify as needed.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

---

**Quick Start Summary:**
```bash
npm install
npm run dev
# Visit: http://localhost:3000/api/predict?date=2025-10-10&location=Paris
```
