import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>📊 About the AI Melbourne Cup Predictor</h1>
        <p className="about-subtitle">Methodology & Predictive Model</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Research & Data Analysis</h2>
          <p>
            To develop this predictive model, we utilized <strong>Gemini Deep Research mode</strong> to conduct 
            comprehensive analysis of all competing horses. The research examined:
          </p>
          <ul className="about-list">
            <li>Detailed performance statistics and historical records</li>
            <li>Individual horse profiles and racing history</li>
            <li>Jockey assignments and their track records</li>
            <li>Trainer performance and strategic history</li>
            <li>Barrier draw positions and their impact</li>
            <li>Weight assignments and historical significance</li>
            <li>Track condition preferences and wet/heavy ground performance</li>
            <li>Distance suitability and stamina profiles</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Predictive Model Development</h2>
          <p>
            Based on the projected track conditions (Soft 7 to Heavy 8), Gemini was tasked with generating 
            a <strong>key winning formula</strong> optimized for rain-affected ground. This formula became the 
            foundation of our 5-factor weighted predictive model:
          </p>
          <div className="model-factors">
            <div className="factor-card">
              <div className="factor-header">
                <span className="factor-number">1</span>
                <h3>Wet Track Performance</h3>
                <span className="factor-weight">40%</span>
              </div>
              <p>The most critical factor for heavy track conditions. Rewards horses with proven form on wet/heavy ground and penalizes those untried in these conditions.</p>
            </div>
            <div className="factor-card">
              <div className="factor-header">
                <span className="factor-number">2</span>
                <h3>Weight Penalty</h3>
                <span className="factor-weight">25%</span>
              </div>
              <p>Heavy tracks amplify weight impact. Penalizes top weights (57kg+) and rewards horses in the historical sweet spot (51-55.5kg).</p>
            </div>
            <div className="factor-card">
              <div className="factor-header">
                <span className="factor-number">3</span>
                <h3>Stamina & Distance</h3>
                <span className="factor-weight">15%</span>
              </div>
              <p>Evaluates proven ability at 3200m. Rewards horses with strong distance records and penalizes distance queries.</p>
            </div>
            <div className="factor-card">
              <div className="factor-header">
                <span className="factor-number">4</span>
                <h3>Barrier Draw</h3>
                <span className="factor-weight">10%</span>
              </div>
              <p>Energy conservation is crucial on heavy tracks. Penalizes wide barriers and rewards favorable draws (4-12).</p>
            </div>
            <div className="factor-card">
              <div className="factor-header">
                <span className="factor-number">5</span>
                <h3>Current Form</h3>
                <span className="factor-weight">10%</span>
              </div>
              <p>Recent performance in key lead-up races. Rewards strong form in trials like Caulfield Cup.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Monte Carlo Simulation</h2>
          <p>
            To enhance the predictive capabilities, we've incorporated a <strong>Monte Carlo simulation feature</strong> 
            that allows users to run multiple simulated races and observe win probabilities across different scenarios.
          </p>
          <p>
            The simulation uses weighted random selection based on each horse's calculated win score from the 5-factor 
            model. You can adjust the number of simulated races (e.g., 100, 1,000, or 10,000) to see how win probabilities 
            stabilize as the sample size increases.
          </p>
          <p className="highlight-box">
            <strong>Key Insight:</strong> By simulating hundreds or thousands of races, we can identify the most probable 
            winners based on statistical probability, accounting for the inherent randomness in racing outcomes while respecting 
            the weighted factors of our predictive model.
          </p>
        </section>

        <section className="about-section">
          <h2>How to Use This Tool</h2>
          <div className="usage-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>View AI Predictions</h3>
                <p>See all horses ranked by their calculated win scores based on the 5-factor model. The top 3 horses include brief explanations of their strengths.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Run Monte Carlo Simulation</h3>
                <p>Simulate multiple races to see win probabilities. Adjust the number of simulations to see how probabilities converge with larger sample sizes.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Explore Horse Details</h3>
                <p>Click on any horse to view detailed analysis including factor-by-factor score breakdowns and track records.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section disclaimer">
          <h2>Disclaimer</h2>
          <p>
            This predictive model is designed for informational and analytical purposes. Racing outcomes are inherently 
            unpredictable, and past performance does not guarantee future results. The model assumes Soft 7 to Heavy 8 track 
            conditions and should be interpreted within that context. Always gamble responsibly.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;

