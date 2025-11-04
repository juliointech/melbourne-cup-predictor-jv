# 🏇 AI Melbourne Cup Sweepstakes Predictor

A full-stack web application for predicting the 2025 Melbourne Cup winner using a quantitative 5-factor predictive model and Monte Carlo simulation.

## Features

- **5-Factor Predictive Model**: Scores horses based on wet track performance, weight penalty, stamina, barrier draw, and current form
- **Track Condition Selection**: Choose between Good Track and Heavy Track models with different factor weightings
- **Monte Carlo Simulation**: Run thousands of simulated races to determine win probabilities
- **Horse Management**: Add and manage comprehensive horse data (trainer, jockey, weight, barrier, track records, etc.)
- **AI Predictions Dashboard**: View ranked predictions with detailed factor breakdowns and top 3 explanations
- **Clean UI**: Minimalist, modern interface with responsive design

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: React + Vite
- **Storage**: JSON files (no database setup required)
- **Charts**: Recharts
- **Containerization**: Docker + Docker Compose

## Quick Start

### Option 1: Docker (Recommended - Single Command)

```bash
docker-compose up --build
```

This will start both backend and frontend. Access the app at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

### Option 2: Local Development

#### Prerequisites
- Node.js 18+ installed
- npm or yarn

#### Backend Setup

```bash
cd backend
npm install
npm start
```

Backend will run on http://localhost:3001

#### Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on http://localhost:3000

## Project Structure

```
melbourne-cup-sweepstakes/
├── backend/
│   ├── server.js          # Express server
│   ├── data/              # JSON storage
│   │   ├── horses.json
│   │   └── submissions.json
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Horses
- `GET /api/horses` - Get all horses
- `POST /api/horses` - Add a new horse
- `PUT /api/horses/:id` - Update a horse
- `DELETE /api/horses/:id` - Delete a horse

### Predictions
- `GET /api/predictions?trackCondition=Good|Heavy|Likely` - Get scored and ranked horses using the predictive model

## Usage

1. **View AI Predictions**: See all horses ranked by the 5-factor predictive model with detailed score breakdowns
2. **Run Monte Carlo Simulation**: Select track condition and run simulations to see win probabilities
3. **Manage Horses**: Add, edit, or delete horse data with comprehensive information
4. **View All Horses**: Browse the complete horse list with all details
5. **About Page**: Learn about the methodology and predictive model

## Data Storage

All data is stored in JSON files in `backend/data/`:
- `horses.json` - Horse data
- `submissions.json` - Participant submissions

Data persists between restarts. To reset, delete the JSON files (they'll be recreated).

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

### Docker Production
```bash
docker-compose up -d
```

## Notes

- Screenshot URLs can be from any image hosting service (Imgur, Cloudinary, etc.)
- All timestamps are automatically generated
- The app runs entirely locally - no external services required
- Data is stored in JSON files for simplicity

## Troubleshooting

- **Port conflicts**: Change ports in `docker-compose.yml` or use different ports for local development
- **CORS issues**: Backend is configured to allow CORS from frontend
- **Data not persisting**: Ensure `backend/data/` directory has write permissions

## License

MIT

