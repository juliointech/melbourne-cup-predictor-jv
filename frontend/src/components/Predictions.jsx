import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Predictions.css';

const Predictions = () => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedHorse, setSelectedHorse] = useState(null);

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      const response = await axios.get('/api/predictions');
      setPredictions(response.data);
    } catch (error) {
      console.error('Error fetching predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankColor = (rank) => {
    if (rank === 1) return '#FFD700'; // Gold
    if (rank === 2) return '#C0C0C0'; // Silver
    if (rank === 3) return '#CD7F32'; // Bronze
    if (rank <= 5) return '#90EE90'; // Light green
    if (rank <= 10) return '#87CEEB'; // Sky blue
    return '#E0E0E0'; // Light gray
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#4CAF50'; // Green
    if (score >= 50) return '#FFC107'; // Amber
    return '#F44336'; // Red
  };

  /**
   * Generate brief explanation for why a horse is in top 3
   */
  const generateExplanation = (horse) => {
    if (horse.rank > 3) return null;

    const factors = horse.factorBreakdown;
    const reasons = [];

    // Check Wet Track Performance (most important - 40%)
    if (factors.factor1.score >= 60) {
      const heavyRecord = horse.heavyRecord || '0:0-0';
      const softRecord = horse.softRecord || '0:0-0';
      if (heavyRecord.includes('1') || heavyRecord.includes('2')) {
        reasons.push('strong wet track specialist');
      } else if (softRecord.includes('1') || softRecord.includes('2')) {
        reasons.push('proven soft track form');
      } else {
        reasons.push('excellent wet track credentials');
      }
    }

    // Check Weight (25% - sweet spot advantage)
    const weight = parseFloat(horse.weight) || 0;
    if (weight >= 51 && weight <= 55.5) {
      reasons.push('optimal weight range');
    } else if (weight < 57) {
      reasons.push('favorable weight');
    }

    // Check Stamina (15%)
    if (factors.factor3.score >= 60) {
      if (horse.record3200m && (horse.record3200m.includes('Win') || horse.record3200m.includes('1st'))) {
        reasons.push('proven 3200m winner');
      } else {
        reasons.push('strong stamina profile');
      }
    }

    // Check Barrier (10%)
    const barrier = parseInt(horse.barrier) || 0;
    if (barrier >= 4 && barrier <= 12) {
      reasons.push('good barrier draw');
    } else if (barrier <= 3) {
      reasons.push('inside barrier');
    }

    // Check Form (10%)
    if (factors.factor5.score >= 60) {
      if (horse.keyLeadUp && (horse.keyLeadUp.includes('1st') || horse.keyLeadUp.includes('2nd'))) {
        reasons.push('excellent recent form');
      } else {
        reasons.push('strong lead-up run');
      }
    }

    // If no specific reasons found, use general strengths
    if (reasons.length === 0) {
      if (factors.factor1.score >= 50) reasons.push('solid wet track ability');
      if (factors.factor2.score >= 70) reasons.push('weight advantage');
    }

    // Combine into a brief explanation
    if (reasons.length === 0) {
      return 'Strong overall profile across all factors';
    }

    // Take top 2-3 reasons
    const topReasons = reasons.slice(0, 3);
    return `Top ${horse.rank} due to ${topReasons.join(', ')}`;
  };

  if (loading) {
    return (
      <div className="predictions-loading">
        <div className="loading-spinner"></div>
        <p>Calculating predictions...</p>
      </div>
    );
  }

  return (
    <div className="predictions-container">
      <div className="predictions-header">
        <h2>🏆 Quantitative Prediction Model</h2>
        <p className="model-assumption">
          <strong>Track Condition Assumption:</strong> Soft 7 to Heavy 8
        </p>
        <p className="model-description">
          Horses are scored using 5 weighted factors optimized for heavy track conditions.
          The model prioritizes wet track specialists and penalizes top weights.
        </p>
      </div>

      <div className="predictions-grid">
        <div className="predictions-list">
          <h3>Rankings</h3>
          <div className="predictions-table">
            <div className="table-header">
              <div className="col-rank">Rank</div>
              <div className="col-number">#</div>
              <div className="col-name">Horse</div>
              <div className="col-score">Score</div>
              <div className="col-odds">Odds</div>
            </div>
            {predictions.map((horse) => {
              const explanation = generateExplanation(horse);
              return (
                <div key={horse.id}>
                  <div
                    className={`prediction-row ${selectedHorse?.id === horse.id ? 'selected' : ''}`}
                    onClick={() => setSelectedHorse(horse)}
                    style={{ 
                      borderLeft: `4px solid ${getRankColor(horse.rank)}`,
                      backgroundColor: horse.rank <= 3 ? `${getRankColor(horse.rank)}20` : 'white'
                    }}
                  >
                    <div className="col-rank">
                      <span className="rank-badge" style={{ backgroundColor: getRankColor(horse.rank) }}>
                        {horse.rank}
                      </span>
                    </div>
                    <div className="col-number">{horse.number}</div>
                    <div className="col-name">
                      <strong>{horse.name}</strong>
                    </div>
                    <div className="col-score">
                      <span className="score-value" style={{ color: getScoreColor(horse.scores.total) }}>
                        {horse.scores.total.toFixed(1)}
                      </span>
                    </div>
                    <div className="col-odds">{horse.oddsWin || 'N/A'}</div>
                  </div>
                  {explanation && (
                    <div className="prediction-explanation" style={{ borderLeft: `4px solid ${getRankColor(horse.rank)}` }}>
                      <span className="explanation-icon">💡</span>
                      <span className="explanation-text">{explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {selectedHorse && (
          <div className="prediction-details">
            <h3>Detailed Analysis: {selectedHorse.name}</h3>
            
            <div className="horse-basic-info">
              <div className="info-item">
                <span className="label">Trainer:</span>
                <span>{selectedHorse.trainer}</span>
              </div>
              <div className="info-item">
                <span className="label">Jockey:</span>
                <span>{selectedHorse.jockey}</span>
              </div>
              <div className="info-item">
                <span className="label">Weight:</span>
                <span>{selectedHorse.weight} kg</span>
              </div>
              <div className="info-item">
                <span className="label">Barrier:</span>
                <span>{selectedHorse.barrier}</span>
              </div>
              <div className="info-item">
                <span className="label">Key Lead-Up:</span>
                <span>{selectedHorse.keyLeadUp}</span>
              </div>
            </div>

            <div className="score-breakdown">
              <h4>Score Breakdown</h4>
              <div className="total-score-display">
                <div className="total-score-value" style={{ color: getScoreColor(selectedHorse.scores.total) }}>
                  {selectedHorse.scores.total.toFixed(1)} / 100
                </div>
                <div className="total-score-label">Overall Score</div>
              </div>

              {Object.values(selectedHorse.factorBreakdown).map((factor, index) => (
                <div key={index} className="factor-item">
                  <div className="factor-header">
                    <span className="factor-name">{factor.name}</span>
                    <span className="factor-weight">({factor.weight}% weight)</span>
                  </div>
                  <div className="factor-score-bar">
                    <div 
                      className="factor-score-fill"
                      style={{ 
                        width: `${factor.score}%`,
                        backgroundColor: getScoreColor(factor.score)
                      }}
                    />
                    <span className="factor-score-value">{factor.score.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="track-records">
              <h4>Track Records</h4>
              <div className="record-item">
                <span className="record-label">Soft Track:</span>
                <span>{selectedHorse.softRecord || 'N/A'}</span>
              </div>
              <div className="record-item">
                <span className="record-label">Heavy Track:</span>
                <span>{selectedHorse.heavyRecord || 'N/A'}</span>
              </div>
              <div className="record-item">
                <span className="record-label">3200m Record:</span>
                <span>{selectedHorse.record3200m || 'N/A'}</span>
              </div>
            </div>
          </div>
        )}

        {!selectedHorse && (
          <div className="prediction-details-placeholder">
            <p>Select a horse from the rankings to view detailed analysis</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predictions;

