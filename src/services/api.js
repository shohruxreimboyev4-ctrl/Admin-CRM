import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔹 Request interceptor — TOKEN QO‘SHISH
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔹 Response interceptor — TOKEN YAROQSIZ BO‘LSA LOGOUT
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// 🔹 LOGIN API
export const signIn = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/sign-in`, {
    email,
    password,
  });

  return response.data;
};

// 🔹 GET ALL MANAGERS API
export const getAllManagers = async () => {
  // use the configured `api` instance so request interceptor adds the auth token
  const response = await api.get(`/staff/all-managers`);
  return response.data;
};

// 🔹 GET ALL ADMINS API
export const getAllAdmins = async () => {
  const response = await api.get(`/staff/all-admins`);
  return response.data;
};

// 🔹 GET ALL STUDENTS API (supports optional search/status params)
export const getAllStudents = async ({ search, status } = {}) => {
  const params = {};
  if (search) params.search = search;
  if (status) params.status = status;
  const response = await api.get(`/student/get-all-students`, { params });
  return response.data;
};

// 🔹 GET ALL TEACHERS API
export const getAllTeachers = async () => {
  const response = await api.get(`/teacher/get-all-teachers`);
  return response.data;
};

// 🔹 GET ALL GROUPS API (supports optional search)
export const getAllGroups = async ({ search } = {}) => {
  const params = {};
  if (search) params.search = search;
  const response = await api.get(`/group/get-all-group`, { params });
  return response.data;
};

// 🔹 GET COURSES API (supports is_freeze query)
export const getCourses = async ({ is_freeze } = {}) => {
  const params = {};
  if (typeof is_freeze !== "undefined") params.is_freeze = is_freeze;
  const response = await api.get(`/course/get-courses`, { params });
  return response.data;
};

export default api;
