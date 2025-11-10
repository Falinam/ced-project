import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Spinner from '../Spinner';

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (user === undefined) return <Spinner />; // Loading state
  return user && user.role === 'admin' ? children : <Navigate to="/admin-access" />;
};

export default AdminRoute;