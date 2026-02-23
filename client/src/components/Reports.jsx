import { useEffect, useState } from "react";
import api from "../services/api";
import jsPDF from "jspdf";

export default function Reports({ user }) {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    api.get(`/assessments/${user._id}`).then(res => setReports(res.data));
  }, [user]);

  const downloadPDF = (report) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("CKD Medical Report", 20, 20);

    doc.setFontSize(11);
    doc.text(`Date: ${new Date(report.createdAt).toLocaleDateString()}`, 20, 35);
    doc.text(`CKD Stage: ${report.stage}`, 20, 45);
    doc.text(`Risk Level: ${report.riskLevel.toUpperCase()}`, 20, 55);

    doc.text("Summary:", 20, 70);
    doc.text(report.summary, 20, 80, { maxWidth: 170 });

    doc.text("Key Parameters:", 20, 105);
    doc.text(`eGFR: ${report.gfr}`, 20, 115);
    doc.text(`Creatinine: ${report.creatinine}`, 20, 125);
    doc.text(`Blood Pressure: ${report.bloodPressure}`, 20, 135);
    doc.text(`BUN: ${report.bun}`, 20, 145);

    doc.text("Recommendations:", 20, 165);
    report.recommendations.forEach((rec, i) => {
      doc.text(`• ${rec}`, 25, 175 + i * 8);
    });

    doc.save(`CKD_Report_${new Date(report.createdAt).toLocaleDateString()}.pdf`);
  };

  if (reports.length === 0) {
    return (
      <div className="card">
        <h3>Your Medical Reports</h3>
        <div style={{
          padding: "32px 24px",
          background: "var(--off-white)",
          borderRadius: "12px",
          textAlign: "center",
          border: "1px dashed var(--light-gray)"
        }}>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)" }}>
            No reports yet. Complete an assessment to generate your first report.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Your Medical Reports</h3>
      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "24px" }}>
        View and download your detailed CKD assessment reports.
      </p>

      {/* REPORT LIST */}
      <div className="report-list">
        {reports.map(report => (
          <div
            key={report._id}
            className="report-item"
            onClick={() => setSelectedReport(report)}
            style={{ cursor: "pointer" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: "1" }}>
              <div style={{
                width: "48px",
                height: "48px",
                background: "var(--off-white)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px"
              }}>
                📋
              </div>
              <div>
                <p style={{ fontSize: "15px", fontWeight: "600", color: "var(--text-primary)", margin: "0 0 4px 0" }}>
                  {new Date(report.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </p>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "0" }}>
                  Stage {report.stage} • {report.gfr} mL/min eGFR
                </p>
              </div>
            </div>
            <span className={`risk ${report.riskLevel}`}>
              {report.riskLevel.toUpperCase()}
            </span>
          </div>
        ))}
      </div>

      {/* FULL REPORT VIEW */}
      {selectedReport && (
        <div className="full-report">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "24px" }}>
            <div>
              <h4 style={{ margin: "0 0 8px 0", fontSize: "20px", fontWeight: "700" }}>Assessment Report</h4>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: "0" }}>
                {new Date(selectedReport.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>
            </div>
            <button
              onClick={() => downloadPDF(selectedReport)}
              className="btn btn-primary"
              style={{ fontSize: "13px", padding: "10px 16px" }}
            >
              ⬇ Download PDF
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px", paddingTop: "20px", borderTop: "1px solid rgba(0, 113, 227, 0.2)" }}>
            <div style={{ padding: "16px", background: "rgba(0, 113, 227, 0.05)", borderRadius: "12px", border: "1px solid rgba(0, 113, 227, 0.1)" }}>
              <p style={{ fontSize: "12px", color: "var(--info)", margin: "0 0 6px 0", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: "600" }}>
                CKD Stage
              </p>
              <p style={{ fontSize: "24px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }}>
                {selectedReport.stage}
              </p>
            </div>
            <div style={{ padding: "16px", background: "rgba(0, 113, 227, 0.05)", borderRadius: "12px", border: "1px solid rgba(0, 113, 227, 0.1)" }}>
              <p style={{ fontSize: "12px", color: "var(--info)", margin: "0 0 6px 0", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: "600" }}>
                Risk Level
              </p>
              <span className={`risk ${selectedReport.riskLevel}`}>
                {selectedReport.riskLevel.toUpperCase()}
              </span>
            </div>
            <div style={{ padding: "16px", background: "rgba(0, 113, 227, 0.05)", borderRadius: "12px", border: "1px solid rgba(0, 113, 227, 0.1)" }}>
              <p style={{ fontSize: "12px", color: "var(--info)", margin: "0 0 6px 0", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: "600" }}>
                eGFR
              </p>
              <p style={{ fontSize: "24px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }}>
                {selectedReport.gfr}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid rgba(0, 113, 227, 0.2)" }}>
            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "var(--text-secondary)", margin: "0" }}>
              {selectedReport.summary}
            </p>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <h5 style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)", margin: "0 0 12px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Key Parameters
            </h5>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0" }}>eGFR</p>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", margin: "0" }}>{selectedReport.gfr} mL/min</p>
              </div>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0" }}>Creatinine</p>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", margin: "0" }}>{selectedReport.creatinine} mg/dL</p>
              </div>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0" }}>Blood Pressure</p>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", margin: "0" }}>{selectedReport.bloodPressure}</p>
              </div>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0" }}>BUN</p>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", margin: "0" }}>{selectedReport.bun} mg/dL</p>
              </div>
            </div>
          </div>

          <div>
            <h5 style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)", margin: "0 0 12px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Health Recommendations
            </h5>
            <ul style={{ margin: "0", paddingLeft: "20px", color: "var(--text-secondary)" }}>
              {selectedReport.recommendations.map((r, i) => (
                <li key={i} style={{ fontSize: "14px", marginBottom: "8px", lineHeight: "1.6" }}>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
