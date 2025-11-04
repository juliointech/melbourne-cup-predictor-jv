const fs = require('fs');
const path = require('path');

// For Netlify, we'll use the bundled data file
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
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    if (event.httpMethod === 'GET') {
      const horses = getHorsesData();
      return {
        statusCode: 200,
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(horses),
      };
    }

    // For POST/PUT/DELETE, we can't write to files in Netlify
    // Return a message indicating this is read-only in production
    return {
      statusCode: 501,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        error: 'Write operations not available in production. Use local development for data management.' 
      }),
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

