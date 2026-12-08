


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminLogin.css";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(
  "http://localhost:9000/lms/login",
  {
    email,
    password,
    role: "admin"
  },
  {
    withCredentials: true
  }
);

      if (response.status === 200) {
        alert("Admin Login Successful!");
        navigate("/admin/dashboard");
      }

    } catch (error) {
      console.log("Admin Login Error:", error.response?.data);

      alert(
        error.response?.data?.message || "Admin Login Failed!"
      );
    }
  }

  return (
    <div className="admin-login-page">

      <div className="admin-login-container">

        <div className="admin-login-header">

          <div className="admin-login-icon">
            🛡️
          </div>

          <h1>Admin Login</h1>

          <p>
            Welcome back! Login to your administrator account.
          </p>

          <span className="admin-security-badge">
            🔒 Secure Admin Access
          </span>

        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">

          <div className="admin-input-group">
            <label>Admin Email Address</label>

            <input
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-input-group">
            <label>Password</label>

            <div className="admin-password-box">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          <div className="admin-login-options">

            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">
              Forgot Password?
            </a>

          </div>

          <button type="submit" className="admin-login-btn">
            Login as Admin →
          </button>

        </form>

        <div className="admin-back-section">
          <button
            type="button"
            onClick={() => navigate("/login")}
          >
            ← Back
          </button>
        </div>

        <div className="admin-login-footer">
          <p>LearnHub Administration Panel</p>
          <span>Authorized administrators only</span>
        </div>

      </div>

    </div>
  );
}

export default AdminLogin;
