import React from "react";

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onShowDetails: () => void;
}

const Navbar: React.FC<Props> = ({ activeTab, setActiveTab, onShowDetails }) => {
  return (
    <nav className="navbar">
      <h2 className="logo">🎈 Birthday Planner</h2>
      <div className="nav-links">
        {["Venues", "Add-ons", "Meals"].map(tab => (
          <button
            key={tab}
            className={`nav-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
        <button className="btn-secondary" onClick={onShowDetails}>Show Details</button>
      </div>
    </nav>
  );
};

export default Navbar;