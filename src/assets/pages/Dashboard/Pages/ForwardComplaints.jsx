import React, { useEffect, useMemo, useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { AdminHeader } from '../../../componants/AdminHeader';
import { LuInfo } from "react-icons/lu";
import axiosInstance from '../../../utils/axiosInstance';
import { API_PATHS } from '../../../utils/apiPaths';
import toast from 'react-hot-toast';

const ForwardComplaints = () => {
  const navigate = useNavigate();

  const backToAdminDash = () => {
    navigate(-1)
  }


  const [complaints, setComplaints] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [contactComplaint, setContactComplaint] = useState(null);

  const statusCounts = useMemo(() => {
    const initial = { Pending: 0, "In Progress": 0, Resolved: 0, Rejected: 0 };
    complaints.forEach((item) => {
      initial[item.status] = (initial[item.status] || 0) + 1;
    });
    return initial;
  }, [complaints]);

  const updateComplaintStatus = async (id, newStatus) => {
    try {
      setLoading(true);
      await axiosInstance.put(`${API_PATHS.ADMIN.UPDATE_COMPLAINT_STATUS}/${id}/status`, { status: newStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
      toast.success("Status updated successfully.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === "Resolved") return "bg-green-100 text-green-700";
    if (status === "Pending") return "bg-yellow-100 text-yellow-700";
    if (status === "In Progress") return "bg-blue-100 text-blue-700";
    if (status === "Rejected") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [complaintsRes, contactsRes] = await Promise.all([
        axiosInstance.get(API_PATHS.ADMIN.GET_COMPLAINTS),
        axiosInstance.get(API_PATHS.ADMIN.GET_FORWARD_CONTACTS)
      ]);

      const rawComplaints = complaintsRes.data.data || [];
      // Normalize to match existing UI fields.
      const normalizedComplaints = rawComplaints.map((c) => {
        const maintenance = c.maintenanceRequired ?? "";
        const mappedCategory =
          c.mainCategory ??
          (maintenance === "Electricity"
            ? "Electric Repairing"
            : maintenance === "Water"
              ? "Water Supply"
              : maintenance);

        return {
          ...c,
          mainCategory: mappedCategory ?? "",
          complaintText: c.complaintText ?? c.complaints ?? "",
          generalComments: c.generalComments ?? ""
        };
      });

      setComplaints(normalizedComplaints);
      setContacts(contactsRes.data.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load complaints.");
      toast.error(err?.response?.data?.message || "Failed to load complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <AdminHeader>
      <div className='flex items-center justify-between'>
        <div className='shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]'>
          <IoMdArrowRoundBack onClick={backToAdminDash}/>
        </div>
        <div className='flex-1 text-center font-bold text-[#1F4B5E] text-[28px] md:text-[50px]'>Forward Complaints</div>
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
          <span>Main Category</span>
          <span>Teacher Name</span>
          <span>Status</span>
          <span className='text-right'>Actions</span>
        </div>

        <div className='space-y-3 mt-3'>
          {loading && complaints.length === 0 && (
            <div className="text-center text-gray-600 py-6">Loading complaints...</div>
          )}

          {error && !loading && (
            <div className="text-center text-red-600 py-6">{error}</div>
          )}

          {!loading && !error && complaints.length === 0 && (
            <div className="text-center text-gray-600 py-6">No complaints found.</div>
          )}

          {complaints.map((item) => (
            <div key={item._id} className='bg-white rounded-xl p-3 md:p-4 border border-gray-200 shadow-sm'>
              <div className='grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-[13px] md:text-[16px]'>
                <div>
                  <p className='md:hidden text-[11px] text-gray-500 mb-1'>Date</p>
                  <span>{new Date(item.date).toLocaleDateString("en-GB")}</span>
                </div>
                <div>
                  <p className='md:hidden text-[11px] text-gray-500 mb-1'>Main Category</p>
                  <span>{item.mainCategory}</span>
                </div>
                <div>
                  <p className='md:hidden text-[11px] text-gray-500 mb-1'>Teacher Name</p>
                  <span>{item.teacherName}</span>
                </div>
                <div>
                  <p className='md:hidden text-[11px] text-gray-500 mb-1'>Status</p>
                  <div className='flex flex-col sm:flex-row sm:items-center gap-2'>
                    <span className={`px-2 py-1 rounded-full text-[11px] md:text-[13px] w-fit ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                    <select
                      value={item.status}
                      onChange={(e) => updateComplaintStatus(item._id, e.target.value)}
                      className='border rounded-md px-2 py-1 text-[12px] md:text-[13px] w-full sm:w-auto'
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                </div>
                <div className='flex md:justify-end gap-2'>
                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className='bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-[12px] md:text-[14px] cursor-pointer'
                  >
                    Details
                  </button>
                  <button
                    onClick={() => setContactComplaint(item)}
                    className='bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md text-[12px] md:text-[14px] cursor-pointer flex items-center gap-1'
                  >
                    <LuInfo /> More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='flex mt-10 justify-center md:hidden'>
        <button className='bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer' onClick={backToAdminDash}>
          Go Back
        </button>
      </div>

      {selectedComplaint && (
        <ComplaintDetailsModal
          complaint={selectedComplaint}
          handleClose={() => setSelectedComplaint(null)}
          getStatusColor={getStatusColor}
        />
      )}

      {contactComplaint && (
        <ContactDetailsModal
          complaint={contactComplaint}
          contact={contacts.find((c) => c.mainCategory === contactComplaint.mainCategory)}
          handleClose={() => setContactComplaint(null)}
          updateComplaintStatus={updateComplaintStatus}
        />
      )}
    </AdminHeader>
  )
}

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

const ComplaintDetailsModal = ({ complaint, handleClose, getStatusColor }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-5 md:p-6 max-h-[90vh] overflow-y-auto">
        <div className='flex items-center justify-between mb-4'>
          <h2 className='font-bold text-[20px] md:text-[24px] text-[#1F4B5E]'>Complaint Details</h2>
          <button onClick={handleClose} className='text-[24px] text-gray-500 hover:text-red-500 cursor-pointer'>✕</button>
        </div>

        <div className='space-y-3 text-[14px] md:text-[16px]'>
          <p><span className='font-semibold'>Date:</span> {new Date(complaint.date).toLocaleDateString("en-GB")}</p>
          <p><span className='font-semibold'>Main Category:</span> {complaint.mainCategory}</p>
          <p><span className='font-semibold'>Teacher Name:</span> {complaint.teacherName}</p>
          <p><span className='font-semibold'>Subordinate Teacher:</span> {complaint.subordinateTeacher}</p>
          <p><span className='font-semibold'>Hostel Name:</span> {complaint.hostelName}</p>
          <div>
            <span className='font-semibold'>Status: </span>
            <span className={`px-2 py-1 rounded-full text-[12px] md:text-[13px] ${getStatusColor(complaint.status)}`}>
              {complaint.status}
            </span>
          </div>

          <div>
            <p className='font-semibold mb-1'>Complaint Details:</p>
            <p className='bg-red-50 text-red-700 rounded-lg p-3'>{complaint.complaintText}</p>
          </div>

          <div>
            <p className='font-semibold mb-1'>General Comments:</p>
            <p className='bg-gray-100 rounded-lg p-3 text-gray-700'>{complaint.generalComments}</p>
          </div>
        </div>

        <div className='text-center mt-5'>
          <button
            onClick={handleClose}
            className='bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg cursor-pointer'
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const ContactDetailsModal = ({ complaint, contact, handleClose, updateComplaintStatus }) => {
  const [statusToSet, setStatusToSet] = useState(complaint?.status || "Pending");

  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-5 md:p-6">
        <div className='flex items-center justify-between mb-4'>
          <h2 className='font-bold text-[20px] md:text-[24px] text-[#1F4B5E]'>Forward Contact Details</h2>
          <button onClick={handleClose} className='text-[24px] text-gray-500 hover:text-red-500 cursor-pointer'>✕</button>
        </div>

        <div className='space-y-3 text-[14px] md:text-[16px]'>
          <p><span className='font-semibold'>Complaint Category:</span> {complaint.mainCategory}</p>
          {contact ? (
            <>
              <p><span className='font-semibold'>Contact Person:</span> {contact.contactPerson}</p>
              <p><span className='font-semibold'>Role:</span> {contact.contactRole}</p>
              <p><span className='font-semibold'>Phone Number:</span> {contact.contactNumber}</p>
            </>
          ) : (
            <p className="bg-yellow-50 text-yellow-800 p-3 rounded-lg border border-yellow-200">
              No contact details found for this category. Add it from `Forward Contacts`.
            </p>
          )}
          <p className='text-[12px] md:text-[14px] text-gray-600 bg-gray-100 p-3 rounded-lg'>
            Issue to fix: {complaint.complaintText}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-3">
            <p className="font-semibold text-[#1F4B5E] whitespace-nowrap">Update Status</p>
            <select
              value={statusToSet}
              onChange={(e) => setStatusToSet(e.target.value)}
              className="border rounded-md px-3 py-2 w-full"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className='text-center'>
            <button
              onClick={async () => {
                await updateComplaintStatus(complaint._id, statusToSet);
                handleClose();
              }}
              className='bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg cursor-pointer w-full'
            >
              Forward + Update
            </button>
          </div>

          <div className='text-center'>
            <button
              onClick={handleClose}
              className='bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg cursor-pointer w-full'
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForwardComplaints;