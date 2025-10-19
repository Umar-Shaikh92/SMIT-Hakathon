import React from "react";
import "./doctorAdvice.css"

const DoctorAdvice = ({ questions = [], tips = [] }) => {
 return (
    <div className="doctor-advice-container">
      <h3 className="advice-section-title">Doctor Questions</h3>
      {questions && questions.length > 0 ? (
        <ul className="advice-list questions-list">
          {questions.map((q, i) => (
            <li key={i} className="advice-item">❓ {q}</li>
          ))}
        </ul>
      ) : (
        <p className="no-content-message">No questions generated.</p>
      )}

      <h3 className="advice-section-title">Diet & Lifestyle Advice</h3>
      {tips && tips.length > 0 ? (
        <ul className="advice-list tips-list">
          {tips.map((t, i) => (
            <li key={i} className="advice-item">🥗 {t}</li>
          ))}
        </ul>
      ) : (
        <p className="no-content-message">No advice found.</p>
      )}

      <p className="disclaimer-text">
        ⚠️ Disclaimer: AI sirf samajhne ke liye hai, ilaaj ke liye nahi.
      </p>
    </div>
  );

};

export default DoctorAdvice;
