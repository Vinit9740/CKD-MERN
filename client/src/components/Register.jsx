import api from "../services/api";
import { useState } from "react";

export default function Register({ setView }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", {
        firstName: e.target.firstName.value,
        lastName: e.target.lastName.value,
        email: e.target.email.value,
        password: e.target.password.value,
        age: e.target.age.value,
        gender: e.target.gender.value,
      });

      setSuccess(true);
      setTimeout(() => setView("login"), 2000);
    } catch {
      setError("Email already registered");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={submit}>
        <div style={{ marginBottom: "12px" }}>
          <h2>Create Account</h2>
          <p className="welcome-subtitle">Start monitoring your kidney health today</p>
        </div>

        {error && <div className="error">{error}</div>}
        {success && (
          <div style={{
            padding: "12px 14px",
            background: "rgba(52, 199, 89, 0.1)",
            border: "1.5px solid rgba(52, 199, 89, 0.3)",
            borderRadius: "10px",
            color: "#34c759",
            fontSize: "13px",
            fontWeight: "600",
            marginBottom: "16px"
          }}>
            ✓ Registration successful! Redirecting to login…
          </div>
        )}

        <div className="form-group">
          <label>First Name</label>
          <input name="firstName" placeholder="First name" required />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input name="lastName" placeholder="Last name" required />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="name@example.com" required />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password" placeholder="Create a strong password" required />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div className="form-group">
            <label>Age</label>
            <input name="age" type="number" placeholder="Enter your age" required />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" required>
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "20px" }}
        >
          Create Account
        </button>

        <p className="switch">
          Already have an account?{" "}
          <span onClick={() => setView("login")}>Sign in</span>
        </p>
      </form>
    </div>
  );
}
