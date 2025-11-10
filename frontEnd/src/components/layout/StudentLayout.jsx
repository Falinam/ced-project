import React, { useContext } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const StudentLayout = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="layout">
      <aside className="sidebar d-none d-md-block">
        <div className="p-3">
          <h2 className="h4 mb-3">CED Platform</h2>
          <nav className="sidebar-nav nav flex-column gap-2">
            <NavLink className="nav-link" to="/dashboard">Events</NavLink>
            <NavLink className="nav-link" to="/submit-idea">Submit Idea</NavLink>
          </nav>
        </div>
      </aside>
      <div className="main-content">
        <header className="top-header">
          <div className="header-content">
            <div className="user-info">
              <div className="user-avatar">👤</div>
              <div className="user-details">
                <span className="welcome-text">Welcome back,</span>
                <span className="username">{user?.userId}</span>
              </div>
            </div>
            <div className="header-actions">
              <Link to="/profile" className="profile-link">
                <span className="profile-icon">👤</span>
                My Profile
              </Link>
              <button onClick={logout} className="logout-btn">
                <span className="logout-icon">🚪</span>
                LOGOUT
              </button>
            </div>
          </div>
        </header>
        <main className="content-area container-fluid py-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;