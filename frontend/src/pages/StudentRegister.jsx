


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./StudentRegister.css";

function StudentRegister() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:9000/lms/studentregistration",
                {
                    name,
                    email,
                    password: String(password)
                },
                {
                    withCredentials: true
                }
            );

            console.log("Backend Response:", response.data);

            alert("Student Registration Successful!");

            setName("");
            setEmail("");
            setPassword("");

            navigate("/student-login");

        } catch (error) {

            console.log("Registration Error:", error);

            alert(
                error.response?.data?.message ||
                "Registration Failed!"
            );
        }
    }

    return (
        <div className="student-register-page">

            <div className="student-register-container">

                <div className="student-register-header">

                    <h1>Create Account</h1>

                    <p>
                        Register as a student to start learning.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="student-register-form"
                >

                    <div className="student-register-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                    </div>

                    <div className="student-register-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="student-register-group">

                        <label>Password</label>

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Create your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength="6"
                        />

                    </div>

                    <div className="student-show-password">

                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(e) =>
                                setShowPassword(e.target.checked)
                            }
                        />

                        <span>Show Password</span>

                    </div>

                    <button
                        type="submit"
                        className="student-register-btn"
                    >
                        Create Account
                    </button>

                </form>

                <div className="student-register-footer">

                    <span>Already have an account?</span>

                    <button
                        type="button"
                        onClick={() => navigate("/student-login")}
                    >
                        Login Now
                    </button>

                </div>

                <div className="student-register-bottom">
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        ← Back
                    </button>
                </div>

                <div className="student-register-copyright">
                    LearnHub Learning Management System
                </div>

            </div>

        </div>
    );
}

export default StudentRegister;
