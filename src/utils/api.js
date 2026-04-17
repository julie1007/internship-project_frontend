import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

// Bugs API
export const bugsAPI = {
  getAllBugs: () => api.get('/bugs'),
  getBugById: (id) => api.get(`/bugs/${id}`),
  getBugsByStatus: (status) => api.get(`/bugs/status/${status}`),
  createBug: (bugData) => api.post('/bugs', bugData),
  updateBug: (id, bugData) => api.put(`/bugs/${id}`, bugData),
  deleteBug: (id) => api.delete(`/bugs/${id}`),
  addComment: (id, commentData) => api.post(`/bugs/${id}/comments`, commentData),
};

export default api;