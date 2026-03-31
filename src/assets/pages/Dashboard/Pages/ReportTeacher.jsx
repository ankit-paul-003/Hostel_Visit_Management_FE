import React, { useState } from 'react'
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { BiSolidSave } from 'react-icons/bi';
import { TeacherHeader } from '../../../componants/TeacherHeader';
import axiosInstance from '../../../utils/axiosInstance';
import { API_PATHS } from '../../../utils/apiPaths';
import { jsPDF } from 'jspdf';
import { toast } from 'react-hot-toast';


const ReportTeacher = () => {
  const navigate = useNavigate();
  const [downloadingType, setDownloadingType] = useState(null);

  const backToTeacherDash = ()=> {
    navigate(-1)
  }

  const completedReportTypes = [
    { label: "Yearly", description: "Download completed yearly reports." },
    { label: "Quarterly", description: "Download completed quarterly reports." },
    { label: "Semi Annual", description: "Download completed semi-annual reports." }
  ];

  const statusReportTypes = [
    { label: "Rejected", description: "Download rejected reports.", styText: "text-red-900", styDes: "text-red-700", styBtn: "bg-red-200 text-red-700 hover:bg-red-300"},
    { label: "In Progress", description: "Download reports currently in progress.", styText: "text-blue-900", styDes: "text-blue-700", styBtn: "bg-blue-200 text-blue-700 hover:bg-blue-300" },
    { label: "Pending", description: "Download pending reports.", styText: "text-yellow-900", styDes: "text-yellow-700", styBtn: "bg-yellow-200 text-yellow-700 hover:bg-yellow-300" }
  ];

  const getDateRangeForType = (type) => {
    const now = new Date();
    let from;
    if (type === "Yearly") {
      from = new Date(now);
      from.setFullYear(from.getFullYear() - 1);
    } else if (type === "Quarterly") {
      from = new Date(now);
      from.setMonth(from.getMonth() - 3);
    } else if (type === "Semi Annual") {
      from = new Date(now);
      from.setMonth(from.getMonth() - 6);
    } else {
      from = new Date(0); // everything
    }
    return { from, to: now };
  };

  const handleDownload = async (type) => {
    try {
      setDownloadingType(type);

      const res = await axiosInstance.get(API_PATHS.TEACHER.GET_REPORTS);
      const reports = res.data?.data || [];

      if (!reports.length) {
        toast.error("No reports found to generate PDF.");
        return;
      }

      let filtered = reports;
      if (type === "All Complaints") {
        filtered = reports;
      } else if (["Yearly", "Quarterly", "Semi Annual"].includes(type)) {
        const { from, to } = getDateRangeForType(type);
        filtered = reports.filter((r) => {
          const d = new Date(r.date);
          return d >= from && d <= to && r.status === "Resolved";
        });
      } else {
        // Status-based downloads: Rejected / In Progress / Pending
        filtered = reports.filter((r) => r.status === type);
      }

      if (!filtered.length) {
        toast.error("No matching reports for this category.");
        return;
      }

      const teacherName = filtered[0]?.teacherName || "Teacher";
      const doc = new jsPDF();
      const lineHeight = 7;
      let y = 20;

      // Header
      doc.setFontSize(16);
      doc.text("Hostel Visit Report Summary", 20, y);
      y += lineHeight + 2;

      doc.setFontSize(12);
      doc.text(`Teacher: ${teacherName}`, 20, y); y += lineHeight;
      doc.text(`Category: ${type}`, 20, y); y += lineHeight;
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, y); y += lineHeight + 4;

      // Column headers
      doc.setFontSize(11);
      doc.text("Date", 10, y);
      doc.text("Hostel", 40, y);
      doc.text("Maintenance", 90, y);
      doc.text("Status", 150, y);
      y += lineHeight;

      doc.setLineWidth(0.1);
      doc.line(10, y, 200, y);
      y += 2;

      // Rows
      filtered.forEach((r) => {
        const dateStr = new Date(r.date).toLocaleDateString("en-GB");
        const hostel = r.hostelName || "";
        const maintenance = r.maintenanceRequired || "";
        const status = r.status || "";
        const complaints = r.complaints || "";

        if (y > 270) {
          doc.addPage();
          y = 20;
        }

        doc.setFontSize(10);
        doc.text(dateStr, 10, y);
        doc.text(doc.splitTextToSize(hostel, 40), 40, y);
        doc.text(doc.splitTextToSize(maintenance, 50), 90, y);
        doc.text(status, 150, y);
        y += lineHeight;

        const complaintLines = doc.splitTextToSize(`Complaint: ${complaints}`, 180);
        complaintLines.forEach((line) => {
          if (y > 280) {
            doc.addPage();
            y = 20;
          }
          doc.text(line, 10, y);
          y += lineHeight - 2;
        });
        y += 3;
      });

      const fileSuffix = type.replace(/\s+/g, "-").toLowerCase();
      const datePart = new Date().toISOString().slice(0, 10);
      doc.save(`report-${fileSuffix}-${datePart}.pdf`);
      toast.success("PDF downloaded successfully.");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to generate PDF.");
    } finally {
      setDownloadingType(null);
    }
  };


  return (
    <TeacherHeader>


      <div className='flex items-center justify-between'>
        <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'>
          <IoMdArrowRoundBack onClick={backToTeacherDash}/>
        </div>
        <div className='flex-1 text-center font-bold text-[#1F4B5E] text-[28px] md:text-[50px]'>
          Download Reports
        </div>
      </div>

      <div className='w-full mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6'>
        <div className='bg-white rounded-3xl shadow-lg border border-blue-100 p-4 md:p-6'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='bg-blue-100 text-blue-700 p-3 rounded-2xl'>
              <BiSolidSave className='text-[26px] md:text-[34px]' />
            </div>
            <div>
              <h2 className='text-[18px] md:text-[26px] font-bold text-[#1F4B5E]'>Completed Reports</h2>
              <p className='text-[12px] md:text-[15px] text-gray-600'>Download successful reports by category.</p>
            </div>
          </div>

          <div className='space-y-3'>
            {completedReportTypes.map((item) => (
              <div
                key={item.label}
                className='bg-blue-50 rounded-xl p-3 md:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'
              >
                <div>
                  <h3 className='text-[15px] md:text-[20px] font-semibold text-blue-900'>{item.label}</h3>
                  <p className='text-[12px] md:text-[14px] text-blue-700'>{item.description}</p>
                </div>
                <button
                  onClick={() => handleDownload(item.label)}
                  disabled={downloadingType === item.label}
                  className='bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 transition text-white text-[13px] md:text-[15px] px-4 py-2 rounded-lg cursor-pointer w-full sm:w-auto disabled:cursor-not-allowed'
                >
                  {downloadingType === item.label ? "Preparing..." : "Download"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className='bg-white rounded-3xl shadow-lg border border-red-100 p-4 md:p-6'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='bg-red-100 text-red-700 p-3 rounded-2xl'>
              <BiSolidSave className='text-[26px] md:text-[34px]' />
            </div>
            <div>
              <h2 className='text-[18px] md:text-[26px] font-bold text-[#1F4B5E]'>Other Status Reports</h2>
              <p className='text-[12px] md:text-[15px] text-gray-600'>Rejected, in-progress, and pending categories.</p>
            </div>
          </div>

          <div className='space-y-3'>
            {statusReportTypes.map((item) => (
              <div
                key={item.label}
                className='bg-red-50 rounded-xl p-3 md:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'
              >
                <div>
                  <h3 className={`text-[15px] md:text-[20px] font-semibold ${item.styText}`}>{item.label}</h3>
                  <p className={`text-[12px] md:text-[14px] ${item.styDes}`}>{item.description}</p>
                </div>
                <button
                  onClick={() => handleDownload(item.label)}
                  disabled={downloadingType === item.label}
                  className={`${item.styBtn} transition text-[13px] md:text-[15px] px-4 py-2 rounded-lg cursor-pointer w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  {downloadingType === item.label ? "Preparing..." : "Download"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='w-full mt-6'>
        <div className='bg-white rounded-3xl shadow-lg border border-slate-200 p-4 md:p-6'>
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div className='flex items-center gap-3'>
              <div className='bg-slate-100 text-slate-700 p-3 rounded-2xl'>
                <BiSolidSave className='text-[26px] md:text-[34px]' />
              </div>
              <div>
                <h2 className='text-[18px] md:text-[26px] font-bold text-[#1F4B5E]'>All Complaints</h2>
                <p className='text-[12px] md:text-[15px] text-gray-600'>
                  Download one PDF with every submitted complaint (all statuses and dates).
                </p>
              </div>
            </div>
            <button
              type='button'
              onClick={() => handleDownload("All Complaints")}
              disabled={downloadingType === "All Complaints"}
              className='bg-slate-700 hover:bg-slate-800 disabled:bg-slate-500 transition text-white text-[13px] md:text-[15px] px-5 py-2.5 rounded-lg cursor-pointer w-full sm:w-auto sm:shrink-0 disabled:cursor-not-allowed'
            >
              {downloadingType === "All Complaints" ? "Preparing..." : "Download PDF"}
            </button>
          </div>
        </div>
      </div>

      <div className='flex mt-10 justify-center md:hidden'>
        <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer' onClick={backToTeacherDash}>
          Go Back
        </button>
      </div>

</TeacherHeader>


   )
 }

 export default ReportTeacher
