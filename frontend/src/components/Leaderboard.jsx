import React from 'react';
import './Leaderboard.css';

const Leaderboard = ({ submissions, compact = false }) => {
  if (submissions.length === 0) {
    return (
      <div className="empty-state">
        <p>No submissions yet. Be the first to submit your prediction!</p>
      </div>
    );
  }

  const displaySubmissions = compact ? submissions : submissions;

  return (
    <div className={`leaderboard ${compact ? 'compact' : ''}`}>
      {displaySubmissions.map((submission) => (
        <div key={submission.id} className="submission-card">
          <div className="submission-header">
            <div className="submission-name">
              <strong>{submission.participantName}</strong>
            </div>
            <div className="submission-horse">
              <span className="horse-badge">🏇 {submission.horseName}</span>
            </div>
          </div>
          <div className="submission-rationale">
            {compact ? (
              <p>{submission.aiJustification.substring(0, 150)}...</p>
            ) : (
              <p>{submission.aiJustification}</p>
            )}
          </div>
          {submission.screenshotUrl && (
            <div className="submission-screenshot">
              <a href={submission.screenshotUrl} target="_blank" rel="noopener noreferrer">
                View Screenshot →
              </a>
            </div>
          )}
          <div className="submission-timestamp">
            {new Date(submission.timestamp).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Leaderboard;

