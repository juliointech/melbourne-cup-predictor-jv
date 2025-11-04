import React, { useState } from 'react';
import HorseList from './HorseList';
import HorseForm from './HorseForm';
import Predictions from './Predictions';
import MonteCarloSimulator from './MonteCarloSimulator';
import About from './About';
import './Dashboard.css';

const Dashboard = ({ horses, onHorseAdded }) => {
  const [activeTab, setActiveTab] = useState('predictions');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🏇 AI Melbourne Cup Sweepstakes Predictor</h1>
        <p className="subtitle">2025 Edition</p>
      </header>

      <nav className="dashboard-nav">
        <button
          className={activeTab === 'predictions' ? 'active' : ''}
          onClick={() => setActiveTab('predictions')}
        >
          AI Predictions
        </button>
        <button
          className={activeTab === 'simulator' ? 'active' : ''}
          onClick={() => setActiveTab('simulator')}
        >
          Monte Carlo Simulator
        </button>
        <button
          className={activeTab === 'horses' ? 'active' : ''}
          onClick={() => setActiveTab('horses')}
        >
          All Horses
        </button>
        <button
          className={activeTab === 'manage' ? 'active' : ''}
          onClick={() => setActiveTab('manage')}
        >
          Manage Horses
        </button>
        <button
          className={activeTab === 'about' ? 'active' : ''}
          onClick={() => setActiveTab('about')}
        >
          About
        </button>
      </nav>

      <main className="dashboard-content">
        {activeTab === 'predictions' && (
          <Predictions />
        )}

        {activeTab === 'simulator' && (
          <MonteCarloSimulator />
        )}

        {activeTab === 'horses' && (
          <div className="dashboard-section full-width">
            <h2>All Horses</h2>
            <HorseList horses={horses} />
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="dashboard-section full-width">
            <h2>Add/Manage Horses</h2>
            <HorseForm onHorseAdded={onHorseAdded} />
            <div style={{ marginTop: '40px' }}>
              <h2>All Horses</h2>
              <HorseList horses={horses} editable onHorseAdded={onHorseAdded} />
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <About />
        )}
      </main>
    </div>
  );
};

export default Dashboard;

