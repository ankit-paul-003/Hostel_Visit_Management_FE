import React, { useState, useEffect } from 'react'
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { MdCloudUpload } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { TeacherHeader } from '../../../componants/TeacherHeader';
import toast from 'react-hot-toast';
import { API_PATHS } from '../../../utils/apiPaths';
import axiosInstance from '../../../utils/axiosInstance';


const FillHostelVisit = () => {
    const navigate = useNavigate();

    const [teacherName, setTeacherName] = useState("User");
    const [images, setImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        date: '',
        hostelName: 'Rajasthan House',
        otherHostelName: '',
        subordinateTeacher: '',
        generalComments: '',
        maintenanceRequired: 'Electricity',
        otherMaintenance: '',
        complaints: ''
    });

    // Automatically fetch logged-in teacher's name
    useEffect(() => {
        try {
            const raw = localStorage.getItem("user");
            if (raw) {
                const parsed = JSON.parse(raw);
                setTeacherName(typeof parsed === "string" && parsed.trim() ? parsed : parsed.name || "Teacher");
            }
        } catch {
            setTeacherName(localStorage.getItem("user") || "Teacher");
        }
    }, []);

    const backToTeacherDash = ()=> {
        navigate(-1)
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (images.length + files.length > 3) {
            toast.error("You can only upload up to 3 images.");
            return;
        }
        const newImages = [...images, ...files].slice(0, 3);
        setImages(newImages);

        // Image preview URLs
        const newPreviews = newImages.map(file => URL.createObjectURL(file));
        setImagePreviews(newPreviews);
    };

    const removeImage = (index) => {
        const newImages = images.filter((_, i) => i !== index);
        const newPreviews = imagePreviews.filter((_, i) => i !== index);
        setImages(newImages);
        setImagePreviews(newPreviews);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.date) return toast.error("Please select a date.");
        
        setIsSubmitting(true);
        try {
            const submitData = new FormData();
            submitData.append('date', formData.date);
            submitData.append('hostelName', formData.hostelName === 'Other' ? formData.otherHostelName : formData.hostelName);
            submitData.append('subordinateTeacher', formData.subordinateTeacher);
            submitData.append('generalComments', formData.generalComments);
            submitData.append('maintenanceRequired', formData.maintenanceRequired === 'Other' ? formData.otherMaintenance : formData.maintenanceRequired);
            submitData.append('complaints', formData.complaints);
            
            images.forEach((img) => {
                submitData.append('images', img);
            });

            // Example API Call (Uncomment and replace API path with your actual endpoint)
           
            await axiosInstance.post(API_PATHS.TEACHER.SUBMIT_REPORT, submitData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            
            toast.success("Visit report submitted successfully!");
            navigate("/teacher-dashboard");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to submit report.");
        } finally {
            setIsSubmitting(false);
        }
    };

  const inputBaseClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] md:text-[17px] outline-none focus:ring-2 focus:ring-blue-300";
  const labelClass = "text-[14px] md:text-[18px] font-semibold text-[#1F4B5E] mb-1";

  return (
    <TeacherHeader>


    <div className=' flex items-center justify-between'>
            <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px] hidden md:inline'><IoMdArrowRoundBack onClick={backToTeacherDash}/></div>
            <div className='flex-1 text-center font-bold text-[#1F4B5E] md:text-[50px]'>Fill Hostel Visit Report Form</div>
    </div>


    <div className='w-full flex justify-center mt-6 md:mt-10'>
      <div className='w-full md:w-[92%] bg-slate-100 rounded-2xl shadow-xl p-4 md:p-8 border border-slate-200'>
        <form onSubmit={handleSubmit} className='space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
            <div className='flex flex-col w-full'>
              <label className={labelClass}>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={inputBaseClass}
              />
            </div>

            <div className='flex flex-col w-full'>
              <label className={labelClass}>Hostel Name</label>
              <select
                name="hostelName"
                value={formData.hostelName}
                onChange={handleChange}
                className={inputBaseClass}
              >
                <option value="Rajasthan House">Rajasthan House</option>
                <option value="Hariyana House">Hariyana House</option>
                <option value="Punjab House">Punjab House</option>
                <option value="Other">Other</option>
              </select>
              {formData.hostelName === "Other" && (
                <input
                  type="text"
                  name="otherHostelName"
                  value={formData.otherHostelName}
                  onChange={handleChange}
                  placeholder='Enter hostel name'
                  className={`${inputBaseClass} mt-2`}
                />
              )}
            </div>

            <div className='flex flex-col w-full'>
              <label className={labelClass}>Teacher Name</label>
              <input
                type="text"
                value={teacherName}
                readOnly
                className={`${inputBaseClass} bg-slate-200 text-slate-600 cursor-not-allowed`}
              />
            </div>

            <div className='flex flex-col w-full'>
              <label className={labelClass}>Subordinate Teacher Name</label>
              <input
                type="text"
                name="subordinateTeacher"
                value={formData.subordinateTeacher}
                onChange={handleChange}
                placeholder='E.g. John Doe'
                className={inputBaseClass}
              />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
            <div className='flex flex-col w-full'>
              <label className={labelClass}>Maintenance Required</label>
              <select
                name="maintenanceRequired"
                value={formData.maintenanceRequired}
                onChange={handleChange}
                className={inputBaseClass}
              >
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
                <option value="Other">Other</option>
              </select>
              {formData.maintenanceRequired === "Other" && (
                <input
                  type="text"
                  name="otherMaintenance"
                  value={formData.otherMaintenance}
                  onChange={handleChange}
                  placeholder='Please specify maintenance required'
                  className={`${inputBaseClass} mt-2`}
                />
              )}
            </div>

            <div className='flex flex-col w-full'>
              <label className={labelClass}>Complaints</label>
              <textarea
                name="complaints"
                value={formData.complaints}
                onChange={handleChange}
                placeholder='Note down any complaints...'
                className={`${inputBaseClass} min-h-[120px] resize-y`}
              />
            </div>
          </div>

          <div className='flex flex-col w-full'>
            <label className={labelClass}>General Comments</label>
            <textarea
              name="generalComments"
              value={formData.generalComments}
              onChange={handleChange}
              placeholder='Write your comments here...'
              className={`${inputBaseClass} min-h-[120px] resize-y`}
            />
          </div>

          <div className='w-full rounded-xl border border-dashed border-blue-300 bg-blue-50/60 p-4'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
              <div>
                <p className='text-[15px] md:text-[18px] font-semibold text-[#1F4B5E]'>Upload Images</p>
                <p className='text-[12px] md:text-[14px] text-slate-600'>Maximum 3 images</p>
              </div>
              <div className='flex items-center gap-3'>
                <label htmlFor="file-upload" className='bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2 cursor-pointer flex items-center gap-2 transition'>
                  Upload <MdCloudUpload size={22} />
                </label>
                <input id="file-upload" type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
                <span className='text-slate-700 font-medium text-[13px] md:text-[14px]'>{images.length}/3</span>
              </div>
            </div>

            {imagePreviews.length > 0 && (
              <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-4'>
                {imagePreviews.map((src, index) => (
                  <div key={index} className='relative w-full aspect-square border border-slate-300 rounded-lg overflow-hidden bg-white'>
                    <img src={src} alt={`preview-${index}`} className='w-full h-full object-cover' />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className='absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 leading-none shadow-md hover:bg-red-600 cursor-pointer'
                    >
                      <RxCross1 size={12} strokeWidth={1} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className='flex justify-center pt-2'>
            <button
              disabled={isSubmitting}
              type="submit"
              className='bg-blue-700 hover:bg-blue-800 text-white rounded-full px-7 py-2.5 md:px-10 md:py-3 cursor-pointer text-[18px] md:text-[24px] font-bold transition disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </form>

        <div className='flex mt-8 justify-center md:hidden'>
          <button className='bg-gray-400 rounded-md text-[18px] px-3 py-1 cursor-pointer' onClick={backToTeacherDash}>
            Go Back
          </button>
        </div>
      </div>
    </div>


    


    </TeacherHeader>
  )
}

export default FillHostelVisit