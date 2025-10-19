import React from "react";
import './summaryCard.css'

const SummaryCards = ({ totalReports, recentVitals, lastAnalysisDate }) => {
    return (
  <div className="health-stats-container">
    <div className="stat-card">
      <div className="stat-icon">📊</div>
      <div className="stat-content">
        <div className="stat-label">Total Reports Uploaded</div>
        <div className="stat-value">{totalReports}</div>
      </div>
    </div>
    
    <div className="stat-card">
      <div className="stat-icon">❤️</div>
      <div className="stat-content">
        <div className="stat-label">Recent Vitals</div>
        <div className="stat-value">{recentVitals}</div>
      </div>
    </div>
    
    <div className="stat-card">
      <div className="stat-icon">🔍</div>
      <div className="stat-content">
        <div className="stat-label">Last Analysis</div>
        <div className="stat-value">{lastAnalysisDate}</div>
      </div>
    </div>
  </div>
);
};

export default SummaryCards;
