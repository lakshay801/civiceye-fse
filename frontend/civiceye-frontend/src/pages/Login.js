import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

export default function Login({ onLoginSuccess, setIsLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      onLoginSuccess(res.data.user);
      alert(
        res.data.user?.role === "ADMIN"
          ? "Admin login successful"
          : "Login successful"
      );
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth-card">
      <h2>Welcome Back</h2>
      <p className="muted">Log in to manage civic issues and updates.</p>

      <div className="form-grid">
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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="switch-text">
        Don&apos;t have an account?{" "}
        <button className="link-btn" onClick={() => setIsLogin(false)}>
          Create one
        </button>
      </p>
    </div>
  );
}
