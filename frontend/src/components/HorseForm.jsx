import React, { useState } from 'react';
import axios from 'axios';
import './HorseForm.css';

const HorseForm = ({ onHorseAdded }) => {
  const [formData, setFormData] = useState({
    number: '',
    name: '',
    trainer: '',
    jockey: '',
    weight: '',
    barrier: '',
    age: '',
    origin: '',
    oddsWin: '',
    oddsPlace: '',
    softRecord: '',
    heavyRecord: '',
    record3200m: '',
    keyLeadUp: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Horse name is required');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post('/api/horses', formData);
      setFormData({
        number: '',
        name: '',
        trainer: '',
        jockey: '',
        weight: '',
        barrier: '',
        age: '',
        origin: '',
        oddsWin: '',
        oddsPlace: '',
        softRecord: '',
        heavyRecord: '',
        record3200m: '',
        keyLeadUp: ''
      });
      alert('Horse added successfully!');
      if (onHorseAdded) {
        onHorseAdded();
      }
    } catch (error) {
      console.error('Error adding horse:', error);
      alert('Failed to add horse');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="horse-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h3>Basic Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="number">No.</label>
            <input
              type="text"
              id="number"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="e.g., 1"
            />
          </div>
          <div className="form-group">
            <label htmlFor="name">Horse Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Al Riffa"
            />
          </div>
          <div className="form-group">
            <label htmlFor="trainer">Trainer</label>
            <input
              type="text"
              id="trainer"
              name="trainer"
              value={formData.trainer}
              onChange={handleChange}
              placeholder="e.g., Joseph O'Brien"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="jockey">Jockey</label>
            <input
              type="text"
              id="jockey"
              name="jockey"
              value={formData.jockey}
              onChange={handleChange}
              placeholder="e.g., Mark Zahra"
            />
          </div>
          <div className="form-group">
            <label htmlFor="weight">Weight (kg)</label>
            <input
              type="text"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="e.g., 59.0"
            />
          </div>
          <div className="form-group">
            <label htmlFor="barrier">Barrier</label>
            <input
              type="text"
              id="barrier"
              name="barrier"
              value={formData.barrier}
              onChange={handleChange}
              placeholder="e.g., 19"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="text"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g., 6"
            />
          </div>
          <div className="form-group">
            <label htmlFor="origin">Origin</label>
            <input
              type="text"
              id="origin"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              placeholder="e.g., IRE, GB, FR, AUS, USA"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Odds</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="oddsWin">Odds (Win)</label>
            <input
              type="text"
              id="oddsWin"
              name="oddsWin"
              value={formData.oddsWin}
              onChange={handleChange}
              placeholder="e.g., $7.50"
            />
          </div>
          <div className="form-group">
            <label htmlFor="oddsPlace">Odds (Place)</label>
            <input
              type="text"
              id="oddsPlace"
              name="oddsPlace"
              value={formData.oddsPlace}
              onChange={handleChange}
              placeholder="e.g., $2.80"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Track Records</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="softRecord">Soft Record (S:W-P)</label>
            <input
              type="text"
              id="softRecord"
              name="softRecord"
              value={formData.softRecord}
              onChange={handleChange}
              placeholder="e.g., 7:2-2"
            />
          </div>
          <div className="form-group">
            <label htmlFor="heavyRecord">Heavy Record (S:W-P)</label>
            <input
              type="text"
              id="heavyRecord"
              name="heavyRecord"
              value={formData.heavyRecord}
              onChange={handleChange}
              placeholder="e.g., 0:0-0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="record3200m">3200m Record (S:W-P)</label>
            <input
              type="text"
              id="record3200m"
              name="record3200m"
              value={formData.record3200m}
              onChange={handleChange}
              placeholder="e.g., 0:0-0"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Recent Form</h3>
        <div className="form-group">
          <label htmlFor="keyLeadUp">Key Lead-Up Run/Finish</label>
          <input
            type="text"
            id="keyLeadUp"
            name="keyLeadUp"
            value={formData.keyLeadUp}
            onChange={handleChange}
            placeholder="e.g., Irish St Leger (G1) - 1st"
          />
        </div>
      </div>

      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Horse'}
      </button>
    </form>
  );
};

export default HorseForm;

