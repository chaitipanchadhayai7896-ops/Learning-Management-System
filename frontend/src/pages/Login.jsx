// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Login.css";
// import axios from "axios";

// function Login() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const navigate = useNavigate();
//     async function handleSubmit(e) {
//         e.preventDefault();
//         try {
//             // Step 1: Login API
//             const response = await axios.post(
//                 "http://localhost:9000/lms/login",
//                 {
//                     email,
//                     password
//                 },
//                 {
//                     withCredentials: true
//                 }
//             );
//             // Step 2: Get User Profile
//             const profile = await axios.get(
//                 "http://localhost:9000/lms/profile",
//                 {
//                     withCredentials: true
//                 }
//             );
//             // Step 3: Save Profile
//             localStorage.setItem(
//                 "user",
//                 JSON.stringify(profile.data.user)
//             );
//             console.log(response.data);
//             alert("Login Successful!");
//             setEmail("");
//             setPassword("");
//             // Step 4: Go to Home Page
//             navigate("/");
//         } catch (error) {
//             console.log(error.response?.data || error.message);
//             alert(
//                 error.response?.data?.message ||
//                 "Login Failed!"
//             );
//         }
//     }
//     return (
//         <div className="login-page">
//             <div className="login-container">
//                 <div className="login-left">
//                     <h2 className="logo">
//                         🎓 Learn<span>Hub.</span>
//                     </h2>
//                     <h1>Welcome Back!</h1>
//                     <p className="subtitle">
//                         Login to continue your learning journey
//                     </p>
//                     <form onSubmit={handleSubmit}>
//                         <div className="input-group">
//                             <label>Email Address</label>
//                             <input
//                                 type="email"
//                                 placeholder="Enter your email address"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 required
//                             />
//                         </div>
//                         <div className="input-group">
//                             <label>Password</label>
//                             <div className="password-box">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     placeholder="Enter your password"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     required
//                                 />
//                                 <span
//                                     onClick={() => setShowPassword(!showPassword)}
//                                 >
//                                     {showPassword ? "🙈" : "👁"}
//                                 </span>
//                             </div>
//                         </div>
//                         <div className="login-options">
//                             <label>
//                                 <input type="checkbox" />
//                                 Remember me
//                             </label>
//                             <Link to="/forgot-password">
//                                 Forgot password?
//                             </Link>
//                         </div>
//                         <button type="submit" className="login-btn">
//                             Login →
//                         </button>
//                     </form>
//                     <div className="divider">
//                         <span></span>
//                         or continue with
//                         <span></span>
//                     </div>
//                     <div className="social-login">
//                         <button type="button">Google</button>
//                         <button type="button">Facebook</button>
//                         <button type="button">GitHub</button>
//                     </div>
//                     <p className="signup-link">
//                         Don't have an account?
//                         <Link to="/signup"> Sign Up</Link>
//                     </p>
//                 </div>
//                 <div className="login-right">
//                     <img
//                         src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
//                         alt="Students learning together"
//                     />
//                     <div className="image-overlay">
//                         <h2>
//                             Learn Today,<br />
//                             Lead Tomorrow!
//                         </h2>
//                         <p>
//                             Grow your skills, achieve your goals
//                             with LearnHub.
//                         </p>
//                         <div className="features">
//                             <div>📚 <span>Expert Courses</span></div>
//                             <div>🏆 <span>Certificate</span></div>
//                             <div>👥 <span>Community</span></div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
// export default Login;







import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const roles = [
    {
      name: "Student",
      icon: "🎓",
      description: "Access courses, lessons and study materials.",
      path: "/student-login",
      color: "student",
      number: "01",
    },
    {
      name: "Teacher",
      icon: "👨‍🏫",
      description: "Manage courses, students and assignments.",
      path: "/teacher-login",
      color: "teacher",
      number: "02",
    },
    {
      name: "Admin",
      icon: "🛡️",
      description: "Manage users and control the LMS platform.",
      path: "/admin-login",
      color: "admin",
      number: "03",
    },
  ];

  return (
    <div className="login-role-page">

      <div className="login-role-heading">
        <span>WELCOME TO LEARNHUB</span>
        <h1>Choose Your Role</h1>
        <p>Select your account type to continue</p>
      </div>

      <div className="login-role-container">

        {roles.map((role) => (
          <div
            className={`login-role-card ${role.color}`}
            key={role.name}
          >

            <div className="role-number">
              {role.number}
            </div>

            <div className="login-role-icon">
              {role.icon}
            </div>

            <h2>{role.name}</h2>

            <p>{role.description}</p>

            <button onClick={() => navigate(role.path)}>
              Continue as {role.name}
              <span> →</span>
            </button>

            <div className="role-bottom-text">
              LEARNHUB ACCOUNT
            </div>

          </div>
        ))}

      </div>

      <div className="login-footer-text">
        Learn today, lead tomorrow.
      </div>

    </div>
  );
}

export default Login;
