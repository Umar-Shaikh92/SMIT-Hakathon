import React, { useState } from "react";
import SummaryCards from "../../components/SummaryCard/SummaryCards";
import ReportList from "../../components/ReportList/ReportList";
import './dashboard.css'

const Dashboard = () => {
  const [user, setUser] = useState({ name: "Ali", id: "12345" });
  const [vitals, setVitals] = useState([
    { date: "2025-10-01", bp: "120/80", sugar: "95" },
    { date: "2025-10-10", bp: "125/85", sugar: "100" },
  ]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>

      <SummaryCards
        totalReports={4}
        recentVitals={`BP: ${vitals[vitals.length - 1].bp}`}
        lastAnalysisDate="2025-10-10"
      />

      <div className="dashboard-actions">
        <button className="action-btn primary-btn" onClick={() => window.location.href = "/upload"}>Upload New Report</button>
        <button className="action-btn secondary-btn" onClick={() => (window.location.href = "/vitals")}>Add Manual Vitals</button>
      </div>

      <ReportList userId={user.id} />
    </div>
  );


};

export default Dashboard;
