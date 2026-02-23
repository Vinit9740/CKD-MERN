import { useEffect, useState } from "react";
import api from "../services/api";

export default function History({ user }) {
  const [lastTest, setLastTest] = useState(null);

  useEffect(() => {
    api.get(`/assessments/${user._id}`).then(res => {
      if (res.data.length > 0) {
        setLastTest(res.data[0]); // latest first (already sorted)
      }
    });
  }, [user]);

  return (
    <div className="card">
      <h3>Assessment History</h3>
      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "24px" }}>
        View your most recent assessment results and trends.
      </p>

      {!lastTest ? (
        <div style={{
          padding: "32px 24px",
          background: "var(--off-white)",
          borderRadius: "12px",
          textAlign: "center",
          border: "1px dashed var(--light-gray)"
        }}>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)" }}>
            No assessments yet. Start with an{" "}
            <strong style={{ color: "var(--primary)" }}>assessment</strong> to track your kidney health.
          </p>
        </div>
      ) : (
        <div className="history-summary" style={{ marginTop: "0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid var(--light-gray)" }}>
            <div>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "0 0 4px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Latest Test
              </p>
              <p style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }}>
                {new Date(lastTest.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "0 0 8px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Risk Level
              </p>
              <span className={`risk ${lastTest.riskLevel}`}>
                {lastTest.riskLevel.toUpperCase()}
              </span>
            </div>
          </div>

          <div style={{ marginTop: "16px", paddingTop: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  CKD Stage
                </p>
                <p style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }}>
                  {lastTest.stage}
                </p>
              </div>
              <div style={{ padding: "12px", background: "var(--off-white)", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "var(--dark-gray)", margin: "0 0 4px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  eGFR
                </p>
                <p style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }}>
                  {lastTest.gfr} mL/min
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
