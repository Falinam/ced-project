import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser && storedUser.token) {
      const decodedToken = jwtDecode(storedUser.token);
      if (decodedToken.exp * 1000 < Date.now()) {
        logout();
      } else {
        setUser(storedUser);
      }
    }
  }, []);

  const register = async (userData) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      toast.success(data.message);
      return { success: true, data };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return { success: false };
    }
  };

  const verifyOtp = async (otpData) => {
    try {
      const { data } = await api.post('/auth/verify-otp', otpData);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      toast.success('Account verified successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'OTP verification failed');
    }
  };

  const login = async (loginData) => {
    try {
      const { data } = await api.post('/auth/login', loginData);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      toast.success('Logged in successfully!');
      if (data.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  const adminLogin = async (credentials) => {
    try {
      const { data } = await api.post('/auth/admin-access', credentials);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      toast.success('Admin login successful!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin login failed');
    }
  };

  const logout = () => {
    const currentUser = user || JSON.parse(localStorage.getItem('user'));
    localStorage.removeItem('user');
    setUser(null);
    if (currentUser && currentUser.role === 'admin') {
      navigate('/admin/login');
    } else {
      navigate('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user, register, verifyOtp, login, adminLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;