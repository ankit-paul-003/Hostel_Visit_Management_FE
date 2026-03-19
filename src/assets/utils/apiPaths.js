export const API_BASE_URL = "http://localhost:3000/api";

export const API_PATHS = {
    AUTH: {
        REGISTER: `${API_BASE_URL}/auth/register-teacher`,
        LOGIN: `${API_BASE_URL}/auth/login`,
        GET_USER:`${API_BASE_URL}/auth/me`,
        LOGOUT: `${API_BASE_URL}/auth/logout`,
        
    }
}