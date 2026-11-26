import React from "react";

interface Props {
  onStart: () => void;
}

const LandingPage: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="landing-container">
      <div className="landing-card">
        <span className="party-icon">🎈</span>
        <h1>Birthday Planner</h1>
        <p className="subtitle">Sweet Celebrations</p>
        <p>Welcome! Planning a birthday party should be fun, not stressful. Let's help you create the perfect celebration with ease and joy.</p>
        <p>Pick your venue, add your favorites, choose meals — and see your total cost instantly!</p>
        <button className="btn-primary" onClick={onStart}>Get Started 🎂</button>
      </div>
    </div>
  );
};

export default LandingPage;