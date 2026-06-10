import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // ✅ added /api here
});

// This automatically adds token to EVERY request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;