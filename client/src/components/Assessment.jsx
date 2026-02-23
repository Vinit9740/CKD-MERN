import api from "../services/api";
import { useState } from "react";

export default function Assessment({ user }) {
  const [report, setReport] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const res = await api.post("/assessments", {
      patientId: user._id,
      bloodPressure: e.target.bp.value,
      bloodGlucose: e.target.bg.value,
      creatinine: e.target.cr.value,
      bun: e.target.bun.value,
      gfr: e.target.gfr.value,
      proteinuria: e.target.protein.value,
      diabetes: e.target.diabetes.checked,
      hypertension: e.target.htn.checked,
    });

    setReport(res.data);
    e.target.reset();
  };

  return (
    <div className="card">
      <h3>CKD Risk Assessment</h3>
      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "24px" }}>
        Enter your vitals and lab results to get a personalized CKD risk assessment.
      </p>

      <form onSubmit={submit} className="form-grid">

        <div className="section">
          <h4>📊 Vital Signs</h4>
          <div className="form-group">
            <label>Blood Pressure (mmHg)</label>
            <input name="bp" placeholder="e.g., 120/80" required />
          </div>
          <div className="form-group">
            <label>Blood Glucose (mg/dL)</label>
            <input name="bg" placeholder="e.g., 120" required />
          </div>
        </div>

        <div className="section">
          <h4>🧪 Lab Results</h4>
          <div className="form-group">
            <label>Creatinine (mg/dL)</label>
            <input name="cr" placeholder="e.g., 0.9" required />
          </div>
          <div className="form-group">
            <label>BUN (mg/dL)</label>
            <input name="bun" placeholder="e.g., 20" required />
          </div>
          <div className="form-group">
            <label>eGFR (mL/min)</label>
            <input name="gfr" placeholder="e.g., 95" required />
            <small style={{ fontSize: "12px", color: "var(--info)", marginTop: "4px", display: "block" }}>
              Normal eGFR is above 90 mL/min
            </small>
          </div>

          <div className="form-group">
            <label>Proteinuria Level</label>
            <select name="protein" required>
              <option value="none">None</option>
              <option value="mild">Mild</option>
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
            </select>
          </div>
        </div>

        <div className="section">
          <h4>⚕️ Medical History</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontWeight: "500" }}>
              <input type="checkbox" name="diabetes" style={{ width: "16px", height: "16px", cursor: "pointer" }} />
              Diabetes
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontWeight: "500" }}>
              <input type="checkbox" name="htn" style={{ width: "16px", height: "16px", cursor: "pointer" }} />
              Hypertension
            </label>
          </div>
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "8px" }}
          >
            Generate Assessment Report
          </button>
        </div>
      </form>

      {report && (
        <div className="full-report">
          <h4 style={{ fontSize: "18px", fontWeight: "700", marginTop: "0" }}>Your Assessment Report</h4>

          <div style={{ marginTop: "20px" }}>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
              <strong>CKD Stage:</strong>
            </p>
            <div style={{
              fontSize: "24px",
              fontWeight: "700",
              color: "var(--primary)",
              marginTop: "4px"
            }}>
              {report.stage}
            </div>
          </div>

          <div style={{ marginTop: "16px" }}>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "8px" }}>
              <strong>Risk Assessment:</strong>
            </p>
            <span className={`risk ${report.riskLevel}`}>
              {report.riskLevel.toUpperCase()}
            </span>
          </div>

          <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid rgba(0, 113, 227, 0.2)" }}>
            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "var(--text-secondary)" }}>
              {report.summary}
            </p>
          </div>

          <div style={{ marginTop: "20px" }}>
            <p style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)", marginBottom: "12px" }}>
              Recommendations:
            </p>
            <ul style={{ margin: "0", paddingLeft: "20px", color: "var(--text-secondary)" }}>
              {report.recommendations.map((r, i) => (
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
