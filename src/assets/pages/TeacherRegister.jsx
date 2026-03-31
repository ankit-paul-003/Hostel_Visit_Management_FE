import { useState } from "react";
import axios from "axios";
import Footer from "../componants/Footer";
import Header from "../componants/Header";
import "../styling/Login.css";
import { useNavigate } from "react-router-dom";
import { API_PATHS } from "../utils/apiPaths.js";
import toast from "react-hot-toast";



const TeacherRegister = () => {

    const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "teacher",
    status: "approved"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(API_PATHS.AUTH.REGISTER, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = res.data;
      toast.success(data.message || "Registration successful! Waiting for admin approval.");
      navigate("/teacher-login");
    } catch (error) {
      console.error("Registration error:", error);
      const message =
        error.response?.data?.message ||
        (error.response?.data?.errors ? error.response.data.errors.join(" ") : null) ||
        "An error occurred. Please try again.";
      toast.error(message);
    }
  };

  return (
    <div className="page-wrapper">

      <Header />

      <main className="page-content">
        <div className="login-container">
          <h1>Teacher Registration</h1>

          <form onSubmit={handleSubmit}>

            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button className="login-btn" type="submit">
              Register
            </button>

            <p className="switch-auth">
                Already registered?{" "}
                <span onClick={() => navigate("/teacher-login")}>
                    Log in</span>
            </p>
          </form>
        </div>
      </main>

      <Footer />

    </div>
  );
};

export default TeacherRegister;