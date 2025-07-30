/* eslint-disable no-unused-vars */
// Social Auth Component - Copy from previous response
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaGoogle, FaDiscord } from 'react-icons/fa';
import useAuthStore from '../store/authstore';


const SocialAuth = () => {
  const socialLogin = useAuthStore((state) => state.socialLogin);

  const socialButtons = [
    { name: 'GitHub', icon: FaGithub, color: '#333', bgColor: '#f6f8fa' },
    { name: 'Google', icon: FaGoogle, color: '#4285f4', bgColor: '#ffffff' },
    { name: 'Discord', icon: FaDiscord, color: '#5865f2', bgColor: '#ffffff' }
  ];

  return (
    <div className="social-auth">
      <div className="divider">
        <span className="divider-text">Or continue with</span>
      </div>
      
      <div className="social-buttons">
        {socialButtons.map((social, index) => (
          <motion.button
            key={social.name}
            className="social-button"
            style={{ 
              backgroundColor: social.bgColor,
              color: social.color,
              border: `2px solid ${social.color}20`
            }}
            onClick={() => socialLogin(social.name)}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: `0 8px 25px ${social.color}30`,
              backgroundColor: social.color,
              color: '#ffffff'
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.5 }}
          >
            <social.icon className="social-icon" />
            <span>{social.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SocialAuth;
