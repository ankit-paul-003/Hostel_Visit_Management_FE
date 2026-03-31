import { Routes, Route, Navigate } from "react-router-dom";
import RoleSelect from "../src/assets/pages/RoleSelect";
import AdminLogin from "../src/assets/pages/AdminLogin";
import TeacherLogin from "../src/assets/pages/TeacherLogin";
import StudentComingSoon from "../src/assets/pages/StudentComingSoon";
import TeacherDashboard from "./assets/pages/Dashboard/Pages/TeacherDashboard";
import AdminDashboard from "./assets/pages/Dashboard/Pages/AdminDashboard";
import TeacherRegister from "./assets/pages/TeacherRegister";
import WaitingApproval from "./assets/pages/Dashboard/Pages/WaitingApproval";
import "./App.css"
import TeacherAddDelete from "./assets/pages/Dashboard/Pages/TeacherAddDelete";
import AdminAddDelete from "./assets/pages/Dashboard/Pages/AdminAddDelete";
import FillHostelVisit from "./assets/pages/Dashboard/Pages/FillHostelVisit";
import SubmissionTeacher from "./assets/pages/Dashboard/Pages/SubmissiomTeacher";
import ReportTeacher from "./assets/pages/Dashboard/Pages/ReportTeacher";
import ForwardComplaints from "./assets/pages/Dashboard/Pages/ForwardComplaints";
import ForwardContactsAdmin from "./assets/pages/Dashboard/Pages/ForwardContactsAdmin";
import { useContext, useEffect } from "react";
import UserProvider, { UserContext } from './assets/context/UserContext';
import axiosInstance from "./assets/utils/axiosInstance";
import { API_PATHS } from "./assets/utils/apiPaths";
import TeacherEdit from "./assets/pages/Dashboard/Pages/TeacherEdit";




const App = () => {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
};


const AppContent = () => {
  const { updateUser } = useContext(UserContext);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER);
          updateUser(response.data);
        } catch (error) {
          console.error("Failed to fetch user data on app load:", error);
          localStorage.removeItem("token");
        }
      }
    };
    fetchUserData();
  }, []);

  
  return (
    <div>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/student" element={<StudentComingSoon />} />
          <Route path="/role-select" element={<RoleSelect />} />
          <Route path="/waiting-approval" element={<RequireRole role="admin"><WaitingApproval /></RequireRole>} />


          //Admin
          <Route path="/admin-login" element={<AdminLogin />} />

          <Route path="admin-create" element={<RequireRole role="admin"><AdminAddDelete /></RequireRole>} />



          <Route path="/admin-dashboard">
            <Route index element={<RequireRole role="admin"><AdminDashboard /></RequireRole>}/>
            <Route path="TeacherAddDelete">
                  <Route index element={<RequireRole role="admin"><TeacherAddDelete /></RequireRole>}/>
              <Route path="teacher-edit/:id" element={<RequireRole role="admin"><TeacherEdit /></RequireRole>} />
            </Route>

            <Route path="Admin-AddDelete" element={<RequireRole role="admin"><AdminAddDelete /></RequireRole>} />
            <Route path="forward-complaints/*" element={<RequireRole role="admin"><ForwardComplaints /></RequireRole>} />
            <Route path="forward-contacts" element={<RequireRole role="admin"><ForwardContactsAdmin /></RequireRole>} />
          </Route>





          

          //Teacher
          <Route path="/teacher-login" element={<TeacherLogin />} />
          <Route path="/teacher-registration" element={<TeacherRegister />} />

          <Route path="/teacher-dashboard">
            <Route index element={<RequireRole role="teacher"><TeacherDashboard /></RequireRole>} />
            <Route path="fill-report" element={<RequireRole role="teacher"><FillHostelVisit /></RequireRole>} />
            <Route path="submission-report" element={<RequireRole role="teacher"><SubmissionTeacher /></RequireRole>} />
            <Route path="view-report" element={<RequireRole role="teacher"><ReportTeacher /></RequireRole>} />
          </Route>
        </Routes>
    </div>
  );
}

export default App;

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if(!isAuthenticated){
    return <Navigate to="/role-select" />;
  }
  if(role === "teacher"){
    return <Navigate to="/teacher-dashboard" />;
  }

  if(role === "admin"){
    return <Navigate to="/admin-dashboard" />;
  }
  return <Navigate to="/role-select" />;
};


const RequireRole = ({ role: requiredRole, children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/role-select" replace />;

  if (role !== requiredRole) {
    if (role === "teacher") return <Navigate to="/teacher-dashboard" replace />;
    if (role === "admin") return <Navigate to="/admin-dashboard" replace />;
    return <Navigate to="/role-select" replace />;
  }

  return children;
};
