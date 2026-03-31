import React, { useEffect, useMemo, useState } from 'react'
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { TeacherHeader } from '../../../componants/TeacherHeader';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { API_PATHS, IMAGE_BASE_URL } from '../../../utils/apiPaths';


const SubmissionTeacher = () => {
    const navigate = useNavigate();
    

    const backToTeacherDash = ()=> {
        navigate(-1)
    }

    const [detailsPage, setDetailsPage] = useState(false);
    const [selectedComlaints, setSelectedComplaints] = useState(null);

    const handleDetailsPage = (complaints = null)=>{
      setSelectedComplaints(complaints);
      setDetailsPage(!detailsPage);
    }

    const [ loading, setLoading ] = useState(false);
    const [ error, setError ] = useState(null);
    const [ complaints, setComplaints ] = useState([]);

    const fetchComplaints = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(API_PATHS.TEACHER.GET_REPORTS, {
          headers:{
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        });
        setComplaints(res.data.data);
      } catch (error) {
        toast.error("Failed to fetch complaints");
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    useEffect(()=> {
      fetchComplaints();
    }, []); 

    const statusCounts = useMemo(() => {
      const initial = { Pending: 0, "In Progress": 0, Resolved: 0, Rejected: 0 };
      complaints.forEach((item) => {
        initial[item.status] = (initial[item.status] || 0) + 1;
      });
      return initial;
    }, [complaints]);

    const getStatusColor = (status) => {
      if (status === "Resolved") return "bg-green-100 text-green-700";
      if (status === "Pending") return "bg-yellow-100 text-yellow-700";
      if (status === "In Progress") return "bg-blue-100 text-blue-700";
      if (status === "Rejected") return "bg-red-100 text-red-700";
      return "bg-gray-100 text-gray-700";
    };
      
  return (
    <>
    
    <div className='fixed bg-gray-100/80 h-full w-full items-center justify-center flex' style={{
      opacity: detailsPage ? 1 : 0,
      visibility: detailsPage ? "visible" : "hidden"
    }}>
     
        <ComplaintDetailsModal 
          handleDetailsPage={()=>handleDetailsPage(null)}
          complaint={selectedComlaints}
          />

    </div>

    <TeacherHeader>


    <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'><IoMdArrowRoundBack onClick={backToTeacherDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Submitted Forms</div>
    </div>

    <div className='w-full mt-6 grid grid-cols-2 md:grid-cols-4 gap-3'>
      <StatusCard label="Pending" count={statusCounts.Pending} color='yellow' />
      <StatusCard label="In Progress" count={statusCounts["In Progress"]} color='blue' />
      <StatusCard label="Resolved" count={statusCounts.Resolved} color='green' />
      <StatusCard label="Rejected" count={statusCounts.Rejected} color='red' />
    </div>

    <div className='w-full mt-5 bg-gray-100 rounded-2xl p-3 md:p-5 h-[65vh] overflow-y-auto'>
      <div className='hidden md:grid grid-cols-5 font-semibold text-[17px] border-b pb-2 text-[#1F4B5E]'>
        <span>Date</span>
        <span>Teacher Name</span>
        <span>Subordinate Teacher</span>
        <span>Status</span>
        <span className='text-right'>Details</span>
      </div>

      <div className='space-y-3 mt-3'>
        {loading && (
          <div className='text-center text-gray-500 py-4'>
            Loading complaints...
          </div>
        )}

        {error && (
          <div className='text-center text-red-500 py-4'>
            <p className='text-red-500'>Failed to fetch complaints</p>
            <button
              onClick={fetchComplaints}
              className="mt-2 bg-blue-500 text-white px-4 py-1 rounded cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && complaints.map((com, ind)=>(
          <div key={com._id} className='bg-white rounded-xl p-3 md:p-4 border border-gray-200 shadow-sm'>
            <div className='grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-[13px] md:text-[16px] text-gray-800'>
              <div>
                <p className='md:hidden text-[11px] text-gray-500 mb-1'>Date</p>
                <span>{new Date(com.date).toLocaleDateString("en-GB")}</span>
              </div>
              <div>
                <p className='md:hidden text-[11px] text-gray-500 mb-1'>Teacher Name</p>
                <span>{ind + 1}. {com.teacherName}</span>
              </div>
              <div>
                <p className='md:hidden text-[11px] text-gray-500 mb-1'>Subordinate Teacher</p>
                <span>{com.subordinateTeacher || "N/A"}</span>
              </div>
              <div>
                <p className='md:hidden text-[11px] text-gray-500 mb-1'>Status</p>
                <span className={`px-2 py-1 rounded-full text-[11px] md:text-[13px] w-fit ${getStatusColor(com.status)}`}>
                  {com.status}
                </span>
              </div>
              <div className='flex md:justify-end'>
                <button
                  onClick={()=> handleDetailsPage(com)}
                  className='bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-[12px] md:text-[14px] cursor-pointer'
                >
                  See More
                </button>
              </div>
            </div>
          </div>
        ))}

        {!loading && !error && complaints.length == 0 && (
          <div className='text-center py-4 text-gray-500'>
            No Complaints Found
          </div>
        )}
      </div>
    </div>

    <div className='flex mt-10  justify-center md:hidden'>
   <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer ' onClick={backToTeacherDash}>Go Back</button>
</div>


</TeacherHeader>
</>
  )
}





