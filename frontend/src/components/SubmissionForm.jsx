import React, { useState } from 'react';
import axios from 'axios';
import './SubmissionForm.css';

const SubmissionForm = ({ horses, onSubmissionAdded }) => {
  const [formData, setFormData] = useState({
    participantName: '',
    horseName: '',
    aiJustification: '',
    screenshotUrl: ''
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

    if (!formData.participantName.trim() || !formData.horseName || !formData.aiJustification.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post('/api/submissions', formData);
      setFormData({
        participantName: '',
        horseName: '',
        aiJustification: '',
        screenshotUrl: ''
      });
      alert('Submission successful!');
      if (onSubmissionAdded) {
        onSubmissionAdded();
      }
    } catch (error) {
      console.error('Error submitting:', error);
      alert('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="submission-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="participantName">Your Name *</label>
        <input
          type="text"
          id="participantName"
          name="participantName"
          value={formData.participantName}
          onChange={handleChange}
          required
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="horseName">Pick a Horse *</label>
        <select
          id="horseName"
          name="horseName"
          value={formData.horseName}
          onChange={handleChange}
          required
        >
          <option value="">Select a horse...</option>
          {horses.map((horse) => (
            <option key={horse.id} value={horse.name}>
              {horse.name}
            </option>
          ))}
        </select>
        {horses.length === 0 && (
          <p className="helper-text">No horses available. Please add horses first.</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="aiJustification">AI Justification / Explanation *</label>
        <textarea
          id="aiJustification"
          name="aiJustification"
          value={formData.aiJustification}
          onChange={handleChange}
          required
          rows="6"
          placeholder="Explain your AI prediction method and reasoning..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="screenshotUrl">Screenshot URL (Optional)</label>
        <input
          type="url"
          id="screenshotUrl"
          name="screenshotUrl"
          value={formData.screenshotUrl}
          onChange={handleChange}
          placeholder="https://example.com/screenshot.png"
        />
        <p className="helper-text">Paste a URL to your screenshot or upload to an image hosting service</p>
      </div>

      <button type="submit" className="submit-btn" disabled={submitting || horses.length === 0}>
        {submitting ? 'Submitting...' : 'Submit Prediction'}
      </button>
    </form>
  );
};

export default SubmissionForm;

