/* eslint-disable no-unused-vars */
// Signup Form Component - Copy from previous response
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';

import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register: registerUser, isLoading } = useAuthStore();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    await registerUser(data);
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
          <FaUser className="label-icon" />
          Full Name
        </label>
        <motion.input
          type="text"
          className={`form-input ${errors.fullName ? 'error' : ''}`}
          placeholder="Rick Sanchez"
          variants={inputVariants}
          whileFocus="focus"
          {...register('fullName', {
            required: 'Full name is required',
            minLength: {
              value: 2,
              message: 'Name must be at least 2 characters'
            }
          })}
        />
        {errors.fullName && (
          <motion.span 
            className="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {errors.fullName.message}
          </motion.span>
        )}
      </div>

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
            placeholder="Create a schwifty password"
            variants={inputVariants}
            whileFocus="focus"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Password must contain uppercase, lowercase, and number'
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

      <div className="form-group">
        <label className="form-label">
          <FaLock className="label-icon" />
          Confirm Password
        </label>
        <div className="password-input-container">
          <motion.input
            type={showConfirmPassword ? 'text' : 'password'}
            className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
            placeholder="Confirm your schwifty password"
            variants={inputVariants}
            whileFocus="focus"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: value => value === password || 'Passwords do not match'
            })}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.confirmPassword && (
          <motion.span 
            className="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {errors.confirmPassword.message}
          </motion.span>
        )}
      </div>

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
          'Get Schwifty & Sign Up!'
        )}
      </motion.button>
    </motion.form>
  );
};

export default SignupForm;
