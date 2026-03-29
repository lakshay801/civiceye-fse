import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

export default function Signup({ setIsLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${API_BASE_URL}/api/auth/signup`, {
        name,
        email,
        password
      });

      alert("Signup successful! Please login.");
      setIsLogin(true);
    } catch (err) {
      const message = err.response?.data?.message || "Signup failed";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth-card">
      <h2>Create Account</h2>
      <p className="muted">Join CivicEye to report and track issues in your area.</p>

      <div className="form-grid">
        <label className="field">
          <span>Full Name</span>
          <input
            placeholder="Lakshay Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleSignup} disabled={loading}>
        {loading ? "Creating account..." : "Signup"}
      </button>

      <p className="switch-text">
        Already have an account?{" "}
        <button className="link-btn" onClick={() => setIsLogin(true)}>
          Login
        </button>
      </p>
    </div>
  );
}