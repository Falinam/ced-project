import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const { adminLogin } = useContext(AuthContext);
  
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    adminLogin(formData);
  };

  return (
    <div className="auth-page d-flex align-items-center justify-content-center py-4">
      <div className="form-container shadow-sm w-100" style={{maxWidth: 420}}>
        <div className="auth-header text-center mb-3">
          <div className="auth-icon display-6">👑</div>
          <h2 className="h3">Admin Access</h2>
          <p className="text-muted">Secure admin panel login</p>
        </div>
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" type="text" name="username" value={formData.username} onChange={onChange} placeholder="Enter admin username" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" name="password" value={formData.password} onChange={onChange} placeholder="Enter admin password" required />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Access Admin
          </button>
        </form>
        <div className="auth-footer mt-3 text-center">
          <p className="mb-0">
            <Link to="/login" className="auth-link">← Back to Student Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;