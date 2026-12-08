import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./TeacherRegister.css";

function TeacherRegister() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:9000/lms/teacherregistration",
                {
                    name,
                    email,
                    password: String(password)
                },
                {
                    withCredentials: true
                }
            );

            console.log("Teacher Backend Response:", response.data);

            alert("Teacher Registration Successful! Please wait for admin approval.");

            setName("");
            setEmail("");
            setPassword("");

            navigate("/teacher-login");

        } catch (error) {

            console.log("Teacher Registration Error:", error);

            console.log("Backend Error:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Teacher Registration Failed!"
            );
        }
    }

    return (
        <div className="teacher-register-page">

            <div className="teacher-register-container">

                {/* Header */}

                <div className="teacher-register-header">

                    <h1>Teacher Registration</h1>

                    <p>
                        Create your teacher account and start teaching.
                    </p>

                </div>

                {/* Registration Form */}

                <form
                    onSubmit={handleSubmit}
                    className="teacher-register-form"
                >

                    <div className="teacher-register-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                    </div>

                    <div className="teacher-register-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="teacher-register-group">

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

                    <div className="teacher-show-password">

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
                        className="teacher-register-btn"
                    >
                        Create Account
                    </button>

                </form>

                {/* Login Link */}

                <div className="teacher-register-footer">

                    <span>Already have an account?</span>

                    <button
                        type="button"
                        onClick={() => navigate("/teacher-login")}
                    >
                        Login Now
                    </button>

                </div>

                {/* Back Button */}

                <div className="teacher-register-bottom">

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        ← Back
                    </button>

                </div>

                {/* Footer */}

                <div className="teacher-register-copyright">
                    LearnHub Learning Management System
                </div>

            </div>

        </div>
    );
}

export default TeacherRegister;
