import React from 'react'
import {LoggedInHeaderAndSideBar} from '../../../componants/LoggedInHeaderAndSideBar'
import { FaSearch, FaUserAlt } from 'react-icons/fa'
import logo from "../../../photos/logo.png";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { LuForward } from "react-icons/lu";



const ForwardComplaints = () => {
    const navigate = useNavigate();

    const backToAdminDash = () => {
        navigate(-1)
    }

  return (
    <div>
        <LoggedInHeaderAndSideBar />

        <main className="dashboard-main">

        
        <div className="dashboard-topbar">
          <div className="w-[50px] md:w-[100px]"><img src={logo} alt="Logo" /></div>
          <h1 className="text-center text-[15px] md:text-[35px]">
        Hostel Inspection Management System
      </h1>
          <div className="profile"><FaUserAlt />
          </div>
        </div>
        <hr className="border-0 h-1 bg-gray-300 my-4" />

        <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'><IoMdArrowRoundBack onClick={backToAdminDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Complaints</div>
        </div>

        <div className='w-full h-[80vh] p-5 overflow-y-auto'>
            <div className='bg-[#EAF9CC] border border-[#A9BE78] rounded-md mt-4 shadow-xl text-[15px] md:text-[30px] px-3 py-1 md:px-5 md:py-3 flex justify-between items-center'>
                <div>Complaint: Electric Repairing</div>
                <div className='text-[10px] md:text-[20px] flex items-center gap-1 md:gap-4'>Date: 20/08/2026 <LuForward className='text-[25px] md:text-[45px] cursor-pointer transition-all duration-300 ease-in-out hover:scale-110 hover:text-green-700 text-green-500'/></div>
            </div>
            <div className='bg-[#EAF9CC] border border-[#A9BE78] rounded-md mt-4 shadow-xl text-[15px] md:text-[30px] px-3 py-1 md:px-5 md:py-3 flex justify-between items-center'>
                <div>Complaint: Electric Repairing</div>
                <div className='text-[10px] md:text-[20px] flex items-center gap-1 md:gap-4'>Date: 20/08/2026 <LuForward className='text-[25px] md:text-[45px] cursor-pointer transition-all duration-300 ease-in-out hover:scale-110 hover:text-green-700 text-green-500'/></div>
            </div>
                 <div className='flex mt-10  justify-center md:hidden'>
   <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer ' onClick={backToAdminDash}>Go Back</button>
</div>   
        </div>

       



        </main>
        </div>
        )}
        
        export default ForwardComplaints;