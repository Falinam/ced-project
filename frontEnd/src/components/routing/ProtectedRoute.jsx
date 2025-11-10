import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Spinner from '../Spinner';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (user === undefined) return <Spinner />; // Loading state
  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;