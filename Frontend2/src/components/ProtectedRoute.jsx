import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authstore';


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuthStore();
  
  if (isLoading) {
    return (
      <div className="loading-portal">
        <div className="portal-loader">
          <div className="rick-loader">🛸</div>
          <p>Opening portal...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }
  
  return children;
};

export default ProtectedRoute;
