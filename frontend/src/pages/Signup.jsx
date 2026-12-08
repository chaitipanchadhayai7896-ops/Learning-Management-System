import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  function abc(event) {
    setInputText({
      ...inputText,
      [event.target.name]: event.target.value
    });
  }

  // Image select
  function handleImage(event) {
    const file = event.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", inputText.name);
      formData.append("email", inputText.email);
      formData.append("password", inputText.password);
      formData.append("image", image);

      const y = await axios.post(
        "http://localhost:8000/lms/registration",
        formData
      );

      setMessage(y.data.message);
        setTimeout(() => {
        navigate("/login");
        }, 1500);

      console.log(y.data);

      setInputText({
        name: "",
        email: "",
        password: ""
      });
      setImage(null);
      setPreview("");

    } catch (error) {

      console.log(error);

      setMessage(
        error.response?.data?.message || "Signup failed"
      );

    }
  }

  return (
    <div className="auth-page">

      <h1>Create Account</h1>

      <p>Join LearnHub and start learning.</p>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter your name"
          required
          name="name"
          value={inputText.name}
          onChange={abc}
        />

        <input
          type="email"
          placeholder="Enter your email"
          required
          name="email"
          value={inputText.email}
          onChange={abc}
        />

        <input
          type="password"
          placeholder="Create password"
          required
          name="password"
          value={inputText.password}
          onChange={abc}
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          required
          onChange={handleImage}
        />

        {/* Image Preview */}
        {preview && (
          <div>
            <img
              src={preview}
              alt="Profile Preview"
              width="120"
              height="120"
              style={{
                objectFit: "cover",
                borderRadius: "50%",
                marginTop: "10px"
              }}
            />
          </div>
        )}

        <button type="submit">Sign Up</button>

      </form>

      <h3>{message}</h3>

      <div className="signup-link">
        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>

    </div>
  );
}

export default Signup;
