import React from "react";
import "./reportPreview.css"

const ReportPreview = ({ fileUrl }) => {
  if (!fileUrl) return <p>No report found.</p>;

  const isPdf = fileUrl.endsWith(".pdf");

 return (
    <div className="report-preview-container">
      <h3 className="preview-title">Report Preview</h3>
      <div className="preview-content">
        {isPdf ? (
          <iframe
            src={fileUrl}
            className="pdf-preview"
            title="Report PDF"
          ></iframe>
        ) : (
          <img src={fileUrl} alt="Report" className="image-preview" />
        )}
      </div>
    </div>
  );

};

export default ReportPreview;
