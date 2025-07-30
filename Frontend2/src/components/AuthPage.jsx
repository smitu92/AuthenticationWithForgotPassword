/* eslint-disable no-unused-vars */
// Auth Page Component - Copy from previous response
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import ForgotPassword from './ForgotPassword';
import SocialAuth from './SocialAuth';

import { FaRocket, FaAtom } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const AuthPage = () => {
  const [currentView, setCurrentView] = useState('login');
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const pageVariants = {
    initial: { rotateY: -90, opacity: 0 },
    in: { rotateY: 0, opacity: 1 },
    out: { rotateY: 90, opacity: 0 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.6
  };

  return (
    <div className="auth-container">
      <div className="portal-effects">
        <div className="portal portal-1"></div>
        <div className="portal portal-2"></div>
        <div className="floating-icons">
          <FaRocket className="floating-icon icon-1" />
          <FaAtom className="floating-icon icon-2" />
          <FaRocket className="floating-icon icon-3" />
        </div>
      </div>

      <motion.div 
        className="auth-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="auth-header">
          <motion.h1 
            className="rick-title"
            initial={{ y: -50 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Schwifty Auth Portal
          </motion.h1>
          <motion.p 
            className="rick-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Get schwifty with your credentials, Morty!
          </motion.p>
        </div>

        {currentView !== 'forgot' && (
          <div className="auth-tabs">
            <button 
              className={`tab-button ${currentView === 'login' ? 'active' : ''}`}
              onClick={() => handleViewChange('login')}
            >
              Login
            </button>
            <button 
              className={`tab-button ${currentView === 'signup' ? 'active' : ''}`}
              onClick={() => handleViewChange('signup')}
            >
              Sign Up
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="auth-form-container"
          >
            {currentView === 'login' && (
              <LoginForm onForgotPassword={() => handleViewChange('forgot')} />
            )}
            {currentView === 'signup' && <SignupForm />}
            {currentView === 'forgot' && (
              <ForgotPassword onBackToLogin={() => handleViewChange('login')} />
            )}
          </motion.div>
        </AnimatePresence>

        {currentView !== 'forgot' && <SocialAuth />}
      </motion.div>
    </div>
  );
};

export default AuthPage;
