export const API_BASE_URL = "http://localhost:3000/api";
export const IMAGE_BASE_URL = "http://localhost:3000";

export const API_PATHS = {
    AUTH: {
        REGISTER: `${API_BASE_URL}/auth/register-teacher`,
        LOGIN: `${API_BASE_URL}/auth/login`,
        GET_USER:`${API_BASE_URL}/auth/me`,
        LOGOUT: `${API_BASE_URL}/auth/logout`,
        
    },

    ADMIN: {
        CREATE_TEACHER: `${API_BASE_URL}/admin/create-teacher`,
        GET_ALL_TEACHERS: `${API_BASE_URL}/admin/all-teachers`,
        DELETE_TEACHER: `${API_BASE_URL}/admin/delete-teacher`,
        UPDATE_STATUS: `${API_BASE_URL}/admin/update-status`,
        // Forward contacts (admin CRUD)
        GET_FORWARD_CONTACTS: `${API_BASE_URL}/admin/forward-contacts`,
        CREATE_FORWARD_CONTACT: `${API_BASE_URL}/admin/forward-contacts`,
        UPDATE_FORWARD_CONTACT: `${API_BASE_URL}/admin/forward-contacts`,
        DELETE_FORWARD_CONTACT: `${API_BASE_URL}/admin/forward-contacts`,

        // Forward complaints (admin list + status update)
        GET_COMPLAINTS: `${API_BASE_URL}/admin/complaints`,
        UPDATE_COMPLAINT_STATUS: `${API_BASE_URL}/admin/complaints`,
        GET_TEACHER: `${API_BASE_URL}/admin/teacher`,
        UPDATE_TEACHER: `${API_BASE_URL}/admin/update-teacher`,
        CREATE_ADMIN: `${API_BASE_URL}/admin/create-admin`,
        GET_ALL_ADMIN: `${API_BASE_URL}/admin/all-admin`,
        DELETE_ADMIN: `${API_BASE_URL}/admin/delete-admin`,

    },

    TEACHER: {
        SUBMIT_REPORT: `${API_BASE_URL}/teacher/submit-report`,
        GET_REPORTS: `${API_BASE_URL}/teacher/reports`
    
    }
}