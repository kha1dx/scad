import React, { createContext, useState, useContext } from 'react';

export const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  // Initialize with some dummy notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Application Received',
      message: 'Sarah Johnson applied for the UI/UX Design Intern position.',
      read: false,
      timestamp: new Date(new Date().getTime() - 30 * 60000).toISOString(), // 30 minutes ago
      type: 'application'
    },
    {
      id: 2,
      title: 'Application Status Updated',
      message: 'Michael Brown\'s application for Backend Developer Intern was changed to interview.',
      read: true,
      timestamp: new Date(new Date().getTime() - 120 * 60000).toISOString(), // 2 hours ago
      type: 'status'
    },
    {
      id: 3,
      title: 'New Application Received',
      message: 'David Wilson applied for the Frontend Developer Intern position.',
      read: false,
      timestamp: new Date(new Date().getTime() - 24 * 60 * 60000).toISOString(), // 1 day ago
      type: 'application'
    }
  ]);

  // Add a new notification
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      read: false,
      timestamp: new Date().toISOString(),
      ...notification
    };
    setNotifications(prev => [newNotification, ...prev]);
    
    // Simulate sending an email notification
    console.log(`Email notification sent to company: "${notification.title}" - ${notification.message}`);
    
    return newNotification;
  };

  // Mark a notification as read
  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };
  // Delete a notification
  const deleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notif => notif.id !== notificationId)
    );
  };

  // Delete notifications related to a workshop
  const deleteWorkshopNotifications = (workshopId) => {
    setNotifications(prev => 
      prev.filter(notif => notif.data?.workshopId !== workshopId)
    );
  };

  // Get unread notifications count
  const getUnreadCount = () => {
    return notifications.filter(notif => !notif.read).length;
  };
  const value = {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteWorkshopNotifications,
    getUnreadCount
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};