import axios from 'axios';

// Update this with your actual backend IP
const API_BASE_URL = 'http://10.150.250.241:5000/api/auth';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const signup = (userData) => {
  return api.post('/signup', userData);
};

export const login = (userData) => {
  return api.post('/login', userData);
};

export default api;