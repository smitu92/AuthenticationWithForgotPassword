/* eslint-disable no-unused-vars */
// Forgot Password Component - Copy from previous response
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';

import { FaEnvelope, FaArrowLeft, FaLock } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const ForgotPassword = ({ onBackToLogin }) => {
  const [step, setStep] = useState('email'); // email, verify, reset
  const [email, setEmail] = useState('');
  const { forgotPassword, resetPassword, isLoading } = useAuthStore();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleEmailSubmit = async (data) => {
    const result = await forgotPassword(data.email);
    if (result.success) {
      setEmail(data.email);
      setStep('verify');
    }
  };

  const handlePasswordReset = async (data) => {
    const result = await resetPassword(data.token, data.password);
    if (result.success) {
      onBackToLogin();
    }
  };

  return (
    <div className="forgot-password-container">
      <motion.button
        className="back-button"
        onClick={onBackToLogin}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaArrowLeft /> Back to Login
      </motion.button>

      {step === 'email' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="forgot-step"
        >
          <div className="step-header">
            <h3>Forgot Password?</h3>
            <p>No worries, Morty! We'll send you reset instructions.</p>
          </div>

          <form onSubmit={handleSubmit(handleEmailSubmit)} className="auth-form">
            <div className="form-group">
              <label className="form-label">
                <FaEnvelope className="label-icon" />
                Email Address
              </label>
              <motion.input
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
              />
              {errors.email && (
                <span className="error-message">{errors.email.message}</span>
              )}
            </div>

            <motion.button
              type="submit"
              className="submit-button"
              disabled={isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLoading ? <div className="loading-spinner"></div> : 'Send Reset Link'}
            </motion.button>
          </form>
        </motion.div>
      )}

      {step === 'verify' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="forgot-step"
        >
          <div className="step-header">
            <h3>Check Your Email</h3>
            <p>We sent a password reset link to <strong>{email}</strong></p>
          </div>

          <div className="verify-actions">
            <motion.button
              className="secondary-button"
              onClick={() => setStep('reset')}
              whileHover={{ scale: 1.05 }}
            >
              I have the reset token
            </motion.button>
            
            <motion.button
              className="text-button"
              onClick={() => setStep('email')}
              whileHover={{ scale: 1.05 }}
            >
              Resend email
            </motion.button>
          </div>
        </motion.div>
      )}

      {step === 'reset' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="forgot-step"
        >
          <div className="step-header">
            <h3>Reset Password</h3>
            <p>Enter your reset token and new password</p>
          </div>

          <form onSubmit={handleSubmit(handlePasswordReset)} className="auth-form">
            <div className="form-group">
              <label className="form-label">
                <FaLock className="label-icon" />
                Reset Token
              </label>
              <motion.input
                type="text"
                className={`form-input ${errors.token ? 'error' : ''}`}
                placeholder="Enter reset token from email"
                whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                {...register('token', {
                  required: 'Reset token is required'
                })}
              />
              {errors.token && (
                <span className="error-message">{errors.token.message}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                <FaLock className="label-icon" />
                New Password
              </label>
              <motion.input
                type="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Enter new password"
                whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters'
                  }
                })}
              />
              {errors.password && (
                <span className="error-message">{errors.password.message}</span>
              )}
            </div>

            <motion.button
              type="submit"
              className="submit-button"
              disabled={isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLoading ? <div className="loading-spinner"></div> : 'Reset Password'}
            </motion.button>
          </form>
        </motion.div>
      )}
    </div>
  );
};

export default ForgotPassword;
