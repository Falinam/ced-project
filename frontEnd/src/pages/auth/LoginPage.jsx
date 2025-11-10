import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({ loginId: '', password: '' });
  const { login } = useContext(AuthContext);
  const { loginId, password } = formData;
  
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    login({ loginId, password });
  };

  return (
    <div className="auth-page d-flex align-items-center justify-content-center py-4">
      <div className="form-container shadow-sm w-100" style={{maxWidth: 420}}>
        <div className="auth-header text-center mb-3">
          <div className="auth-icon">🎓</div>
          <h2>Student Login</h2>
          <p>Welcome back! Please sign in to continue</p>
        </div>
        <form onSubmit={onSubmit} className="needs-validation" noValidate>
          <div className="mb-4">
            <label className="form-label">📧 EMAIL OR USER ID</label>
            <input className="form-control" type="text" name="loginId" value={loginId} onChange={onChange} placeholder="Enter your email or user ID" required />
          </div>
          <div className="mb-4">
            <label className="form-label">🔒 PASSWORD</label>
            <input className="form-control" type="password" name="password" value={password} onChange={onChange} placeholder="Enter your password" required />
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">
            👤 LOGIN
          </button>
        </form>
        <div className="auth-footer mt-3 text-center">
          <p className="mb-1">
            Don't have an account? <Link to="/register" className="auth-link">Create Account</Link>
          </p>
          <p className="admin-link mb-0">
            <Link to="/admin/login" className="auth-link">Admin Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;