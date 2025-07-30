/* eslint-disable no-unused-vars */
// Notification Portal Component - Copy from previous response
import React from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { FaCheckCircle, FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';
import './NotificationPortal.css';
import useAuthStore from '../store/authstore';

const NotificationPortal = () => {
  const notifications = useAuthStore((state) => state.notifications);

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <FaCheckCircle />;
      case 'error': return <FaExclamationTriangle />;
      case 'info': return <FaInfoCircle />;
      default: return <FaInfoCircle />;
    }
  };

  const notificationContainer = (
    <div className="notification-portal">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            className={`notification notification-${notification.type}`}
            initial={{ opacity: 0, y: -100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            layout
          >
            <div className="notification-icon">
              {getIcon(notification.type)}
            </div>
            <div className="notification-content">
              <p>{notification.message}</p>
            </div>
            <div className="notification-progress">
              <motion.div 
                className="progress-bar"
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 4, ease: "linear" }}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );

  return ReactDOM.createPortal(notificationContainer, document.body);
};

export default NotificationPortal;
