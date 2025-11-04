const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const { calculatePredictions } = require('./scoringModel');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data directory
const DATA_DIR = path.join(__dirname, 'data');
const HORSES_FILE = path.join(DATA_DIR, 'horses.json');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize JSON files if they don't exist
if (!fs.existsSync(HORSES_FILE)) {
  fs.writeFileSync(HORSES_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(SUBMISSIONS_FILE)) {
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2));
}

// Helper functions to read/write JSON
const readHorses = () => {
  try {
    const data = fs.readFileSync(HORSES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeHorses = (horses) => {
  fs.writeFileSync(HORSES_FILE, JSON.stringify(horses, null, 2));
};

const readSubmissions = () => {
  try {
    const data = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeSubmissions = (submissions) => {
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2));
};

// ========== HORSES ENDPOINTS ==========

// Get all horses
app.get('/api/horses', (req, res) => {
  const horses = readHorses();
  res.json(horses);
});

// Add a new horse
app.post('/api/horses', (req, res) => {
  const { 
    number, name, trainer, jockey, weight, barrier, age, origin,
    oddsWin, oddsPlace, softRecord, heavyRecord, record3200m, keyLeadUp
  } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'Horse name is required' });
  }

  const horses = readHorses();
  const newHorse = {
    id: Date.now().toString(),
    number: number || '',
    name,
    trainer: trainer || '',
    jockey: jockey || '',
    weight: weight || '',
    barrier: barrier || '',
    age: age || '',
    origin: origin || '',
    oddsWin: oddsWin || '',
    oddsPlace: oddsPlace || '',
    softRecord: softRecord || '',
    heavyRecord: heavyRecord || '',
    record3200m: record3200m || '',
    keyLeadUp: keyLeadUp || '',
    createdAt: new Date().toISOString()
  };

  horses.push(newHorse);
  writeHorses(horses);
  res.status(201).json(newHorse);
});

// Update a horse
app.put('/api/horses/:id', (req, res) => {
  const { id } = req.params;
  const { 
    number, name, trainer, jockey, weight, barrier, age, origin,
    oddsWin, oddsPlace, softRecord, heavyRecord, record3200m, keyLeadUp
  } = req.body;

  const horses = readHorses();
  const horseIndex = horses.findIndex(h => h.id === id);

  if (horseIndex === -1) {
    return res.status(404).json({ error: 'Horse not found' });
  }

  horses[horseIndex] = {
    ...horses[horseIndex],
    number: number !== undefined ? number : horses[horseIndex].number,
    name: name || horses[horseIndex].name,
    trainer: trainer !== undefined ? trainer : horses[horseIndex].trainer,
    jockey: jockey !== undefined ? jockey : horses[horseIndex].jockey,
    weight: weight !== undefined ? weight : horses[horseIndex].weight,
    barrier: barrier !== undefined ? barrier : horses[horseIndex].barrier,
    age: age !== undefined ? age : horses[horseIndex].age,
    origin: origin !== undefined ? origin : horses[horseIndex].origin,
    oddsWin: oddsWin !== undefined ? oddsWin : horses[horseIndex].oddsWin,
    oddsPlace: oddsPlace !== undefined ? oddsPlace : horses[horseIndex].oddsPlace,
    softRecord: softRecord !== undefined ? softRecord : horses[horseIndex].softRecord,
    heavyRecord: heavyRecord !== undefined ? heavyRecord : horses[horseIndex].heavyRecord,
    record3200m: record3200m !== undefined ? record3200m : horses[horseIndex].record3200m,
    keyLeadUp: keyLeadUp !== undefined ? keyLeadUp : horses[horseIndex].keyLeadUp,
    updatedAt: new Date().toISOString()
  };

  writeHorses(horses);
  res.json(horses[horseIndex]);
});

// Delete a horse
app.delete('/api/horses/:id', (req, res) => {
  const { id } = req.params;
  const horses = readHorses();
  const filteredHorses = horses.filter(h => h.id !== id);

  if (horses.length === filteredHorses.length) {
    return res.status(404).json({ error: 'Horse not found' });
  }

  writeHorses(filteredHorses);
  res.json({ message: 'Horse deleted successfully' });
});

// ========== SUBMISSIONS ENDPOINTS ==========

// Get all submissions (leaderboard)
app.get('/api/submissions', (req, res) => {
  const submissions = readSubmissions();
  res.json(submissions);
});

// Submit a pick
app.post('/api/submissions', (req, res) => {
  const { participantName, horseName, aiJustification, screenshotUrl } = req.body;

  if (!participantName || !horseName || !aiJustification) {
    return res.status(400).json({ 
      error: 'Participant name, horse name, and AI justification are required' 
    });
  }

  const submissions = readSubmissions();
  const newSubmission = {
    id: Date.now().toString(),
    participantName,
    horseName,
    aiJustification,
    screenshotUrl: screenshotUrl || '',
    timestamp: new Date().toISOString()
  };

  submissions.push(newSubmission);
  writeSubmissions(submissions);
  res.status(201).json(newSubmission);
});

// Get statistics (picks per horse)
app.get('/api/statistics', (req, res) => {
  const submissions = readSubmissions();
  const picksCount = {};

  submissions.forEach(sub => {
    picksCount[sub.horseName] = (picksCount[sub.horseName] || 0) + 1;
  });

  res.json(picksCount);
});

// Get predictions (scored and ranked horses)
app.get('/api/predictions', (req, res) => {
  const horses = readHorses();
  const trackCondition = req.query.trackCondition || 'Heavy'; // Default to Heavy
  const predictions = calculatePredictions(horses, trackCondition);
  res.json(predictions);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📁 Data stored in: ${DATA_DIR}`);
});

