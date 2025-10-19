import React from "react";
import "./timeLineItem.css"

const TimelineItem = ({ entry }) => {
  const isReport = entry.type === "report";

return (
    <div className="timeline-entry">
      <div className="entry-header">
        <strong className="entry-date">{entry.date}</strong> —{" "}
        <span className="entry-type">{isReport ? entry.reportType : "Vitals Entry"}</span>
      </div>

      <div className="entry-content">
        {isReport ? (
          <p className="report-summary">
            🧾 <b>Summary:</b>{" "}
            {entry.summary
              ? entry.summary.slice(0, 80) + "..."
              : "No summary yet."}
          </p>
        ) : (
          <p className="vitals-data">
            ❤️ BP: {entry.bp}, Sugar: {entry.sugar}, Weight: {entry.weight}
          </p>
        )}
      </div>

      {isReport && (
        <button className="view-report-btn" onClick={() => (window.location.href = `/report/${entry._id}`)}>
          View Report
        </button>
      )}

      <div className="entry-divider"></div>
    </div>
  );

};

export default TimelineItem;
