const fs = require('fs');
const path = require('path');

// Import scoring model - use relative path from function location
let calculatePredictions;
try {
  // Netlify functions run from netlify/functions directory
  // Path to backend/scoringModel.js
  const scoringModelPath = path.resolve(__dirname, '../../backend/scoringModel.js');
  const scoringModel = require(scoringModelPath);
  calculatePredictions = scoringModel.calculatePredictions;
} catch (error) {
  console.error('Error loading scoring model:', error);
  // Fallback function
  calculatePredictions = (horses, trackCondition = 'Heavy') => {
    return horses.map(h => ({ ...h, rank: 1, scores: { total: 50 } }));
  };
}

const getHorsesData = () => {
  try {
    // Try multiple possible paths for Netlify deployment
    const possiblePaths = [
      path.resolve(__dirname, '../../backend/data/horses.json'),
      path.resolve(process.cwd(), 'backend/data/horses.json'),
      path.resolve(__dirname, '../../../backend/data/horses.json'),
    ];
    
    for (const dataPath of possiblePaths) {
      if (fs.existsSync(dataPath)) {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
      }
    }
    
    console.warn('Horses data file not found, returning empty array');
    return [];
  } catch (error) {
    console.error('Error reading horses:', error);
    return [];
  }
};

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    if (event.httpMethod === 'GET') {
      const horses = getHorsesData();
      const trackCondition = event.queryStringParameters?.trackCondition || 'Heavy';
      const predictions = calculatePredictions(horses, trackCondition);
      
      return {
        statusCode: 200,
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(predictions),
      };
    }

    return {
      statusCode: 405,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: error.message }),
    };
  }
};

