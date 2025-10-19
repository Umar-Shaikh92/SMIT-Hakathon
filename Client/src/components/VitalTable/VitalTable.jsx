import React from "react";
import "./vitalTable.css"

const VitalsTable = ({ vitals }) => {
  if (!vitals || vitals.length === 0) {
    return <p>No vitals added yet.</p>;
  }

  return (
    <table border="1" cellPadding="8" style={{ marginTop: "1rem" }} className="vitals-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Blood Pressure</th>
          <th>Sugar (mg/dL)</th>
          <th>Weight (kg)</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        {vitals.slice(-5).reverse().map((v, i) => (
          <tr key={i}>
            <td>{v.date}</td>
            <td>{v.bp}</td>
            <td>{v.sugar}</td>
            <td>{v.weight}</td>
            <td>{v.notes || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VitalsTable;
