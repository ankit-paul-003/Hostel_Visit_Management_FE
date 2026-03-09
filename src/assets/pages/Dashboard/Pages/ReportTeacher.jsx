import React from 'react'
import { TeacherLoggedInHeaderAndSideBar } from '../../../componants/LoggedInHeaderAndSideBar'
import logo from "../../../photos/logo.png";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { FaUserAlt } from 'react-icons/fa';
import { BiSolidSave } from 'react-icons/bi';


const ReportTeacher = () => {
    const navigate = useNavigate();

    const backToTeacherDash = ()=> {
        navigate(-1)
    }


  return (
    <div>
        <div className="dashboard-layout">

<TeacherLoggedInHeaderAndSideBar />

  {/* Main Content */}
  <main className="dashboard-main">

  <div className="dashboard-topbar">
      <div className="w-[50px] md:w-[100px]"><img src={logo} alt="Logo" /></div>
      <h1 className="text-center text-[15px] md:text-[35px]">
    Hostel Inspection Management System
  </h1>
      <div className="profile"><FaUserAlt />
      {/* <span className="">Dipta Mukherjee</span> */}
      </div>
    </div>
    <hr className="border-0 h-1 bg-gray-300 my-4" />


    <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'><IoMdArrowRoundBack onClick={backToTeacherDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Download Reports</div>
    </div>






    <div className='w-full'>

      <div className='flex items-center justify-between px-3 py-2 md:px-13 md:py-7 bg-[#3D5DCC] text-[12px] md:text-[40px] mt-5 text-white rounded-full shadow-xl mb-7'>
        <div className='flex items-center'>
          <div className=''><BiSolidSave className='text-[55px] md:text-[190px]'/></div>
          <div>
            <span className='text-[15px] md:text-[55px]'>Annual Contribution Reports</span>
            <p className='text-[#9CAFE6]'>Download your anually <br /> 
            contributin report in pdf.</p>
          </div></div>
          <button className='bg-white text-[#3D5DCC] rounded-full px-2 py-1 md:px-5 md:py-2 cursor-pointer'>Download</button>
        </div>



        <div className='flex items-center justify-between px-3 py-2 md:px-13 md:py-7 bg-[#48AF5C] text-[12px] md:text-[40px] mt-5 text-white rounded-full shadow-xl mb-7'>
        <div className='flex items-center'>
          <div className=''><BiSolidSave className='text-[55px] md:text-[190px]'/></div>
          <div>
            <span className='text-[15px] md:text-[55px]'>Semi Annual Contribution Reports</span>
            <p className='text-[#9CAFE6]'>Download your half anually <br /> 
            contributin report in pdf.</p>
          </div></div>
          <button className='bg-white text-[#48AF5C] rounded-full px-2 py-1 md:px-5 md:py-2 cursor-pointer'>Download</button>
        </div>



        <div className='flex items-center justify-between px-3 py-2 md:px-13 md:py-7 bg-[#D85AA8] text-[12px] md:text-[40px] mt-5 text-white rounded-full shadow-xl mb-7'>
        <div className='flex items-center'>
          <div className=''><BiSolidSave className='text-[55px] md:text-[190px]'/></div>
          <div>
            <span className='text-[15px] md:text-[55px]'>Quarter Contribution Reports</span>
            <p className='text-[#9CAFE6]'>Download your quaterly <br /> 
            contributin report in pdf.</p>
          </div></div>
          <button className='bg-white text-[#D85AA8] rounded-full px-2 py-1 md:px-5 md:py-2 cursor-pointer'>Download</button>
        </div>
        
        
        
    </div>


<div className='flex mt-10  justify-center md:hidden'>
   <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer ' onClick={backToTeacherDash}>Go Back</button>
</div>
   





    </main>
</div>
</div>


   )
 }

 export default ReportTeacher
