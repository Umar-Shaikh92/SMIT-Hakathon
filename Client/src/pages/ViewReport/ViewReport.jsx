import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
// import Navbar from "../components/Navbar";
import ReportPreview from "../../components/ReportPreview/ReportPreview";
import SummarySection from "../../components/SummarySection/SummarySection";
import DoctorAdvice from "../../components/DoctorAdvice/DoctorAdvice";
import "./viewReport.css"

const ViewReport = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`/api/reports/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading report...</p>;
  if (!report) return <p>Report not found.</p>;

  // Example structure of `report` expected from backend:
  // {
  //   _id: "123",
  //   fileUrl: "https://...",
  //   summary: { english: "Your hemoglobin...", urdu: "Aap ka hemoglobin..." },
  //   questions: ["Should I repeat this test?", "Is this serious?"],
  //   tips: ["Eat iron-rich foods", "Sleep well"],
  // }

//   return (
//     <div>
//       <Navbar user={{ name: "Ali" }} onLogout={() => {}} />
//       <h2>View Report</h2>

//       <ReportPreview fileUrl={report.fileUrl} />
//       <SummarySection summary={report.summary} />
//       <DoctorAdvice questions={report.questions} tips={report.tips} />
//     </div>
//   );


return (
    <div className="report-view-container">
      <div className="report-view-content">
        <h2 className="report-view-title">View Report</h2>

        <div className="report-sections">
          <ReportPreview fileUrl={report.fileUrl} fileType={report.fileType} />
          <SummarySection summary={report.summary} />
          <DoctorAdvice questions={report.questions} tips={report.tips} />

        </div>
      </div>
    </div>
  );

};

export default ViewReport;



