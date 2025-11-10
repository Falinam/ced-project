import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="not-found-page d-flex align-items-center justify-content-center">
    <div className="not-found-card text-center">
      <div className="nf-emoji">🧭</div>
      <h1 className="nf-title">Lost your way?</h1>
      <p className="nf-subtitle">This page doesn't exist or was moved.</p>
      <div className="d-flex gap-2 justify-content-center mt-3">
        <Link className="btn btn-primary" to="/login">Go to Login</Link>
        <Link className="btn btn-outline-secondary" to="/">Back to Home</Link>
      </div>
    </div>
  </div>
);

export default NotFoundPage;