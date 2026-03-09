import { useNavigate } from "react-router-dom";


const StudentComingSoon = () => {
  const navigate = useNavigate();

  const goBack = ()=>{
    navigate(-1)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🚧 Student Login</h1>
      <h2>Coming Soon</h2>
      <p>We are working on this feature.</p>
      <button onClick={goBack} className="border border-black rounded-full bg-gray-300 px-5 py-2 mt-5">Go Back</button>
    </div>
  );
};

export default StudentComingSoon;
