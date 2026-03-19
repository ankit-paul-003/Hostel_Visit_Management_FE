import { useNavigate } from "react-router-dom";
import Footer from "../componants/Footer";
import Header from "../componants/Header";
import "../styling/Login.css";
import { useState } from "react";
import { API_PATHS } from "../utils/apiPaths.js";
import axios from "axios";
import toast from "react-hot-toast";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [ formData, setFormData ] = useState({
    email:"",
    password:""
  });

  const handleChange = (e)=>{
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async(e)=>{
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

const data = res.data;
localStorage.setItem("token", data.token);
localStorage.setItem("role", data.role);
localStorage.setItem("user", JSON.stringify(data.name));


if(data.role === "teacher"){
  toast.error("Admin only..");
  return toast.error("This is an admin page.")
}

toast.success("Login Successful");
navigate("/admin-dashboard");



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
}


  return (
    <div className="page-wrapper">

    <Header />

    <main className="page-content">
    <div className="login-container">
      <h1>Admin Login</h1>

      <form onSubmit={handleSubmit}>

      <label>Email</label>
      <input 
        type="email" 
        placeholder="admin@gmail.com"
        ype="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />

      <label>Password</label>
      <input 
        type="password" 
        placeholder="Enter password"
        name="password"
        value={formData.password}
        onChange={handleChange}  
      />

      <p className="forgot">Forgot Password</p>
      <button className="login-btn" type="submit">Login</button>
      </form>
    </div>
    </main>

    <Footer />
    </div>
  );
};

export default AdminLogin;
