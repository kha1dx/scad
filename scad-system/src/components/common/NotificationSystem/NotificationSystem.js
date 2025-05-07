import React, { useState } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';

const NotificationSystem = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    notifications, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification, 
    getUnreadCount 
  } = useNotifications();
  
  const unreadCount = getUnreadCount();

  return (
    <div className="notification-system">
      <button 
        className="notification-button" 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'relative',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.2rem',
          padding: '0.5rem',
          color: 'var(--text-primary)'
        }}
      >
        <span role="img" aria-label="notifications">🔔</span>
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '0',
            right: '0',
            backgroundColor: 'var(--danger-color)',
            color: 'white',
            borderRadius: '50%',
            padding: '0.1rem 0.4rem',
            fontSize: '0.7rem',
            fontWeight: 'bold'
          }}>
            {unreadCount}
          </span>
        )}
      </button>
      
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: '0',
          width: '300px',
          maxHeight: '400px',
          overflowY: 'auto',
          backgroundColor: 'white',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          borderRadius: '4px',
          zIndex: 1000,
          padding: '0.5rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #eee',
            padding: '0.5rem'
          }}>
            <h3 style={{ margin: 0 }}>Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary-color)',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                Mark all as read
              </button>
            )}
          </div>
          
          {notifications.length === 0 ? (
            <div style={{ padding: '1rem', textAlign: 'center' }}>
              <p>No notifications</p>
            </div>
          ) : (
            <div>
              {notifications.map(notification => (
                <div 
                  key={notification.id} 
                  style={{
                    padding: '0.75rem',
                    borderBottom: '1px solid #eee',
                    backgroundColor: notification.read ? 'white' : 'rgba(0, 123, 255, 0.15)',
                    position: 'relative'
                  }}
                  onClick={() => {
                    if (!notification.read) {
                      markAsRead(notification.id);
                    }
                  }}
                >
                  <h4 style={{ 
                    margin: '0 0 0.25rem 0',
                    color: notification.type === 'application' ? '#b71c1c' : '#0d47a1',
                    fontWeight: 'bold' 
                  }}>
                    {notification.title}
                  </h4>
                  <p style={{ 
                    margin: '0 0 0.5rem 0', 
                    fontSize: '0.9rem',
                    color: '#212121',
                    fontWeight: 500
                  }}>
                    {notification.message}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <small style={{ color: '#424242' }}>
                      {new Date(notification.timestamp).toLocaleString()}
                    </small>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#b71c1c',
                        cursor: 'pointer',
                        padding: 0,
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                  {!notification.read && (
                    <div style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#c62828'
                    }} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationSystem;