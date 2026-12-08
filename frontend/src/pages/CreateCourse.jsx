
import { useState } from "react";
import axios from "axios";

function CreateCourse() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:9000/api/teacher/create-course",
                {
                    title,
                    description,
                    category
                },
                {
                    withCredentials: true
                }
            );

            alert(response.data.message);

            setTitle("");
            setDescription("");
            setCategory("");

        } catch (error) {
            alert(error.response?.data?.message || "Course creation failed");
        }
    };

    return (
        <div>
            <h2>Create Course</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Course Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <textarea
                    placeholder="Course Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Create Course
                </button>

            </form>
        </div>
    );
}

export default CreateCourse;
