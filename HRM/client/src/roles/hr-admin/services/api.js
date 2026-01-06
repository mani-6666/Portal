// This file is a placeholder for future backend API integration
// Currently disabled to avoid axios dependency errors
// Uncomment and install axios when you're ready to integrate with a backend

/*
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
*/

// eslint-disable-next-line
// Mock API endpoints (will be replaced with axios calls when backend is ready)
export const employeeAPI = {
  getAll: () => Promise.resolve({ data: [] }),
  getById: () => Promise.resolve({ data: {} }),
  create: (data) => Promise.resolve({ data }),
  update: () => Promise.resolve({}),
  delete: () => Promise.resolve({}),
  search: () => Promise.resolve({ data: [] }),
};

export const departmentAPI = {
  getAll: () => Promise.resolve({ data: [] }),
  getById: () => Promise.resolve({ data: {} }),
  create: (data) => Promise.resolve({ data }),
  update: () => Promise.resolve({}),
  delete: () => Promise.resolve({}),
};

export const attendanceAPI = {
  getAll: () => Promise.resolve({ data: [] }),
  getByDate: () => Promise.resolve({ data: [] }),
  markAttendance: (data) => Promise.resolve({ data }),
  getReport: () => Promise.resolve({ data: [] }),
};

export const leaveAPI = {
  getAll: () => Promise.resolve({ data: [] }),
  getById: () => Promise.resolve({ data: {} }),
  request: (data) => Promise.resolve({ data }),
  approve: () => Promise.resolve({}),
  reject: () => Promise.resolve({}),
  getByEmployee: () => Promise.resolve({ data: [] }),
};

export const payrollAPI = {
  getAll: () => Promise.resolve({ data: [] }),
  getById: () => Promise.resolve({ data: {} }),
  generate: (data) => Promise.resolve({ data }),
  process: () => Promise.resolve({}),
  getByEmployee: () => Promise.resolve({ data: [] }),
};

export const dashboardAPI = {
  getStats: () => Promise.resolve({ data: {} }),
  getAttendanceChart: () => Promise.resolve({ data: [] }),
  getJoinersChart: () => Promise.resolve({ data: [] }),
};

export const authAPI = {
  login: () => Promise.resolve({ data: {} }),
  logout: () => {
    localStorage.removeItem('authToken');
    return Promise.resolve({});
  },
  getProfile: () => Promise.resolve({ data: {} }),
};

// When ready to integrate backend:
// 1. npm install axios
// 2. Uncomment the axios code above
// 3. Replace mock functions with actual axios API calls
// 4. Set REACT_APP_USE_API=true in .env

export default {};

