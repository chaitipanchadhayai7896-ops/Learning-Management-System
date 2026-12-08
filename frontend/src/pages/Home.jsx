


import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

    return (

        <div className="website">

            {/* Navbar */}

            <nav className="navbar">

                <div className="nav-logo">
                    LearnHub<span>.</span>
                </div>

                <ul className="nav-menu">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#footer">About</a></li>
                    <li><a href="#footer">All Courses</a></li>
                    <li><a href="#footer">Contact</a></li>
                </ul>

                {/* Login Button */}

                <div className="nav-buttons">

                    <Link
                        to="/login"
                        className="login-btn"
                    >
                        Login →
                    </Link>

                </div>

            </nav>


            {/* Banner */}

            <section className="banner" id="home">

                <div className="banner-content">

                    <span className="banner-tag">
                        ✨ Welcome to LearnHub
                    </span>

                    <h1>
                        Learn New Skills
                        <span>Build Your Future</span>
                    </h1>

                    <p>
                        Welcome to LearnHub! Learn programming, web
                        development and creative skills with our online
                        courses. Start learning today and achieve your goals.
                    </p>

                    <Link to="/login" className="btn">
                        Start Learning <span>→</span>
                    </Link>

                    <div className="banner-stats">

                        <div>
                            <h3>Learn</h3>
                            <p>New Skills</p>
                        </div>

                        <div>
                            <h3>Grow</h3>
                            <p>Your Knowledge</p>
                        </div>

                        <div>
                            <h3>Build</h3>
                            <p>Your Future</p>
                        </div>

                    </div>

                </div>


                <div className="banner-image">

                    <div className="image-decoration"></div>

                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                        alt="Students learning together"
                    />

                    <div className="floating-card">

                        <span>🎓</span>

                        <div>
                            <strong>Keep Learning</strong>
                            <small>Build your future</small>
                        </div>

                    </div>

                </div>

            </section>


            {/* Footer */}

            <footer className="footer" id="footer">

                <div className="footer-content">

                    <div className="footer-brand">

                        <h2>LearnHub<span>.</span></h2>

                        <p>
                            Learn today, lead tomorrow.
                        </p>

                    </div>

                    <div className="footer-contact">

                        <h3>Contact Us</h3>

                        <p>learnhub@example.com</p>

                    </div>

                </div>

                <div className="footer-bottom">

                    <p>© 2026 LearnHub. All rights reserved.</p>

                    <p>Made for better learning ❤️</p>

                </div>

            </footer>

        </div>

    );

}

export default Home;
