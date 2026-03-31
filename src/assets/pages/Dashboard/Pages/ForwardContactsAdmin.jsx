import React, { useEffect, useState } from 'react';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { AdminHeader } from '../../../componants/AdminHeader';
import { API_PATHS } from '../../../utils/apiPaths';
import axiosInstance from '../../../utils/axiosInstance';
import toast from 'react-hot-toast';

// Teacher form stores maintenanceRequired as "Electricity" / "Water" / "Other".
// We show nicer category labels in admin UI and keep matching consistent in ForwardComplaints.
const CATEGORY_OPTIONS = ["Electric Repairing", "Water Supply", "Other"];

const ForwardContactsAdmin = () => {
  const navigate = useNavigate();

  const backToAdminDash = () => {
    navigate(-1);
  };

  const [loading, setLoading] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    mainCategory: "Electric Repairing",
    contactPerson: "",
    contactNumber: "",
    contactRole: ""
  });
  const [editingId, setEditingId] = useState(null);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.ADMIN.GET_FORWARD_CONTACTS);
      setContacts(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch contacts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const resetForm = () => {
    setFormData({
      mainCategory: "Electric Repairing",
      contactPerson: "",
      contactNumber: "",
      contactRole: ""
    });
    setEditingId(null);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.mainCategory || !formData.contactPerson || !formData.contactNumber || !formData.contactRole) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        await axiosInstance.put(`${API_PATHS.ADMIN.UPDATE_FORWARD_CONTACT}/${editingId}`, formData);
        toast.success("Contact updated successfully.");
      } else {
        await axiosInstance.post(API_PATHS.ADMIN.CREATE_FORWARD_CONTACT, formData);
        toast.success("Contact added successfully.");
      }

      resetForm();
      await fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (c) => {
    setEditingId(c._id);
    setFormData({
      mainCategory: c.mainCategory || "",
      contactPerson: c.contactPerson || "",
      contactNumber: c.contactNumber || "",
      contactRole: c.contactRole || ""
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      setLoading(true);
      await axiosInstance.delete(`${API_PATHS.ADMIN.DELETE_FORWARD_CONTACT}/${id}`);
      toast.success("Contact deleted successfully.");
      if (editingId === id) resetForm();
      await fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete contact.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminHeader>
      <div className="flex items-center justify-between">
        <div className="shadow-[0_4px_6px_-1px_rgba(0,0,0,0.2)] rounded-md cursor-pointer text-[30px] md:text-[60px]">
          <IoMdArrowRoundBack onClick={backToAdminDash} />
        </div>
        <div className="flex-1 text-center font-bold text-[#1F4B5E] text-[28px] md:text-[50px]">
          Forward Contacts
        </div>
      </div>

      <div className="w-full mt-5 flex justify-center">
        <div className="w-[92%] md:w-[90%] bg-gray-200 rounded-[20px] shadow-xl p-4 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 place-items-center">
              <div className="flex flex-col items-start w-full">
                <label className="text-[18px] md:text-[22px] font-semibold mb-2">Main Category</label>
                <select
                  name="mainCategory"
                  value={formData.mainCategory}
                  onChange={handleChange}
                  className="bg-gray-400 rounded-[15px] w-[100%] py-2 px-5 text-[18px] outline-none"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col items-start w-full">
                <label className="text-[18px] md:text-[22px] font-semibold mb-2">Contact Role</label>
                <input
                  type="text"
                  name="contactRole"
                  value={formData.contactRole}
                  onChange={handleChange}
                  placeholder="e.g. Electric Technician"
                  className="bg-gray-400 rounded-[15px] w-[100%] py-2 px-5 text-[18px] outline-none"
                />
              </div>

              <div className="flex flex-col items-start w-full">
                <label className="text-[18px] md:text-[22px] font-semibold mb-2">Contact Person</label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="e.g. Anik Electric Services"
                  className="bg-gray-400 rounded-[15px] w-[100%] py-2 px-5 text-[18px] outline-none"
                />
              </div>

              <div className="flex flex-col items-start w-full">
                <label className="text-[18px] md:text-[22px] font-semibold mb-2">Contact Number</label>
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="e.g. +8801xxxxxxxxx"
                  className="bg-gray-400 rounded-[15px] w-[100%] py-2 px-5 text-[18px] outline-none"
                />
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 hover:bg-blue-800 text-white text-[20px] font-semibold px-8 py-2 rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editingId ? "Update" : "Add"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="ml-3 bg-gray-500 hover:bg-gray-600 text-white text-[20px] font-semibold px-6 py-2 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="w-full mt-6 flex justify-center">
        <div className="w-[92%] md:w-[90%] bg-white rounded-[20px] shadow-xl p-4 md:p-6">
          <div className="text-center text-[20px] md:text-[24px] font-semibold text-[#1F4B5E]">
            Saved Contacts
          </div>

          {loading && (
            <div className="text-center text-gray-600 py-6">Loading...</div>
          )}

          {!loading && contacts.length === 0 && (
            <div className="text-center text-gray-600 py-6">No contacts added yet.</div>
          )}

          {!loading && contacts.length > 0 && (
            <div className="mt-4">
              <div className="hidden md:grid grid-cols-5 font-semibold border-b pb-2 text-[16px] text-[#1F4B5E]">
                <span>Category</span>
                <span>Person</span>
                <span>Number</span>
                <span>Role</span>
                <span className="text-right">Action</span>
              </div>

              <div className="space-y-3 mt-3">
                {contacts.map((c) => (
                  <div
                    key={c._id}
                    className="bg-gray-50 border border-gray-200 rounded-xl p-3 md:p-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
                      <div>
                        <p className="md:hidden text-[12px] text-gray-500 mb-1">Category</p>
                        <p className="font-semibold text-[14px] md:text-[16px]">{c.mainCategory}</p>
                      </div>
                      <div>
                        <p className="md:hidden text-[12px] text-gray-500 mb-1">Person</p>
                        <p className="text-[13px] md:text-[15px]">{c.contactPerson}</p>
                      </div>
                      <div>
                        <p className="md:hidden text-[12px] text-gray-500 mb-1">Number</p>
                        <p className="text-[13px] md:text-[15px]">{c.contactNumber}</p>
                      </div>
                      <div>
                        <p className="md:hidden text-[12px] text-gray-500 mb-1">Role</p>
                        <p className="text-[13px] md:text-[15px]">{c.contactRole}</p>
                      </div>
                      <div className="flex justify-end gap-2 md:justify-end">
                        <button
                          type="button"
                          onClick={() => handleEdit(c)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white text-[12px] md:text-[14px] px-3 py-1 rounded-md cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c._id)}
                          className="bg-red-600 hover:bg-red-700 text-white text-[12px] md:text-[14px] px-3 py-1 rounded-md cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex mt-10 justify-center md:hidden">
        <button className="bg-gray-400 rounded-md text-[20px] px-3 py-1 cursor-pointer" onClick={backToAdminDash}>
          Go Back
        </button>
      </div>
    </AdminHeader>
  );
};

export default ForwardContactsAdmin;

