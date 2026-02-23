import api from "../services/api";
import { useState } from "react";

export default function Login({ setUser, setView }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={submit}>
        <div style={{ marginBottom: "12px" }}>
          <h2>Welcome Back</h2>
          <p className="welcome-subtitle">Sign in to your account to continue managing your health</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="form-group">
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "16px" }}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="switch">
          Don't have an account?{" "}
          <span onClick={() => setView("register")}>Create one</span>
        </p>
      </form>
    </div>
  );
}
