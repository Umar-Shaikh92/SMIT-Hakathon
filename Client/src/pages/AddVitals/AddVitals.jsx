import React, { useState, useEffect } from "react";
import VitalsTable from "../../components/VitalTable/VitalTable";
import "./addVitals.css"

const AddVitals = () => {
  const [vitals, setVitals] = useState([]);
  const [form, setForm] = useState({
    date: "",
    bp: "",
    sugar: "",
    weight: "",
    notes: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch existing vitals (for preview)
  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("/api/vitals/user", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setVitals(data))
      .catch((err) => console.error(err))
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit new vitals
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/vitals/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Vitals added successfully ✅");
        setVitals((prev) => [...prev, form]);
        setForm({ date: "", bp: "", sugar: "", weight: "", notes: "" });
      } else {
        setMessage(data.error || "Error saving vitals.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

//   return (
//     <div>
//       {/* <Navbar user={{ name: "Ali" }} onLogout={() => {}} /> */}

//       <h2>Add Manual Vitals</h2>
//       <p>
//         Add your daily vitals manually — Gemini will use this data for better
//         health insights later.
//       </p>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Date:</label>
//           <input
//             type="date"
//             name="date"
//             value={form.date}
//             onChange={handleChange}
//           />
//         </div>

//         <div>
//           <label>Blood Pressure (mmHg):</label>
//           <input
//             type="text"
//             name="bp"
//             value={form.bp}
//             onChange={handleChange}
//             placeholder="e.g., 120/80"
//           />
//         </div>

//         <div>
//           <label>Sugar (mg/dL):</label>
//           <input
//             type="number"
//             name="sugar"
//             value={form.sugar}
//             onChange={handleChange}
//             placeholder="e.g., 95"
//           />
//         </div>

//         <div>
//           <label>Weight (kg):</label>
//           <input
//             type="number"
//             name="weight"
//             value={form.weight}
//             onChange={handleChange}
//             placeholder="e.g., 70"
//           />
//         </div>

//         <div>
//           <label>Notes:</label>
//           <textarea
//             name="notes"
//             value={form.notes}
//             onChange={handleChange}
//             placeholder="Optional notes..."
//           ></textarea>
//         </div>

//         <button type="submit" disabled={loading}>
//           {loading ? "Saving..." : "Save Vitals"}
//         </button>
//       </form>

//       {message && <p>{message}</p>}

//       <h3>Recent Entries</h3>
//       <VitalsTable vitals={vitals} />
//     </div>
//   );


return (
    <div className="vitals-container">
      {/* <Navbar user={{ name: "Ali" }} onLogout={() => {}} /> */}

      <div className="vitals-content">
        <h2 className="vitals-title">Add Manual Vitals</h2>
        <p className="vitals-description">
          Add your daily vitals manually — Gemini will use this data for better
          health insights later.
        </p>

        <form onSubmit={handleSubmit} className="vitals-form">
          <div className="form-group">
            <label className="form-label">Date:</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Blood Pressure (mmHg):</label>
            <input
              type="text"
              name="bp"
              value={form.bp}
              onChange={handleChange}
              placeholder="e.g., 120/80"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Sugar (mg/dL):</label>
            <input
              type="number"
              name="sugar"
              value={form.sugar}
              onChange={handleChange}
              placeholder="e.g., 95"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Weight (kg):</label>
            <input
              type="number"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              placeholder="e.g., 70"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes:</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Optional notes..."
              className="form-textarea"
            ></textarea>
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "Saving..." : "Save Vitals"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}

        <h3 className="recent-entries-title">Recent Entries</h3>
        <VitalsTable vitals={vitals} />
      </div>
    </div>
  );

};

export default AddVitals;
