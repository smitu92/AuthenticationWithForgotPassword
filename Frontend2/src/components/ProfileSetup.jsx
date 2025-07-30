/* eslint-disable no-unused-vars */
// Profile Setup Component - Copy from previous response
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { FaUser, FaCamera, FaGlobe, FaTwitter, FaLinkedin } from 'react-icons/fa';
import useAuthStore from '../store/authstore';

const ProfileSetup = () => {
  const [profileImage, setProfileImage] = useState(null);
  const { updateProfile, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setProfileImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    const profileData = {
      ...data,
      profileImage
    };
    
    const result = await updateProfile(profileData);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const skipSetup = () => {
    navigate('/dashboard');
  };

  return (
    <div className="profile-setup-container">
      <motion.div 
        className="profile-setup-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="setup-header">
          <motion.h2
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Let's Get Schwifty with Your Profile!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Tell us more about yourself, Morty!
          </motion.p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
          <motion.div 
            className="profile-image-section"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <div className="profile-image-container">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="profile-image" />
              ) : (
                <div className="profile-placeholder">
                  <FaUser size={50} />
                </div>
              )}
              <label className="image-upload-button">
                <FaCamera />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            <p className="image-help-text">Upload your schwifty photo</p>
          </motion.div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <FaUser className="label-icon" />
                Username
              </label>
              <motion.input
                type="text"
                className={`form-input ${errors.username ? 'error' : ''}`}
                placeholder="rick_c137"
                whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                {...register('username', {
                  required: 'Username is required',
                  minLength: { value: 3, message: 'Username must be at least 3 characters' },
                  pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, and underscores allowed' }
                })}
              />
              {errors.username && (
                <span className="error-message">{errors.username.message}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                <FaGlobe className="label-icon" />
                Bio <span className="optional">(optional)</span>
              </label>
              <motion.textarea
                className="form-textarea"
                placeholder="Tell us about your interdimensional adventures..."
                rows="3"
                whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                {...register('bio')}
              />
            </div>
          </div>

          <div className="form-section">
            <h4 className="section-title">Social Links <span className="optional">(optional)</span></h4>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <FaTwitter className="label-icon" />
                  Twitter
                </label>
                <motion.input
                  type="url"
                  className="form-input"
                  placeholder="https://twitter.com/username"
                  whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                  {...register('twitter')}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FaLinkedin className="label-icon" />
                  LinkedIn
                </label>
                <motion.input
                  type="url"
                  className="form-input"
                  placeholder="https://linkedin.com/in/username"
                  whileFocus={{ scale: 1.02, borderColor: '#00d4ff' }}
                  {...register('linkedin')}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <motion.button
              type="button"
              className="skip-button"
              onClick={skipSetup}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Skip for now
            </motion.button>

            <motion.button
              type="submit"
              className="submit-button primary"
              disabled={isLoading}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 212, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                'Complete Setup'
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ProfileSetup;