const ComplaintDetailsModal = ( {handleDetailsPage, complaint} ) => {
  if (!complaint) return null;

  const [selectedImage, setSelectedImage] = useState(null);
  const status = complaint.status;

  const getStatusColor = (status) => {
    if (status === "Resolved") return "bg-green-100 text-green-700";
    if (status === "Pending") return "bg-yellow-100 text-yellow-700";
    if (status === "In Progress") return "bg-blue-100 text-blue-700";
    if (status === "Rejected") return "bg-red-100 text-red-700";

    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      
      {/* Modal Box */}
      <div className="bg-white w-[90%] max-w-2xl rounded-2xl shadow-xl p-6 overflow-y-auto max-h-[90vh]">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Complaint Details</h2>
          <button
            onClick={handleDetailsPage}
            className="text-gray-500 hover:text-red-500 text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Status */}
        <div className="mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-3 text-sm text-gray-700">

          <div>
            <span className="font-semibold">Date & Time:</span> {new Date(complaint.date).toLocaleDateString("en-GB")}
          </div>

          <div>
            <span className="font-semibold">Hostel Name:</span> {complaint.hostelName}
          </div>

          <div>
            <span className="font-semibold">Teacher Name:</span> {complaint.teacherName}
          </div>

          <div>
            <span className="font-semibold">Subordinate:</span> {complaint.subordinateTeacher}
          </div>

          <div>
            <span className="font-semibold">Maintenance:</span> {complaint.maintenanceRequired}
          </div>

          <div>
            <span className="font-semibold">General Comments:</span>
            <p className="bg-gray-100 p-3 rounded mt-1">
              {complaint.generalComments}
            </p>
          </div>

          <div>
            <span className="font-semibold">Complaints:</span>
            <p className="bg-red-50 p-3 rounded mt-1 text-red-700">
              {complaint.complaints}
            </p>
          </div>

         
          {complaint.images?.length > 0 && (
            <div>
              <span className="font-semibold">Uploaded Images:</span>
              <div className="flex gap-3 mt-2 flex-wrap">
                {complaint.images.map((img, index) => (
                  <img
                    key={index}
                    src={`${IMAGE_BASE_URL}/${img}`}
                    alt="complaint"
                    className="w-24 h-24 object-cover rounded-lg border cursor-pointer hover:scale-105 transition"
                    onClick={() => setSelectedImage(`${IMAGE_BASE_URL}/${img}`)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <button
            onClick={handleDetailsPage}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-3xl font-bold cursor-pointer"
          >
            ✕
          </button>
          <img
            src={selectedImage}
            alt="enlarged complaint"
            className="max-w-[95vw] max-h-[90vh] rounded-lg shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
};




export default SubmissionTeacher

const StatusCard = ({ label, count, color }) => {
  const colorMap = {
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-700",
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    green: "bg-green-50 border-green-200 text-green-700",
    red: "bg-red-50 border-red-200 text-red-700"
  };

  return (
    <div className={`rounded-xl border px-3 py-2 md:px-4 md:py-3 ${colorMap[color]}`}>
      <p className='text-[11px] md:text-[14px] font-semibold'>{label}</p>
      <p className='text-[18px] md:text-[25px] font-bold'>{count}</p>
    </div>
  );
};