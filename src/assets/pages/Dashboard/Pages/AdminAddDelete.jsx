import React, { useEffect, useState } from 'react'
import { FaSearch, FaUserAlt } from 'react-icons/fa'
import { IoIosArrowForward, IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { AdminHeader } from '../../../componants/AdminHeader';
import axios from 'axios';
import { API_PATHS } from '../../../utils/apiPaths';
import toast from 'react-hot-toast';



const AdminAddDelete = () => {
    const navigate = useNavigate();

    const getLoggedInUserId = () => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                return payload.id;
            } catch (error) {
                return null;
            }
        }
        return null;
    };

    const loggedInUserId = getLoggedInUserId();

    const backToAdminDash = () => {
        navigate(-1)
    }

    const [loading, setLoading] = useState(false);
    const[error, setError] = useState(null);
    const[admin, setAdmin] = useState([]);

    const fetchAdmin = async()=>{
        try{
            setLoading(true);
            setError(null);
            const res = await axios.get(API_PATHS.ADMIN.GET_ALL_ADMIN, {
                headers: {
                    "Authorization":`Bearer ${localStorage.getItem("token")}`
                }
            });
            setAdmin(res.data.data);
        } catch (error) {
            toast.error("Failed to fetch Admin's");
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchAdmin();
    }, []);

    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:"",
    });

    const handleChange = (e)=>{
        setFormData({
            ...formData,
        [e.target.name]: e.target.value
        })
        
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!formData.name || !formData.email || !formData.password ) return toast.error("All fields are required.");

        try {
            const res = await axios.post(API_PATHS.ADMIN.CREATE_ADMIN, formData, {
                headers:{
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}`
                }
            });

            const data = res.data;
            toast.success("Admin Added Successfully.")
            setFormData({
                name:"",
                email:"",
                password:""
            });
            fetchAdmin();

        } catch (error) {
            console.error("Admin adding error:", error);
            const message = error.response?.data?.message || (error.response?.data?.errors ? error.response.data.errors.join(" ") : null) || "An error occured. please try again.";
            toast.error(message);
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this admin?")) return;
        try {
            await axios.delete(`${API_PATHS.ADMIN.DELETE_ADMIN}/${id}`, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            toast.success("Admin deleted successfully");
            fetchAdmin();
        } catch (error) {
            const message = error.response?.data?.message ||"Failed to delete admin"
            toast.error(message);
            console.error("Delete error:", error);
        }
    }


  return (
    <AdminHeader>


        <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'><IoMdArrowRoundBack onClick={backToAdminDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Manage Admin</div>
        </div>


        <div className='w-full flex justify-center mt-10'>
            <div className='w-[90%] md:w-[90%] bg-gray-200 rounded-[40px] shadow-xl p-8'>
                <form onSubmit={handleSubmit}>
                <div className=' lg:flex gap-5'>


                <div className='flex flex-col w-full'>
                    <label className='text-[20px] md:text-[24px] font-semibold mb-2'>Admin Name</label>
                    <input type="text"
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            placeholder='Enter Admin name'
                            className='bg-gray-400 rounded-full px-6 py-3 outline-none text-gray-700'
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
                    <label className="text-[20px] md:text-[24px] font-semibold mb-2">
                    Admin Password
                    </label>
                    <input
                        type="text"
                        placeholder="Enter Admin password"
                        className="bg-gray-400 rounded-full px-6 py-3 outline-none text-gray-700"
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                </div>

                <div className="flex justify-center mt-8">
                    <button type='submit' className="bg-blue-700 hover:bg-blue-800 text-white text-[22px] font-semibold px-10 py-3 rounded-full cursor-pointer">
                        Add
                    </button>
                </div>
                </form>
            </div>
        </div>



{/* List of Addmins */}


        <div className='w-full flex justify-center mt-20'>
            <div className='w-[90%] md:w-[90%] bg-gray-200 rounded-[40px] shadow-xl p-2 md:p-8'>
                <div className=''>
                    <div className='text-center text-[20px] md:text-[24px] font-semibold'>List Of Admins</div>
                    

                    <div>
                        <div className='bg-gray-300 items-center rounded-[15px] px-4 py-1 md:px-6 md:py-2 mt-5'>
                            <div className='w-full grid grid-cols-3 font-semibold border-b pb-2 text-[20px] md:text-[30px]'>
                                <span>Sl No.</span>
                                <span className='text-center'>Admin Name</span>
                                <span className='text-right'>Action</span>
                            </div>


                            {loading && (
                                <div className="text-center text-gray-500 mt-5">
                                    Loading Admin...
                                </div>
                            )}
                            {error && (
                                <div className="text-center text-red-500 mt-5">
                                    <p className="text-red-500">Failed to fetch Admin's</p>
                                    <button
                                        onClick={fetchAdmin}
                                        className="mt-2 bg-blue-500 text-white px-4 py-1 rounded cursor-pointer"
                                    >Retry
                                    </button>
                                </div>
                            )}




                            {!loading && !error && admin.map((t, i) => (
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
                                       
                                {/* DELETE button */}
                                    {t._id !== loggedInUserId && (
                                        <button
                                            onClick={() => handleDelete(t._id)}
                                            type="button"
                                            className="relative flex items-center justify-center md:1 md:gap-2 px-2 py-0 text-[12px] md:px-4 md:py-2 md:text-lg overflow-hidden  font-semibold bg-white rounded-full shadow-xl group cursor-pointer z-10"
                                        >
                                            {/* Green sliding layer */}
                                            <span className="absolute left-0 w-0 h-full transition-all duration-700 bg-red-500 group-hover:w-full z-0"></span>

                                            {/* Text */}
                                            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                                                Delete
                                            </span>
                                        </button>
                                    )}

                                </div> 
                            </div> ))}


                        </div>
                    </div>
                 </div>   
                
                 <div className='flex mt-10  justify-center md:hidden'>
   <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer ' onClick={backToAdminDash}>Go Back</button>
</div>

            </div>
        </div>


        </AdminHeader>
  )
}

export default AdminAddDelete