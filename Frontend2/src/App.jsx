// Main App Component - Copy from previous response
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './components/AuthPage';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import NotificationPortal from './components/NotificationPortal';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import useAuthStore from './store/authstore';

function App() {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <Router>
      <div className="App rick-morty-bg">
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route 
            path="/profile-setup" 
            element={
              <ProtectedRoute>
                <ProfileSetup />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/auth" />} />
        </Routes>
        <NotificationPortal />
      </div>
    </Router>
  );
}

export default App;
