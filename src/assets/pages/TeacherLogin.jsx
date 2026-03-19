import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../componants/Footer";
import Header from "../componants/Header";
import "../styling/Login.css";
import { API_PATHS } from "../utils/apiPaths.js";
import axios from "axios";
import toast from "react-hot-toast";


const TeacherLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(API_PATHS.AUTH.LOGIN, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(res.data);

      const data = res.data;
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("user", JSON.stringify(data.name));

      if (data.role === "teacher") {
        if (data.status === "approved") {
          toast.success("Login Successful");
          navigate("/teacher-dashboard");
        } else if (data.status === "pending") {
          navigate("/waiting-approval");
        }
      } else if (data.role === "admin") {
        toast.success("Login Successful");
        navigate("/admin-dashboard");
      }
    } catch (error) {
      const status = error.response?.status;
      const message = error.response?.data?.message || error.response?.data?.errors?.join?.(" ") || "Something went wrong.";
      // 403 = pending (not verified) or rejected (suspended): show message and redirect pending to waiting page
      if (status === 403 && message.toLowerCase().includes("not verified")) {
        navigate("/waiting-approval");
        toast("Your profile is not verified yet.");
        return;
      }
      toast.error(message);
    }
  };



  return (
    <div className="page-wrapper">

      <Header />

      <main className="page-content">
        <div className="login-container">
          <form onSubmit={handleSubmit}>
            <h1>Teacher Login</h1>

            <label>Email</label>


            <input
              type="email"
              name="email"
              required
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />

            <p className="forgot">Forgot Password</p>

            <button className="login-btn" type="submit">Login</button>

            <p className="switch-auth">
              New here?{" "}
              <span onClick={() => navigate("/teacher-registration")}>
                Register</span>
            </p>
          </form>
        </div>
      </main>


      <Footer />

    </div>
  );
};

export default TeacherLogin;
