import React, { useEffect, useState } from 'react'
import { FaSearch, FaTrashAlt, FaUserAlt } from 'react-icons/fa'
import { IoIosArrowForward, IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { AdminHeader } from '../../../componants/AdminHeader';
import toast from 'react-hot-toast';
import axios from 'axios';
import { API_PATHS } from '../../../utils/apiPaths';
import { RxCross2 } from 'react-icons/rx';



const TeacherAddDelete = () => {
    const navigate = useNavigate();

    const [ editPage, setEditPage ] = useState(false); 

    const handlEditpage = () => {
        setEditPage(!editPage)
    }

    const [ detailsPage, setDetailsPage ] = useState(false);


    const handleDetailsPage = (teacher = null)=>{
        setSelectedTeacher(teacher);
        setDetailsPage(!detailsPage);
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this teacher?")) return;
        try {
            await axios.delete(`${API_PATHS.ADMIN.DELETE_TEACHER}/${id}`, {
                headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
            });
            toast.success("Teacher deleted successfully");
            fetchTeachers();
            setDetailsPage(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete teacher");
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`${API_PATHS.ADMIN.UPDATE_STATUS}/${id}`, { status }, {
                headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
            });
            toast.success(`Teacher ${status} successfully`);
            fetchTeachers();
            setDetailsPage(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    const handleEditRedirect = (id) => {
        navigate(`teacher-edit/${id}`);
    };


    const backToAdminDash = () => {
        navigate(-1)
        setEditPage(false)
        setDetailsPage(false)

    }



    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:"",

    });

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!formData.name || !formData.email || !formData.password) return toast.error("All fields are required.");

        try {
            const res = await axios.post(API_PATHS.ADMIN.CREATE_TEACHER, formData, {
                headers:{
                    "Content-Type": "application/json" ,
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            const data = res.data;
            toast.success("Teacher Added successfully.")
            setFormData({
                name: "",
                email: "",
                password: "",
            });
            fetchTeachers();
        } catch (error) {
            console.error("Registration error:", error);
            const message = error.response?.data?.message || (error.response?.data?.errors ? error.response.data.errors.join(" ") : null) || "An error occurred. please try agian.";
            toast.error(message);
        }
    }


    const [ statusFilter, setStatusFilter ] = useState("approved");
    const [ loading, setLoading ] = useState(false);
    const [ error, setError ] = useState(null);
    const [ teachers, setTeachers ] = useState([]);
    const [ searchTerm, setSearchTerm ] = useState("");
    const [selectedTeacher, setSelectedTeacher] = useState(null);

    const fetchTeachers = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get(API_PATHS.ADMIN.GET_ALL_TEACHERS, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            setTeachers(res.data.data);
        } catch (error) {
            toast.error("Failed to fetch teachers");
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(()=> {
        fetchTeachers();
    }, []);

    const filterTeachers = teachers.filter(
        (teacher) => teacher.status === statusFilter && 
        (teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         teacher.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );




  return (
    <>
{/* Edit Page */}





{/* Details Page */}
   
        <div className='fixed w-full h-full bg-white/50 z-50' style={{
            opacity: detailsPage ? 1 : 0,
            visibility: detailsPage ? "visible" : "hidden"
        }}>
            <div className=''>
                
                    <Details 
                        handleDetailsPage={() => handleDetailsPage(null)} 
                        teacher={selectedTeacher}
                        handleDelete={handleDelete}
                        handleStatusUpdate={handleStatusUpdate}
                        handleEditRedirect={handleEditRedirect}
                    />
            </div>
        </div>
    


{/* ------------------------------------------------------------------------- */}


 <AdminHeader>

{/* Manage Teacher Title */}
        <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'><IoMdArrowRoundBack onClick={backToAdminDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Manage Teachers</div>
        </div>

{/* Teacher Add Form */}
        <div className='w-full flex justify-center mt-10'>
            <div className='w-[90%] md:w-[90%] bg-gray-200 rounded-[40px] shadow-xl p-8'>
                <form onSubmit={handleSubmit}> 
                <div className=' lg:flex gap-5'>

                   
                <div className='flex flex-col w-full'>
                    <label className='text-[20px] md:text-[24px] font-semibold'>Teacher Name</label>
                    <input type="text"
                            placeholder='Enter teacher name'
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            className='bg-gray-400 mb-3 rounded-full px-6 py-3 outline-none text-gray-700'
                             />
                </div>

                <div className='flex flex-col w-full'>
                    <label className='text-[20px] md:text-[24px] font-semibold'>Email</label>
                    <input type="text"
                            placeholder='Enter email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            className='bg-gray-400 mb-3 rounded-full px-6 py-3 outline-none text-gray-700'
                             />
                </div>

                <div className="flex flex-col w-full">
                    <label className="text-[20px] md:text-[24px] font-semibold">
                    Teacher Password
                    </label>
                    <input
                    type="text"
                    placeholder="Enter teacher password"
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    className="bg-gray-400 mb-3 rounded-full px-6 py-3 outline-none text-gray-700"
                    />
                </div>
                
                </div>

                <div className="flex justify-center mt-8">
                    <button type='submit' className="bg-blue-700 hover:bg-blue-800 text-white text-[22px] font-semibold px-10 py-3 rounded-full cursor-pointer">
                        Add
                    </button>complaint
                </div>
</form>
            </div>
        </div>


{/* Teacher Details */}

        <div className='w-full flex justify-center mt-20'>
            <div className='w-[90%] md:w-[90%] bg-gray-200 rounded-[40px] shadow-xl p-2 md:p-8'>
                <div className=''>
                    <div className='text-center text-[20px] md:text-[24px] font-semibold'
                        >List Of Teachers
                    </div>


                    <div className='flex md:w-[40%] border border-purple-500 bg-gray-400 items-center rounded-full px-6 py-2 mt-5'>
                        <input type="text"
                                placeholder='Search Teacher'
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className='w-[90%] text-[15px] md:text-[22px] bg-transparent outline-none'
                        />
                        <FaSearch />
                    </div>

    {/* Filter section-------------------------------- */}
                    <div className="flex justify-center mt-6">
                        <div className="flex text-[14px] md:text-[25px] md:w-[420px] bg-green-200 rounded-full p-1 gap-1">

                            <button
                                onClick={() => setStatusFilter("approved")}
                                className={`px-3 py-1 rounded-full font-semibold transition cursor-pointer
                                ${statusFilter === "approved"
                                    ? "bg-white shadow text-green-700"
                                    : "text-green-800"}
                                `}
                            >Approved
                            </button>
                            <button
                                onClick={() => setStatusFilter("pending")}
                                className={`px-3 py-1 rounded-full font-semibold transition cursor-pointer
                                ${statusFilter === "pending"
                                    ? "bg-white shadow text-yellow-700"
                                    : "text-green-800"}
                                `}
                            >Pending
                            </button>

                            <button
                                onClick={() => setStatusFilter("rejected")}
                                className={`px-3 py-1 rounded-full font-semibold transition cursor-pointer
                                ${statusFilter === "rejected"
                                    ? "bg-white shadow text-red-700"
                                    : "text-green-800"}
                                `}
                            >Rejected
                            </button>

                        </div>
                     </div>




                
                        <div className='bg-gray-300 items-center rounded-[15px] px-4 py-1 md:px-6 md:py-2 mt-5'>
                            <div className='w-full grid grid-cols-3 font-semibold border-b pb-2 text-[20px] md:text-[30px]'>
                                <span>Sl No.</span>
                                <span className='text-center'>Teacher Name</span>
                                <span className='text-right'>Action</span>
                            </div>

                            {loading && (
                                <div className="text-center text-gray-500 mt-5">
                                    Loading teachers...
                                </div>
                            )}
                            {error && (
                                <div className="text-center text-red-500 mt-5">
                                    <p className="text-red-500">Failed to fetch teachers</p>
                                    <button
                                        onClick={fetchTeachers}
                                        className="mt-2 bg-blue-500 text-white px-4 py-1 rounded cursor-pointer"
                                    >Retry
                                    </button>
                                </div>
                            )}

                        {!loading && !error && filterTeachers.map((t, i) => (
                            <div key={t._id} className='w-full grid grid-cols-3 font-semibold mt-5 text-[17px] md:text-[25px] border-b border-gray-400 pb-2'>
                                <div>{i + 1}</div>
                                <div className='text-center'>{t.name}</div>
                                <div className='flex justify-end'>
                                    {/* <button 
                                        onClick={() => handleDelete(t._id)}
                                        className="text-red-600 hover:text-red-800 cursor-pointer"
                                    >
                                        <FaTrashAlt />
                                    </button> */}
                                       
                                {/* More button */}
                                    <button
                                            onClick={() => handleDetailsPage(t)}
                                            type="button"
                                            className="relative flex items-center justify-center md:1 md:gap-2 px-2 text-[12px] md:px-4 md:py-2 md:text-lg overflow-hidden  font-semibold bg-white rounded-full shadow-xl group cursor-pointer z-10"
                                        >
                                            {/* Green sliding layer */}
                                            <span className="absolute left-0 w-0 h-full transition-all duration-700 bg-green-500 group-hover:w-full z-0"></span>

                                            {/* Text */}
                                            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                                                More
                                            </span>

                                            {/* Icon */}
                                            <svg
                                                className=" hidden md:flex relative z-10 w-8 h-8 p-2 duration-300 ease-linear rotate-45 border border-gray-700 rounded-full group-hover:rotate-90 group-hover:bg-gray-50 group-hover:border-none"
                                                viewBox="0 0 16 19"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                            <path
                                            d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                                            className="fill-gray-800"
                                            />
                                            </svg>
                                            <IoIosArrowForward className='flex md:hidden'/>
                                    </button>

                                </div> 
                            </div>
                        ))}
                        {!loading && !error && filterTeachers.length === 0 && (
                            <div className="text-center py-4">No teachers found</div>
                        )}
                        </div>
                    
                 </div>   
                



{/* Back to Admin for Mobile view Button */}
                <div className='flex mt-10  justify-center md:hidden'>
                    <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer' 
                            onClick={backToAdminDash}
                            >Go Back
                    </button>
                </div>


            </div>
        </div>


        </AdminHeader>
        </>
  )
}


{/* ------------------------------------------------------------------------- */}


const Details = ({handleDetailsPage, teacher, handleDelete, handleStatusUpdate, handleEditRedirect})=>{
    if (!teacher) return null;
    return(
    <>
        <div className="min-h-screen flex items-center justify-center">

<div className="w-[80%] md:w-[50%] h-[450px] md:h-[550px] rounded-2xl bg-[#1b233d] shadow-xl overflow-hidden transition hover:scale-105">

  {/* Top Section */}
  <div className="top-3 mx-3 relative h-[300px] bg-white rounded-2xl ">

{/* Cut shape */}
<div className="absolute w-[80%] h-[50px] bg-[#1b233d] rounded-br-[30px] top-0 rounded-tl-xl">
<span className="text-white font-bold px-5 text-[18px] md:text-[25px]">Teacher's Details</span>
</div>

{/* Top Bar */}
    
  <div className="ml-auto mr-2 w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-red-300 rounded-full" onClick={handleDetailsPage}><RxCross2 size={30}/>
  </div>

  <div className='absolute top-[30%] left-[5%]'>
        <span className='text-[20px] md:text-[25px]'>Name:</span> <span className='text-[18px] md:text-[22px] text-gray-900'>{teacher.name}</span> <br />
        <span className='text-[20px] md:text-[25px]'>Email:</span> <span className='text-[18px] md:text-[22px] text-gray-900'>{teacher.email}</span> <br />
        <span className='text-[20px] md:text-[25px]'>Status:</span> <span className='text-[18px] md:text-[22px] text-gray-900'>{teacher.status}</span>
  </div>
    

    

  </div>

  {/* Bottom Section */}
  <div className="p-4 text-center">

    <h2 className="text-white font-bold tracking-widest text-[20px] md:text-[25px]">
      ACTION
    </h2>

    {/* Stats */}
    <div className="flex justify-between mt-1 md:mt-6">

      <div className="flex-1">
        <button 
            onClick={() => handleStatusUpdate(teacher._id, "approved")}
            className="text-black text-[18px] md:text-[22px] bg-green-500 px-3 md:px-6 py-2 rounded-full cursor-pointer"
        >Approve</button>
      </div>

      <div className="flex-1 border-white/20">
      <button 
        onClick={() => handleEditRedirect(teacher._id)}
        className="text-black text-[18px] md:text-[22px] bg-yellow-500 px-9 md:px-12 py-2 rounded-full cursor-pointer" >Edit</button>
      </div>

    </div>

    <div className="flex justify-between mt-1 md:mt-6">

      <div className="flex-1">
        <button 
            onClick={() => handleStatusUpdate(teacher._id, "rejected")}
            className="text-black text-[18px] md:text-[22px] bg-orange-500 px-6 md:px-9 py-2 rounded-full cursor-pointer"
        >Reject</button>
      </div>

      <div className="flex-1 border-white/20">
      <button 
        onClick={() => handleDelete(teacher._id)}
        className="text-black text-[18px] md:text-[22px] bg-red-500 px-6 md:px-9 py-2 rounded-full cursor-pointer"
      >Delete</button>
      </div>

    </div>

  </div>

</div>

</div>
    </>
    )
}


{/* ------------------------------------------------------------------------- */}






export default TeacherAddDelete
