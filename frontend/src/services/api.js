import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Automatically attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser    = (data) => api.post('/auth/login', data);
export const getMe        = ()     => api.get('/auth/me');

// Fingerprint & Vote
export const verifyFingerprint = () => api.post('/fingerprint', {});
export const getCandidates     = () => api.get('/candidates');
export const castVote          = (candidate) => api.post('/vote', { candidate });

// Admin
export const getAdminResults = () => api.get('/admin/results');

export default api;
