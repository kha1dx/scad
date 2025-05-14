/**
 * Notification component for the SCAD system
 * Reusable component for displaying notifications across the application
 */

import React, { useEffect } from 'react';
import { NotificationBar, NotificationContent, NotificationMessage } from '../../../styles/components/Notification';

const Notification = ({ message, type = 'success', duration = 3000, onClose }) => {
  useEffect(() => {
    // Auto-dismiss notification after specified duration
    const timer = setTimeout(() => {
      if (onClose) {
        onClose();
      }
    }, duration);
    
    return () => clearTimeout(timer);
  }, [duration, onClose]);
  
  return (
    <NotificationBar type={type}>
      <NotificationContent>
        <NotificationMessage>{message}</NotificationMessage>
      </NotificationContent>
    </NotificationBar>
  );
};

export default Notification;
