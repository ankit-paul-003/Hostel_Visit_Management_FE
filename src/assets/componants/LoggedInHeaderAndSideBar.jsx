import React, { useContext, useEffect, useMemo, useState } from 'react'
import { HiBellAlert } from "react-icons/hi2";
import { IoHome, IoLogOut } from "react-icons/io5";
import { BiSolidMessageSquareDetail } from "react-icons/bi";
import { SlCalender } from "react-icons/sl";
import { NavLink, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { UserContext } from '../context/UserContext';
import { RxCross1 } from 'react-icons/rx';
import { FaWalking } from 'react-icons/fa';
import { IoIosArrowForward } from "react-icons/io";



//For Admin --------------------------------------------------------------------------------

export const LoggedInHeaderAndSideBar = () => {
    const navigate = useNavigate();
    const { clearUser } = useContext(UserContext);

    const toHome = ()=> {
        navigate("/admin-dashboard")
    }

    const adminLogOut = async () => {
      try {
        await axiosInstance.post(API_PATHS.AUTH.LOGOUT);
      } catch (e) {
        // Even if the request fails (e.g., expired token), we still clear local auth
      } finally {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        clearUser();
        navigate("/role-select", { replace: true });
      }
    };

  return (
    <div>
              
      <aside className="dashboard-sidebar">
        <div className="side-icon"><IoHome onClick={toHome}/><span>Home</span></div>
        <div className="side-icon"><BiSolidMessageSquareDetail /><span>Message</span></div>
        <div className="side-icon"><HiBellAlert /><span>Notification</span></div>
        <div className="side-icon"><SlCalender /><span>Calender</span></div>
        <div className="side-icon"><IoLogOut onClick={adminLogOut} /><span>Log Out</span></div>
      </aside>
    </div>
  )
}




export const MobileAdminLoggedInHeaderAndSideBar = ({ onRequestClose }) => {
  const navigate = useNavigate();
  const { clearUser } = useContext(UserContext);
  const [isClosing, setIsClosing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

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

  const closeMenuWithDelay = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => onRequestClose?.(), 260);
  };

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);



  const showTextAnim = isVisible && !isClosing;

   const  adminLogOut = async () => {
    try {
      await axiosInstance.post(API_PATHS.AUTH.LOGOUT);
    } catch (e) {
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      clearUser();
      navigate("/role-select", { replace: true });
    }
  };

  return(
    <div className="flex justify-end w-full bg-gray-100/40 inset-0 fixed z-50 ">
      <div
        className={`mobile-sidebar-box rounded-md w-[160px] h-[420px] p-3 text-[20px] transform transition-transform duration-300 ${
          isClosing || !isVisible ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className='flex justify-end mt-4 mb-8'>
          <RxCross1 onClick={closeMenuWithDelay} className="cursor-pointer" />
        </div>

        <div className="mt-2 mb-5 text-[12px] font-bold text-center text-slate-900 truncate text-[15px]">
          <span className='wave-hand'>👋</span><span
            className={showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"}
            style={{ animationDelay: "0ms" }}
          >
            Hello
          </span>
          <br />
          <span
            className={showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"}
            style={{ animationDelay: "120ms" }}
          >
            <span className='text-green-600 uppercase'>{displayName}</span>
          </span>
        </div>

        <div className='flex flex-col gap-4 items-center'>
          <NavLink
            to="/admin-dashboard"
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "160ms" }}
          >
            Home <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "230ms" }}
          >
            Message <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "300ms" }}
          >
            Notification <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "370ms" }}
          >
            Calender <IoIosArrowForward />
          </NavLink>
          <button onClick={adminLogOut} className=' flex items-center gap-1 rounded-md mt-8 bg-white px-2 py-1 text-black border text-[15px] text-bold'>Logout <FaWalking /></button>
        </div>
      </div>
    </div>
  )

}





//For Teacher ---------------------------------------------------------------------------------------

export const TeacherLoggedInHeaderAndSideBar = () => {
    const navigate = useNavigate();
    const { clearUser } = useContext(UserContext);

    const toHome = ()=> {
        navigate("/teacher-dashboard")
    }


     const  teacherLogOut = async () => {
      try {
        await axiosInstance.post(API_PATHS.AUTH.LOGOUT);
      } catch (e) {
        // Even if the request fails (e.g., expired token), we still clear local auth
      } finally {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        clearUser();
        navigate("/role-select", { replace: true });
      }
    };


  return (
    <div>
              
      <aside className="dashboard-sidebar">
        <div className="side-icon"><IoHome onClick={toHome}/><span>Home</span></div>
        <div className="side-icon"><BiSolidMessageSquareDetail /><span>Message</span></div>
        <div className="side-icon"><HiBellAlert /><span>Notification</span></div>
        <div className="side-icon"><SlCalender /><span>Calender</span></div>
        <div className="side-icon"><IoLogOut onClick={teacherLogOut}/><span>Log Out</span></div>
      </aside>
    </div>
  )
}


export const MobileTeacherLoggedInHeaderAndSideBar = ({ onRequestClose }) => {
  const navigate = useNavigate();
  const { clearUser } = useContext(UserContext);
  const [isClosing, setIsClosing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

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

  const closeMenuWithDelay = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => onRequestClose?.(), 260);
  };

  useEffect(() => {
    // Trigger slide-in on mount.
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);



  const showTextAnim = isVisible && !isClosing;

   const  teacherLogOut = async () => {
    try {
      await axiosInstance.post(API_PATHS.AUTH.LOGOUT);
    } catch (e) {
      // Even if the request fails (e.g., expired token), we still clear local auth
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      clearUser();
      navigate("/role-select", { replace: true });
    }
  };

  return(
    <div className="flex justify-end w-full bg-gray-100/40 inset-0 fixed z-50 ">
      <div
        className={`mobile-sidebar-box rounded-md w-[160px] h-[420px] p-3 text-[20px] transform transition-transform duration-300 ${
          isClosing || !isVisible ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className='flex justify-end mt-4 mb-8'>
          <RxCross1 onClick={closeMenuWithDelay} className="cursor-pointer" />
        </div>

        <div className="mt-2 mb-5 text-[12px] font-bold text-center text-slate-900 truncate text-[15px]">
          <span className='wave-hand'>👋</span><span
            className={showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"}
            style={{ animationDelay: "0ms" }}
          >
            Hello
          </span>
          <br />
          <span
            className={showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"}
            style={{ animationDelay: "120ms" }}
          >
            <span className='text-green-600 uppercase'>{displayName}</span>
          </span>
        </div>

        <div className='flex flex-col gap-4 items-center'>
          <NavLink
            to="/teacher-dashboard"
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "160ms" }}
          >
            Home <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "230ms" }}
          >
            Message <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "300ms" }}
          >
            Notification <IoIosArrowForward />
          </NavLink>
          <NavLink
            to=""
            onClick={closeMenuWithDelay}
            className={`${showTextAnim ? "mobile-wave-in" : "mobile-wave-hidden"} flex items-center gap-1`}
            style={{ animationDelay: "370ms" }}
          >
            Calender <IoIosArrowForward />
          </NavLink>
          <button onClick={teacherLogOut} className=' flex items-center gap-1 rounded-md mt-8 bg-white px-2 py-1 text-black border text-[15px] text-bold'>Logout <FaWalking /></button>
        </div>
      </div>
    </div>
  )

}

