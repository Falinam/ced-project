import React, { useContext } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const AdminLayout = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="layout">
      <aside className="sidebar d-none d-md-block">
        <div className="p-3">
          {/* ADMIN ID DISPLAY - MOVED TO THE VERY TOP OF THE SIDEBAR */}
          <span className="fw-semibold admin-id-at-top">
            Admin: {user?.userId}
          </span>
          
          <h2 className="h4 mb-3">Admin Panel</h2>
          <nav className="sidebar-nav nav flex-column gap-2">
            <NavLink className="nav-link" to="/admin/dashboard">Dashboard</NavLink>
            <NavLink className="nav-link" to="/admin/manage-events">Manage Events</NavLink>
            <NavLink className="nav-link" to="/admin/add-event">Add Event</NavLink>
          </nav>
        </div>
      </aside>
      <div className="main-content">
        {/* NEW TOP NAVBAR FOR LOGOUT BUTTON ONLY */}
        <nav className="top-main-content-navbar bg-white border-bottom sticky-top">
          <div className="d-flex justify-content-end align-items-center h-100 w-100 px-3">
            <button onClick={logout} className="logout-top-btn">
              LOGOUT
            </button>
          </div>
        </nav>
        
        <main className="content-area container-fluid py-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;