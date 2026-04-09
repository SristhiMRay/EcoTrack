import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Store the location they tried to access
  const redirectPath = location.pathname;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div style={{ fontSize: '18px', color: '#6dd5a7' }}>Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login, but save where they wanted to go
    sessionStorage.setItem('redirectAfterLogin', redirectPath);
    return <Navigate to="/login" replace />;
  }

  return children;
};
