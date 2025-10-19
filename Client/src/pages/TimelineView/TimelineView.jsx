import React, { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
import TimelineItem from "../../components/TimelineItem/TimelineItem";
import "./timeLineView.css"

const TimelineView = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    Promise.all([
      fetch("/api/reports/user", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
      fetch("/api/vitals/user", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
    ])
      .then(([reports, vitals]) => {
        // normalize data
        const reportEntries = reports.map((r) => ({
          _id: r._id,
          type: "report",
          date: r.reportDate,
          reportType: r.reportType || "Medical Report",
          summary: r.summary?.english || "",
        }));

        const vitalEntries = vitals.map((v) => ({
          _id: v._id,
          type: "vitals",
          date: v.date,
          bp: v.bp,
          sugar: v.sugar,
          weight: v.weight,
        }));

        const allEntries = [...reportEntries, ...vitalEntries].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        setEntries(allEntries);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading timeline...</p>;

//   return (
//     <div>
//       {/* <Navbar user={{ name: "Ali" }} onLogout={() => {}} /> */}

//       <h2>Health Timeline</h2>
//       <p>
//         Your entire medical journey — reports and vitals — shown below in
//         chronological order.
//       </p>

//       <div style={{ marginTop: "1rem" }}>
//         {entries.length > 0 ? (
//           entries.map((entry, i) => <TimelineItem key={i} entry={entry} />)
//         ) : (
//           <p>No reports or vitals added yet.</p>
//         )}
//       </div>
//     </div>
//   );

return (
    <div className="timeline-container">
      {/* <Navbar user={{ name: "Ali" }} onLogout={() => {}} /> */}

      <div className="timeline-content">
        <h2 className="timeline-title">Health Timeline</h2>
        <p className="timeline-description">
          Your entire medical journey — reports and vitals — shown below in
          chronological order.
        </p>

        <div className="timeline-entries">
          {entries.length > 0 ? (
            entries.map((entry, i) => <TimelineItem key={i} entry={entry} />)
          ) : (
            <p className="no-entries-message">No reports or vitals added yet.</p>
          )}
        </div>
      </div>
    </div>
  );

};

export default TimelineView;
