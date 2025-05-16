import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useNotifications } from '../../../contexts/notification';

// Styled components
const BellContainer = styled.div`
  position: relative;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
`;

const Bell = styled.div`
  color: #7EB6FF;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  
  &:hover {
    color: #5E8BFF;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const Badge = styled.div`
  position: absolute;
  top: 4px;
  right: 4px;
  background: #f44336;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
`;

const NotificationPanel = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  width: 320px;
  max-height: 400px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  overflow-y: auto;
`;

const NotificationHeader = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #E0E0E0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h3 {
    margin: 0;
    font-size: 1rem;
    color: #263238;
  }
  
  button {
    background: none;
    border: none;
    color: #2196F3;
    font-size: 0.875rem;
    cursor: pointer;
    padding: 0;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const NotificationList = styled.div`
  max-height: 360px;
  overflow-y: auto;
`;

const NotificationItem = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #E0E0E0;
  background: ${props => props.read ? 'white' : '#F5F5F5'};
  cursor: pointer;
  position: relative;
  
  &:hover {
    background: #E3F2FD;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const NotificationTitle = styled.div`
  font-weight: 500;
  color: #263238;
  margin-bottom: 4px;
  padding-right: 24px;
`;

const NotificationMessage = styled.div`
  font-size: 0.875rem;
  color: #546E7A;
`;

const NotificationTime = styled.div`
  font-size: 0.75rem;
  color: #757575;
  margin-top: 4px;
`;

const EmptyState = styled.div`
  padding: 24px 16px;
  text-align: center;
  color: #757575;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: none;
  border: none;
  color: #b71c1c;
  font-size: 0.75rem;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s ease;
  
  ${NotificationItem}:hover & {
    opacity: 1;
  }
`;

const UnreadIndicator = styled.div`
  width: 8px;
  height: 8px;
  background-color: #c62828;
  border-radius: 50%;
  position: absolute;
  top: 12px;
  right: 12px;
`;

/**
 * NotificationBell component displays a bell icon with a badge showing unread notifications count
 * and a dropdown panel with notification items.
 */
const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const { 
    notifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification
  } = useNotifications();

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /**
   * Handle notification click - mark as read and navigate if needed
   */
  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);
    
    // Handle navigation based on notification type
    if (notification.data?.workshopId) {
      console.log('Navigate to workshop:', notification.data.workshopId);
    } else if (notification.type === 'application') {
      console.log('Navigate to application:', notification.data?.applicationId);
    } else if (notification.type === 'status') {
      console.log('Navigate to status update:', notification.data?.statusId);
    }
  };

  /**
   * Handle delete button click - stop propagation and delete notification
   */
  const handleDeleteClick = (e, notificationId) => {
    e.stopPropagation();
    deleteNotification(notificationId);
  };

  /**
   * Format timestamp to relative time (e.g., "2h ago")
   */
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notifTime) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours}h ago`;
    }
    const days = Math.floor(diffInMinutes / 1440);
    return `${days}d ago`;
  };

  return (
    <BellContainer ref={containerRef} onClick={() => setIsOpen(!isOpen)}>
      <Bell>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
        </svg>
      </Bell>
      {getUnreadCount() > 0 && (
        <Badge>{getUnreadCount()}</Badge>
      )}
      {isOpen && (
        <NotificationPanel onClick={e => e.stopPropagation()}>
          <NotificationHeader>
            <h3>Notifications</h3>
            {getUnreadCount() > 0 && (
              <button onClick={markAllAsRead}>
                Mark all as read
              </button>
            )}
          </NotificationHeader>
          <NotificationList>
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <NotificationItem
                  key={notification.id}
                  read={notification.read}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <NotificationTitle 
                    style={{ 
                      color: notification.type === 'application' ? '#b71c1c' : 
                             notification.type === 'status' ? '#0d47a1' : '#263238' 
                    }}
                  >
                    {notification.title}
                  </NotificationTitle>
                  <NotificationMessage>
                    {notification.message}
                  </NotificationMessage>
                  <NotificationTime>
                    {formatTimeAgo(notification.timestamp)}
                  </NotificationTime>
                  <DeleteButton
                    onClick={(e) => handleDeleteClick(e, notification.id)}
                    aria-label="Delete notification"
                  >
                    Delete
                  </DeleteButton>
                  {!notification.read && <UnreadIndicator />}
                </NotificationItem>
              ))
            ) : (
              <EmptyState>
                No notifications yet
              </EmptyState>
            )}
          </NotificationList>
        </NotificationPanel>
      )}
    </BellContainer>
  );
};

export default NotificationBell; 