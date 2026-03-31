
import { useNavigate } from "react-router-dom";
import { AdminHeader } from "../../../componants/AdminHeader";


const AdminDashboard = () => {

  const navigate = useNavigate();

  const goToTeacherAddDelete = () => {
    navigate("TeacherAddDelete")
  };

  const goToAdminAddDelete = () => {
    navigate("Admin-AddDelete")
  };

  const goToComplaint = ()=>{
    navigate("forward-complaints")
  }

  const goToForwardContacts = () => {
    navigate("forward-contacts");
  };
  









  return (
    <AdminHeader>

        <h1 className="text-[50px]  dashboard-title">Admin Dashboard</h1>

        
        <div className="dashboard-cards">
          <div className="dashboard-card purple">
            <span className="card-number">1</span>
            <h3>Admins</h3>
            <p>Add & Delete Admin</p>
            <button onClick={goToAdminAddDelete}>Start Now →</button>
          </div>

          <div className="dashboard-card blue">
            <span className="card-number">2</span>
            <h3>Teachers</h3>
            <p>Add & Delete Teachers</p>
            <button onClick={goToTeacherAddDelete}>Start Now →</button>
          </div>

          <div className="dashboard-card red">
            <span className="card-number">4</span>
            <h3>Complaints</h3>
            <p>Forward complaint</p>
            <button onClick={goToComplaint}>Start Now →</button>
          </div>

          <div className="dashboard-card green">
            <span className="card-number">5</span>
            <h3>Forward Contacts</h3>
            <p>Add / Edit / Delete</p>
            <button onClick={goToForwardContacts}>Start Now →</button>
          </div>
        </div>

        {/* Chart Section */}
        <div className="chart-section">
          <div className="chart-header">
            <h3>Complaint Progress</h3>
            <div className="legend">
              <span className="green-box"></span> Resolved
              <span className="orange-box"></span> Pending
            </div>
          </div>

          <div className="bar-chart">
            {["Jan-Feb", "Mar-Apr", "May-Jun", "Jul-Aug", "Sep-Oct", "Nov-Dec"].map(
              (month, i) => (
                <div className="bar-group" key={i}>
                  <div className="bar resolved"></div>
                  <div className="bar pending"></div>
                  <span>{month}</span>
                </div>
              )
            )}
          </div>
        </div>

        </AdminHeader>
  );
};

export default AdminDashboard;
