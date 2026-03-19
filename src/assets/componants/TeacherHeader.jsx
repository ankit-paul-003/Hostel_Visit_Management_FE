import React, { useMemo, useState } from 'react'
import { MobileTeacherLoggedInHeaderAndSideBar, TeacherLoggedInHeaderAndSideBar } from './LoggedInHeaderAndSideBar'
import { Link, useNavigate } from 'react-router-dom'
import logo from "../photos/logo.png";
import { TbMenu2 } from "react-icons/tb";
import { RxCross1 } from "react-icons/rx";

import { CiBellOn, CiUser } from "react-icons/ci";







export const TeacherHeader = ({ children }) => {

  const displayName = useMemo(() => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return "User";
      const parsed = JSON.parse(raw);
      return typeof parsed === "string" && parsed.trim() ? parsed : "User";
    } catch {
      return "User";
    }
  }, []);

  const displayRole = useMemo(() => {
    try {
      const raw = localStorage.getItem("role");
      return raw && raw.trim() ? raw : "Role";
    } catch {
      return "Role";
    }
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const hamBurger = ()=>{
    setIsOpen((v) => !v);
  }


  return (
    <div className="dashboard-layout">

    <TeacherLoggedInHeaderAndSideBar />

     
      <main className="dashboard-main">

      <div className="dashboard-topbar">
          <Link to="/teacher-dashboard"> <div className="w-[50px] md:w-[100px]"><img src={logo} alt="Logo" /></div></Link>
          <h1 className="text-center text-[15px] md:text-[35px]">
            Hostel Inspection Management System
          </h1>

          <div className='hidden md:flex gap-3 px-5 py-2'>
            <div className="profile border border-gray-300 p-2  rounded-full"><CiBellOn size={29}/>
            </div>
              <div className="profile border border-gray-300 p-2 rounded-md flex flex-row items-center gap-1">
                <div className='border border-gray-300 p-1 rounded-full'><CiUser size={29}/></div>
              <div className="text-[12px] whitespace-nowrap w-[90px]">
                <div className='truncate'>{displayName}</div>
                <div className='text-gray-500 text-[11px]'>{displayRole}</div>
              </div>
            </div>
          </div>


          <div className="md:hidden transition-all duration-300" >
          <button  className="md:hidden transition-all duration-300" onClick={hamBurger}>{isOpen ? <RxCross1 /> : <TbMenu2 />}</button>
          
          </div>
      </div>

      {isOpen && (
          <MobileTeacherLoggedInHeaderAndSideBar onRequestClose={() => setIsOpen(false)} />
      )}
     
        <hr className="border-0 h-1 bg-gray-300 my-4" />




        {children}

        </main>
    </div>

  )
}


