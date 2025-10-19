// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Loader from "../components/Loader";

// const UploadReport = () => {
//   const navigate = useNavigate();

//   const [file, setFile] = useState(null);
//   const [reportType, setReportType] = useState("");
//   const [reportDate, setReportDate] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!file || !reportType || !reportDate) {
//       alert("Please fill all fields and upload a file.");
//       return;
//     }

//     setLoading(true);
//     setMessage("");

//     try {
//       const formData = new FormData();
//       formData.append("report", file);
//       formData.append("reportType", reportType);
//       formData.append("reportDate", reportDate);

//       const token = localStorage.getItem("token");

//       const res = await fetch("/api/reports/analyze", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // navigate to the View Report page after successful upload
//         navigate(`/report/${data._id}`);
//       } else {
//         setMessage(data.error || "Error analyzing report.");
//       }
//     } catch (error) {
//       console.error(error);
//       setMessage("Something went wrong. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <Navbar user={{ name: "Ali" }} onLogout={() => {}} />

//       <h2>Upload Medical Report</h2>

//       <p>
//         Gemini will analyze your report and explain it in English + Roman Urdu.
//       </p>

//       {loading ? (
//         <Loader />
//       ) : (
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Report Type:</label>
//             <input
//               type="text"
//               value={reportType}
//               onChange={(e) => setReportType(e.target.value)}
//               placeholder="e.g., Blood Test, X-ray"
//             />
//           </div>

//           <div>
//             <label>Report Date:</label>
//             <input
//               type="date"
//               value={reportDate}
//               onChange={(e) => setReportDate(e.target.value)}
//             />
//           </div>

//           <div>
//             <label>Upload Report File:</label>
//             <input
//               type="file"
//               accept=".pdf, .jpg, .jpeg, .png"
//               onChange={handleFileChange}
//             />
//           </div>

//           <button type="submit">Upload and Analyze</button>
//         </form>
//       )}

//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default UploadReport;




import React, { useState } from "react";
import { useNavigate } from "react-router";
import Loader from "../../components/Loader/Loader";
import './uploadReport.css'
import axios from "axios";

const UploadReport = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [reportType, setReportType] = useState("");
  const [reportDate, setReportDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !reportType || !reportDate) {
      alert("Please fill all fields and upload a file.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("report", file);
      formData.append("reportType", reportType);
      formData.append("reportDate", reportDate);

      const token = localStorage.getItem("token");

      const res = await fetch("/api/reports/analyze", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const text = await res.text();
let data = null;
try {
  data = text ? JSON.parse(text) : null;
} catch (err) {
  console.error("❌ JSON parse failed:", err, "Response text:", text);
}


      if (res.ok) {
        navigate(`/report/${data._id}`);
      } else {
        setMessage(data.error || "Error analyzing report.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-report-container">

      <div className="upload-report-content">
        <h2 className="upload-title">Upload Medical Report</h2>

        <p className="upload-description">
          Gemini will analyze your report and explain it in English + Roman Urdu.
        </p>

        {loading ? (
          <Loader />
        ) : (
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label className="form-label">Report Type:</label>
              <input
                type="text"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                placeholder="e.g., Blood Test, X-ray"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Report Date:</label>
              <input
                type="date"
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Upload Report File:</label>
              <input
                type="file"
                accept=".pdf, .jpg, .jpeg, .png"
                onChange={handleFileChange}
                className="file-input"
              />
            </div>

            <button type="submit" className="submit-btn">Upload and Analyze</button>
          </form>
        )}

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default UploadReport;