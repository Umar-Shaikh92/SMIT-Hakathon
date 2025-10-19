import React, { useEffect, useState } from "react";
import './reportList.css';

const ReportList = ({ userId }) => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch(`/api/reports/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error(err));
  }, [userId]);

return (
    <div className="reports-container">
      <h3 className="reports-title">Your Reports</h3>
      <ul className="reports-list">
        {reports.map((report) => (
          <li key={report._id} className="report-card">
            <p className="report-type">{report.type} – {new Date(report.createdAt).toLocaleDateString()}</p>
            <p className="report-summary">Summary: {report.summary?.slice(0, 80)}...</p>
            <button className="view-report-btn">View Report</button>
          </li>
        ))}
      </ul>
    </div>
  );


};

export default ReportList;
