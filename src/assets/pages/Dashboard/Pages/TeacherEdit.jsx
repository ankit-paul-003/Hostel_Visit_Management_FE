import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_PATHS } from '../../../utils/apiPaths';
import toast from 'react-hot-toast';
import { AdminHeader } from '../../../componants/AdminHeader';
import { IoMdArrowRoundBack } from 'react-icons/io';

export const TeacherEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const res = await axios.get(`${API_PATHS.ADMIN.GET_TEACHER}/${id}`, {
                    headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
                });
                if (res.data.success) {
                    setFormData({
                        name: res.data.data.name,
                        email: res.data.data.email
                    });
                }
            } catch (error) {
                toast.error("Failed to fetch teacher details");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeacher();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`${API_PATHS.ADMIN.UPDATE_TEACHER}/${id}`, formData, {
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}` 
                }
            });
            if (res.data.success) {
                toast.success("Teacher updated successfully");
                navigate(-1);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update teacher");
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <AdminHeader>
            <div className='flex items-center justify-between'>
                <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'>
                    <IoMdArrowRoundBack onClick={() => navigate(-1)} />
                </div>
                <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Edit Teacher</div>
            </div>

            <div className='w-full flex justify-center mt-10'>
                <div className='w-[90%] md:w-[60%] bg-gray-200 rounded-[40px] shadow-xl p-8'>
                    <form onSubmit={handleSubmit}>
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className='text-[20px] md:text-[24px] font-semibold'>Teacher Name</label>
                                <input 
                                    type="text"
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    className='bg-gray-400 mb-3 rounded-full px-6 py-3 outline-none text-gray-700'
                                    required
                                />
                            </div>

                            <div className='flex flex-col w-full'>
                                <label className='text-[20px] md:text-[24px] font-semibold'>Email</label>
                                <input 
                                    type="email"
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    className='bg-gray-400 mb-3 rounded-full px-6 py-3 outline-none text-gray-700'
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex justify-center gap-5 mt-8">
                            <button 
                                type='button' 
                                onClick={() => navigate(-1)}
                                className="bg-gray-500 hover:bg-gray-600 text-white text-[22px] font-semibold px-10 py-3 rounded-full cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button 
                                type='submit' 
                                className="bg-blue-700 hover:bg-blue-800 text-white text-[22px] font-semibold px-10 py-3 rounded-full cursor-pointer"
                            >
                                Update
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminHeader>
    );
};

export default TeacherEdit;
