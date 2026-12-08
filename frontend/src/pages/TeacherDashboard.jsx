
import React, { useState } from "react";
import axios from "axios";
import "./TeacherDashboard.css";

function TeacherDashboard() {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await axios.post(
                "http://localhost:9000/api/teacher/create-course",
                formData,
                {
                    withCredentials: true
                }
            );

            setMessage(response.data.message);

            setFormData({
                title: "",
                description: "",
                category: ""
            });

        } catch (error) {
    console.log("ERROR:", error);
    console.log("ERROR RESPONSE:", error.response?.data);
    console.log("ERROR STATUS:", error.response?.status);

    setMessage(
        error.response?.data?.message || "Course creation failed"
    );
}finally {
            setLoading(false);
        }
    };

    return (
        <div className="teacher-dashboard">

            <nav className="teacher-navbar">
                <h2>LearnHub</h2>
                <h3>Teacher Dashboard</h3>
            </nav>

            <div className="teacher-container">

                <h1>Create Course</h1>
                <p>Add your course details</p>

                {message && (
                    <p className="teacher-message">
                        {message}
                    </p>
                )}

                <form
                    className="course-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">
                        <label>Course Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter course title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="Enter category"
                            required
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter course description"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Course"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default TeacherDashboard;
