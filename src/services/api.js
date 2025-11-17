import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api'
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (data) => API.post('/auth/login', data),
  profile: () => API.get('/auth/profile')
};

export const studentsApi = {
  getAll: () => API.get('/students'),
  add: (data) => API.post('/students', data),
  update: (id, data) => API.put(`/students/${id}`, data),
  remove: (id) => API.delete(`/students/${id}`)
};

export default API;



