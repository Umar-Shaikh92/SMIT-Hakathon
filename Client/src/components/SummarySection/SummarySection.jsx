import React, { useState } from "react";
import "./summarySection.css"

const SummarySection = ({ summary }) => {
  const [showEnglish, setShowEnglish] = useState(true);

  if (!summary) return <p>No summary available.</p>;

  const { english, urdu } = summary;

 return (
    <div className="summary-container">
      <h3 className="summary-title">AI Summary (Bilingual)</h3>
      <button onClick={() => setShowEnglish(!showEnglish)} className="toggle-btn">
        {showEnglish ? "Show Roman Urdu" : "Show English"}
      </button>

      <div className="summary-content">
        {showEnglish ? (
          <p className="summary-text english-text">🩺 <b>English:</b> {english}</p>
        ) : (
          <p className="summary-text urdu-text">🇵🇰 <b>Roman Urdu:</b> {urdu}</p>
        )}
      </div>
    </div>
  );

};

export default SummarySection;
