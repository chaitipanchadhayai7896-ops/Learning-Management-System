import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./StudentLogin.css";

function StudentLogin() {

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
          role: "student"
        },
        {
          withCredentials: true
        }
      );

      if (response.status === 200) {
        alert("Student Login Successful!");
        navigate("/");
      }

    } catch (error) {
      console.log("Student Login Error:", error.response?.data);

      alert(
        error.response?.data?.message || "Student Login Failed!"
      );
    }
  }

  return (
    <div className="student-login-page">

      <div className="student-login-container">

        <div className="student-login-header">

          <h1>Student Login</h1>

          <p>Welcome back! Please login to your account.</p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="student-login-form"
        >

          <div className="student-input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="student-input-group">

            <label>Password</label>

            <div className="student-password-box">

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

          <div className="student-login-options">

            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">
              Forgot Password?
            </a>

          </div>

          <button
            type="submit"
            className="student-login-btn"
          >
            Login
          </button>

        </form>

        <div className="student-signup-section">

          <span>Don't have a student account?</span>

          <button
            type="button"
            onClick={() => navigate("/student-register")}
          >
            Sign Up
          </button>

        </div>

        <div className="student-back-section">

          <button
            type="button"
            onClick={() => navigate("/login")}
          >
            ← Back
          </button>

        </div>

        <div className="student-login-footer">
          LearnHub Learning Management System
        </div>

      </div>

    </div>
  );
}

export default StudentLogin;
