import { useState } from "react";
import Assessment from "./Assessment";
import History from "./History";
import Reports from "./Reports";

export default function Dashboard({ user, setUser }) {
  const [tab, setTab] = useState("assessment");

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Health Dashboard</h1>
          <p className="welcome-text">Welcome back, {user.firstName}! Let's monitor your kidney health.</p>
        </div>
        <button
          onClick={logout}
          className="btn btn-secondary"
          style={{ height: "fit-content" }}
        >
          Sign Out
        </button>
      </div>

      <nav>
        <button
          onClick={() => setTab("assessment")}
          className={tab === "assessment" ? "active" : ""}
        >
          Assessment
        </button>
        <button
          onClick={() => setTab("history")}
          className={tab === "history" ? "active" : ""}
        >
          History
        </button>
        <button
          onClick={() => setTab("reports")}
          className={tab === "reports" ? "active" : ""}
        >
          Reports
        </button>
      </nav>

      {tab === "assessment" && <Assessment user={user} />}
      {tab === "history" && <History user={user} />}
      {tab === "reports" && <Reports user={user} />}
    </div>
  );
}
