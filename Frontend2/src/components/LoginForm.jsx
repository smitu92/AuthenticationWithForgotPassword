/* eslint-disable no-unused-vars */
// Login Form Component - Copy from previous response
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const LoginForm = ({ onForgotPassword }) => {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const result = await login(data);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const inputVariants = {
    focus: { scale: 1.02, borderColor: '#00d4ff' },
    blur: { scale: 1, borderColor: '#4ecdc4' }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit(onSubmit)}
      className="auth-form"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="form-group">
        <label className="form-label">
          <FaEnvelope className="label-icon" />
          Email Address
        </label>
        <motion.input
          type="email"
          className={`form-input ${errors.email ? 'error' : ''}`}
          placeholder="rick@citadel.com"
          variants={inputVariants}
          whileFocus="focus"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          })}
        />
        {errors.email && (
          <motion.span 
            className="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {errors.email.message}
          </motion.span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          <FaLock className="label-icon" />
          Password
        </label>
        <div className="password-input-container">
          <motion.input
            type={showPassword ? 'text' : 'password'}
            className={`form-input ${errors.password ? 'error' : ''}`}
            placeholder="Enter your schwifty password"
            variants={inputVariants}
            whileFocus="focus"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            })}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.password && (
          <motion.span 
            className="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {errors.password.message}
          </motion.span>
        )}
      </div>

      <motion.button
        type="button"
        className="forgot-password-link"
        onClick={onForgotPassword}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Forgot your password, Morty?
      </motion.button>

      <motion.button
        type="submit"
        className="submit-button"
        disabled={isLoading}
        whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 212, 255, 0.3)" }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {isLoading ? (
          <div className="loading-spinner"></div>
        ) : (
          'Wubba Lubba Dub Login!'
        )}
      </motion.button>
    </motion.form>
  );
};

export default LoginForm;
