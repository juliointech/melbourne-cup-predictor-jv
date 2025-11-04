import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MonteCarloSimulator.css';

const MonteCarloSimulator = () => {
  const [horses, setHorses] = useState([]);
  const [simulationCount, setSimulationCount] = useState(10000);
  const [trackCondition, setTrackCondition] = useState('Likely');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHorses(trackCondition);
  }, [trackCondition]);

  const fetchHorses = async (condition = 'Likely') => {
    try {
      // Get scored horses from predictions endpoint with track condition
      const response = await axios.get(`/api/predictions?trackCondition=${condition}`);
      if (response.data && response.data.length > 0) {
        setHorses(response.data);
      } else {
        console.error('No horses returned from API');
      }
    } catch (error) {
      console.error('Error fetching horses:', error);
      alert(`Error loading horses: ${error.message}. Please ensure the backend server is running and the /api/predictions endpoint is available.`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calculate win score for a horse
   * Uses the 5-factor predictive model scores already calculated by the backend:
   * - Factor 1: Wet Track Performance (40% weight)
   * - Factor 2: Weight Penalty (25% weight)
   * - Factor 3: Stamina & Distance (15% weight)
   * - Factor 4: Barrier Draw (10% weight)
   * - Factor 5: Current Form (10% weight)
   * 
   * The total score is the weighted sum from scoringModel.js
   */
  const getWinScore = (horse) => {
    // Use the total score from the predictions API (already calculated using 5-factor model)
    // Ensure minimum score of 1 to avoid zero probabilities
    if (!horse.scores || !horse.scores.total) {
      console.warn(`Horse ${horse.name} missing scores from predictive model`);
      return 1;
    }
    return Math.max(1, horse.scores.total);
  };

  /**
   * Normalize scores and create probability array
   */
  const createProbabilityArray = (horses) => {
    const scores = horses.map(horse => ({
      ...horse,
      winScore: getWinScore(horse)
    }));

    // Calculate total score
    const totalScore = scores.reduce((sum, horse) => sum + horse.winScore, 0);

    // Create probabilities array
    const probabilities = scores.map(horse => ({
      ...horse,
      probability: horse.winScore / totalScore
    }));

    return probabilities;
  };

  /**
   * Run a single race simulation using weighted random selection
   */
  const runSingleRace = (probabilities) => {
    const random = Math.random();
    let cumulativeProbability = 0;

    for (const horse of probabilities) {
      cumulativeProbability += horse.probability;
      if (random <= cumulativeProbability) {
        return horse.name;
      }
    }

    // Fallback (shouldn't reach here)
    return probabilities[probabilities.length - 1].name;
  };

  /**
   * Run Monte Carlo simulation
   */
  const runSimulation = async () => {
    setIsRunning(true);
    setResults(null);

    try {
      // Fetch horses with current track condition to ensure scores are up to date
      const response = await axios.get(`/api/predictions?trackCondition=${trackCondition}`);
      const currentHorses = response.data || horses;

      if (currentHorses.length === 0) {
        alert('No horses available. Please ensure horses are loaded.');
        setIsRunning(false);
        return;
      }

      // Use setTimeout to allow UI to update
      setTimeout(() => {
        // Step A: Normalize scores and create probabilities
        const probabilities = createProbabilityArray(currentHorses);

        // Step B & C: Initialize win counts and run simulations
        const winCounts = {};
        
        // Initialize all horses with 0 wins
        currentHorses.forEach(horse => {
          winCounts[horse.name] = 0;
        });

        // Step D: Main simulation loop
        for (let i = 0; i < simulationCount; i++) {
          const winner = runSingleRace(probabilities);
          winCounts[winner]++;
        }

        // Step E: Calculate percentages and sort results
        const resultsArray = Object.entries(winCounts)
          .map(([name, wins]) => ({
            name,
            wins,
            percentage: ((wins / simulationCount) * 100).toFixed(2)
          }))
          .sort((a, b) => b.wins - a.wins);

        setResults(resultsArray);
        setIsRunning(false);
      }, 100);
    } catch (error) {
      console.error('Error running simulation:', error);
      alert('Error running simulation. Please try again.');
      setIsRunning(false);
    }
  };

  if (loading) {
    return (
      <div className="simulator-loading">
        <div className="loading-spinner"></div>
        <p>Loading horses...</p>
      </div>
    );
  }

  if (horses.length === 0) {
    return (
      <div className="simulator-error">
        <h3>⚠️ No Horses Available</h3>
        <p>Unable to load horses for simulation.</p>
        <p>Please ensure:</p>
        <ul>
          <li>The backend server is running on port 3001</li>
          <li>The /api/predictions endpoint is accessible</li>
          <li>Horses have been added to the system</li>
        </ul>
        <button onClick={fetchHorses} className="retry-button">
          Retry Loading Horses
        </button>
      </div>
    );
  }

  return (
    <div className="monte-carlo-simulator">
      <div className="simulator-header">
        <h2>🎲 Monte Carlo Race Simulator</h2>
        <p className="simulator-description">
          Run multiple simulated races based on the <strong>5-factor predictive model</strong> to determine 
          the most probable winners. The simulation uses weighted random selection based on each horse's calculated win score.
        </p>
        <div className="model-indicator">
          <strong>Using 5-Factor Predictive Model ({trackCondition === 'Good' ? 'Good Track' : 'Heavy Track'}):</strong>{' '}
          {trackCondition === 'Good' ? (
            <>Class/Form (40%), Stamina (25%), Weight (20%), Barrier (10%), Dry Track Specialists (5%)</>
          ) : (
            <>Wet Track Performance (40%), Weight Penalty (25%), Stamina & Distance (20%), Barrier Draw (10%), Current Form (5%)</>
          )}
        </div>
      </div>

      <div className="simulator-controls">
        <div className="control-group">
          <label htmlFor="trackConditionSelector">Track Condition:</label>
          <select
            id="trackConditionSelector"
            value={trackCondition}
            onChange={(e) => {
              setTrackCondition(e.target.value);
              setResults(null); // Clear previous results when condition changes
            }}
            disabled={isRunning}
            className="track-selector"
          >
            <option value="Good">Good Track (Firm/Fast)</option>
            <option value="Heavy">Heavy Track (Wet/Slog)</option>
            <option value="Likely">Likely Scenario (Soft/Heavy)</option>
          </select>
        </div>
        <div className="control-group">
          <label htmlFor="simulationCount">Number of Simulations:</label>
          <input
            type="number"
            id="simulationCount"
            value={simulationCount}
            onChange={(e) => setSimulationCount(Math.max(1, parseInt(e.target.value) || 10000))}
            min="1"
            max="1000000"
            disabled={isRunning}
          />
        </div>
        <button
          id="runButton"
          onClick={runSimulation}
          disabled={isRunning || horses.length === 0}
          className="run-button"
        >
          {isRunning ? 'Running Simulation...' : 'Run Simulation'}
        </button>
      </div>

      {isRunning && (
        <div className="simulation-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <p>Running {simulationCount.toLocaleString()} simulations...</p>
        </div>
      )}

      {results && (
        <div className="simulator-results" id="resultsContainer">
          <h3>Simulation Results</h3>
          <p className="results-summary">
            Based on {simulationCount.toLocaleString()} simulated races ({trackCondition === 'Good' ? 'Good Track' : trackCondition === 'Heavy' ? 'Heavy Track' : 'Soft/Heavy Track'})
          </p>
          <div className="results-list">
            {results.map((result, index) => (
              <div
                key={result.name}
                className={`result-item ${index < 3 ? `rank-${index + 1}` : ''}`}
              >
                <div className="result-rank">
                  {index === 0 && '🥇'}
                  {index === 1 && '🥈'}
                  {index === 2 && '🥉'}
                  {index > 2 && `#${index + 1}`}
                </div>
                <div className="result-name">{result.name}</div>
                <div className="result-stats">
                  <span className="result-wins">{result.wins.toLocaleString()} wins</span>
                  <span className="result-percentage">{result.percentage}%</span>
                </div>
                <div className="result-bar">
                  <div
                    className="result-bar-fill"
                    style={{ width: `${result.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!results && !isRunning && (
        <div className="simulator-placeholder">
          <p>Click "Run Simulation" to start the Monte Carlo simulation</p>
          <p className="placeholder-note">
            The simulation will use the 5-factor predictive model to calculate win probabilities
            and run multiple weighted random races to determine the most probable winners.
          </p>
        </div>
      )}
    </div>
  );
};

export default MonteCarloSimulator;

