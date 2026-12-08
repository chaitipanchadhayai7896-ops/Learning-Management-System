


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./TeacherLogin.css";

function TeacherLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:9000/lms/login",
                {
                    email,
                    password,
                    role: "teacher"
                },
                {
                    withCredentials: true
                }
            );

            if (response.status === 200) {
                alert("Teacher Login Successful!");
                navigate("/teacher/dashboard");
            }

        } catch (error) {
            console.log("Teacher Login Error:", error.response?.data);

            alert(
                error.response?.data?.message || "Teacher Login Failed!"
            );
        }
    }

    return (
        <div className="teacher-login-page">

            <div className="teacher-login-container">

                <div className="teacher-login-header">

                    <h1>Teacher Login</h1>

                    <p>
                        Welcome back! Please login to your account.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="teacher-login-form"
                >

                    <div className="teacher-input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="teacher-input-group">

                        <label>Password</label>

                        <div className="teacher-password-box">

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

                    <div className="teacher-login-options">

                        <label>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Remember me
                        </label>

                        <button
                            type="button"
                            className="teacher-forgot-btn"
                            onClick={() => navigate("/forgot-password")}
                        >
                            Forgot Password?
                        </button>

                    </div>

                    <button
                        type="submit"
                        className="teacher-login-btn"
                    >
                        Login
                    </button>

                </form>

                <div className="teacher-signup-section">

                    <span>Don't have a teacher account?</span>

                    <button
                        type="button"
                        onClick={() => navigate("/teacher-register")}
                    >
                        Sign Up
                    </button>

                </div>

                <div className="teacher-back-section">

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        ← Back
                    </button>

                </div>

                <div className="teacher-login-footer">
                    LearnHub Learning Management System
                </div>

            </div>

        </div>
    );
}

export default TeacherLogin;
