import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
});

// Add this line to log the complete URL for debugging
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  console.log('API Request:', config.method?.toUpperCase(), config.baseURL + config.url);
  return config;
});

// Response interceptor to normalize errors
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const data = error.response?.data;
    let userMessage = 'Request failed';
    if (typeof data === 'string') userMessage = data;
    else if (data?.message) userMessage = data.message;
    else if (data?.error) userMessage = data.error;
    else if (error.message) userMessage = error.message;

    // If unauthorized, clear stale credentials
    if (status === 401) {
      try { localStorage.removeItem('user'); } catch (_) {}
    }

    console.error('API Error:', status, error.config?.url, userMessage);
    // Attach normalized message so callers can toast consistently
    error.userMessage = userMessage;
    return Promise.reject(error);
  }
);

export default api;