/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import { FaUser, FaSignOutAlt, FaCog, FaRocket } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleProfileSetup = () => {
    navigate('/profile-setup');
  };

  return (
    <div className="dashboard-container">
      <motion.div 
        className="dashboard-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="dashboard-header">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="welcome-title"
          >
            Welcome to the Citadel, {user?.fullName || user?.username || 'Rick'}!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="welcome-subtitle"
          >
            You've successfully logged into the schwifty portal! 🚀
          </motion.p>
        </div>

        <motion.div 
          className="user-info"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="user-avatar">
            <FaUser size={40} />
          </div>
          <div className="user-details">
            <h3>{user?.fullName || 'Rick Sanchez'}</h3>
            <p>{user?.email}</p>
            {user?.username && <p className="username">@{user.username}</p>}
          </div>
        </motion.div>

        <motion.div 
          className="dashboard-actions"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="action-button primary"
            onClick={handleProfileSetup}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 212, 255, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaCog className="button-icon" />
            Setup Profile
          </motion.button>

          <motion.button
            className="action-button secondary"
            onClick={handleLogout}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaSignOutAlt className="button-icon" />
            Logout
          </motion.button>
        </motion.div>

        <motion.div 
          className="portal-decoration"
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
        >
          <FaRocket size={30} className="floating-rocket" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
