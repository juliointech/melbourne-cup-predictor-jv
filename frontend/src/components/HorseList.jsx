import React from 'react';
import axios from 'axios';
import './HorseList.css';

const HorseList = ({ horses, editable = false, onHorseAdded }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this horse?')) {
      return;
    }

    try {
      await axios.delete(`/api/horses/${id}`);
      if (onHorseAdded) {
        onHorseAdded();
      }
    } catch (error) {
      console.error('Error deleting horse:', error);
      alert('Failed to delete horse');
    }
  };

  if (horses.length === 0) {
    return (
      <div className="empty-state">
        <p>No horses added yet. Add horses in the "Manage Horses" tab.</p>
      </div>
    );
  }

  return (
    <div className="horse-list">
      {horses.map((horse) => (
        <div key={horse.id} className="horse-card">
          <div className="horse-card-header">
            <div className="horse-title">
              {horse.number && <span className="horse-number">#{horse.number}</span>}
              <h3>{horse.name}</h3>
            </div>
            {editable && (
              <button
                className="delete-btn"
                onClick={() => handleDelete(horse.id)}
              >
                ×
              </button>
            )}
          </div>
          <div className="horse-card-body">
            <div className="horse-info-grid">
              <div className="horse-info-row">
                <span className="label">Trainer:</span>
                <span>{horse.trainer || 'N/A'}</span>
              </div>
              <div className="horse-info-row">
                <span className="label">Jockey:</span>
                <span>{horse.jockey || 'N/A'}</span>
              </div>
              <div className="horse-info-row">
                <span className="label">Age:</span>
                <span>{horse.age || 'N/A'}</span>
              </div>
              <div className="horse-info-row">
                <span className="label">Origin:</span>
                <span>{horse.origin || 'N/A'}</span>
              </div>
              {horse.weight && (
                <div className="horse-info-row">
                  <span className="label">Weight:</span>
                  <span>{horse.weight} kg</span>
                </div>
              )}
              {horse.barrier && (
                <div className="horse-info-row">
                  <span className="label">Barrier:</span>
                  <span>{horse.barrier}</span>
                </div>
              )}
              {horse.oddsWin && (
                <div className="horse-info-row">
                  <span className="label">Odds (Win):</span>
                  <span className="odds">{horse.oddsWin}</span>
                </div>
              )}
              {horse.oddsPlace && (
                <div className="horse-info-row">
                  <span className="label">Odds (Place):</span>
                  <span className="odds">{horse.oddsPlace}</span>
                </div>
              )}
            </div>
            
            {(horse.softRecord || horse.heavyRecord || horse.record3200m) && (
              <div className="horse-records">
                <h4>Track Records</h4>
                <div className="horse-info-grid">
                  {horse.softRecord && (
                    <div className="horse-info-row">
                      <span className="label">Soft:</span>
                      <span>{horse.softRecord}</span>
                    </div>
                  )}
                  {horse.heavyRecord && (
                    <div className="horse-info-row">
                      <span className="label">Heavy:</span>
                      <span>{horse.heavyRecord}</span>
                    </div>
                  )}
                  {horse.record3200m && (
                    <div className="horse-info-row">
                      <span className="label">3200m:</span>
                      <span>{horse.record3200m}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {horse.keyLeadUp && (
              <div className="horse-info-row notes">
                <span className="label">Key Lead-Up:</span>
                <span>{horse.keyLeadUp}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HorseList;

