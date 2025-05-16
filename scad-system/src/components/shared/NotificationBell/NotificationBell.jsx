import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useNotifications } from '../../../contexts/notification';
import { 
  // Glass effects
  glassDeep, 
  glassMedium,
  glassError,
  
  // Animations
  fadeInAnimation,
  scaleInAnimation,
  pulseAnimation,
} from '../../../styles/components';

// Animation keyframes
const bellRingAnimation = keyframes`
  0%   { transform: rotate(0); }
  15%  { transform: rotate(15deg); }
  30%  { transform: rotate(-15deg); }
  45%  { transform: rotate(8deg); }
  60%  { transform: rotate(-8deg); }
  75%  { transform: rotate(4deg); }
  85%  { transform: rotate(-4deg); }
  92%  { transform: rotate(2deg); }
  100% { transform: rotate(0); }
`;

const badgePulse = keyframes`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  from { 
    opacity: 0;
    transform: translateY(-10px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled components
const BellContainer = styled.div`
  position: relative;
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.sm};
  display: flex;
  align-items: center;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const Bell = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  transition: color ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    color: ${({ theme }) => theme.colors.primaryDark};
  }
  
  svg {
    width: 24px;
    height: 24px;
    transition: transform ${({ theme }) => theme.transitions.fast};
  }
  
  ${props => props.hasUnread && css`
    animation: ${bellRingAnimation} 1.2s ease-in-out;
    color: ${({ theme }) => theme.colors.accent};
    
    &:hover {
      color: ${({ theme }) => theme.colors.accentDark};
    }
  `}
`;

const Badge = styled.div`
  position: absolute;
  top: 2px;
  right: 2px;
  background: ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.textOnDark};
  border-radius: 50%;
  min-width: 18px;
  height: 18px;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  box-shadow: 0 2px 5px rgba(244, 67, 54, 0.4);
  animation: ${badgePulse} 1.5s infinite ease-in-out;
`;

const NotificationPanel = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: -8px;
  width: 450px; /* Increased for better text accommodation */
  max-width: 95vw; /* Uses more screen space on small devices */
  max-height: 550px; /* Shows more content */
  animation: ${slideIn} 0.3s ease forwards;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.xl};
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  overflow: hidden;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  
  
  &:before {
    content: '';
    position: absolute;
    top: -8px;
    right: 16px;
    transform: rotate(45deg);
    width: 16px;
    height: 16px;
    border-radius: 4px;
    background: rgba(15, 23, 42, 0.85);
    z-index: -1;
  }
`;

const NotificationHeader = styled.div`
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.lg}`};
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(15, 23, 42, 0.9);
  
  h3 {
    margin: 0;
    font-size: ${({ theme }) => theme.typography.fontSize.md};
    color: white;
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
  
  button {
    background: rgba(255, 64, 129, 0.15);
    border: none;
    color: ${({ theme }) => theme.colors.accent};
    font-size: ${({ theme }) => theme.typography.fontSize.sm};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
    cursor: pointer;
    padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
    border-radius: ${({ theme }) => theme.borderRadius.sm};
    transition: all ${({ theme }) => theme.transitions.fast};
    
    &:hover {
      background: rgba(255, 64, 129, 0.25);
      color: ${({ theme }) => theme.colors.accentLight};
      transform: translateY(-1px);
    }
  }
`;

const NotificationList = styled.div`
  max-height: 450px; /* Increased from 400px to show more content */
  overflow-y: auto;
  overflow-x: hidden;
  
  &::-webkit-scrollbar {
    width: 6px;
    background: rgba(15, 23, 42, 0.3);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(99, 102, 241, 0.5);
    border-radius: 6px;
    
    &:hover {
      background: rgba(99, 102, 241, 0.7);
    }
  }
`;

const fadeOut = keyframes`
  from { 
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(10px);
  }
`;

const NotificationItem = styled.div`
  /* Layout & Spacing */
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl2} ${theme.spacing.lg} ${theme.spacing.xl3}`};
  position: relative;
  
  /* Visual styling */
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: ${props => props.read 
    ? 'rgba(30, 41, 59, 0.7)' 
    : 'rgba(99, 102, 241, 0.15)'
  };
  
  /* Text handling */
  word-break: break-word;
  overflow-wrap: break-word;
  
  /* Interaction */
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background: rgba(99, 102, 241, 0.25);
    transform: translateX(2px);
  }
  
  &:last-child {
    border-bottom: none;
  }

  &.deleting {
    animation: ${fadeOut} 0.3s forwards;
    pointer-events: none;
  }
  
  /* Add additional vertical space for each item */
  margin-bottom: 2px;
`;

const NotificationTitle = styled.div`
  /* Typography */
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: white;
  
  /* Spacing */
  margin:7px;
  padding-right: ${({ theme }) => theme.spacing.xl};
  line-height: 1.5;
  margin-left: 8px;
  margin-top: 10px;
`;

const NotificationMessage = styled.div`
  /* Typography */
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: rgba(255, 255, 255, 0.85);
  
  /* Layout */
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  padding-right: ${({ theme }) => theme.spacing.xl};
  line-height: 1.5;
  margin-left: 8px;

`;

const NotificationTime = styled.div`
  /* Typography */
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: rgba(255, 255, 255, 0.6);
  
  /* Spacing */
  margin-top: ${({ theme }) => theme.spacing.xs};
  line-height: 1.5;
  margin:5px;

  margin-left: 8px;
`;

const EmptyState = styled.div`
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

const DeleteButton = styled.button`
  /* Positioning */
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-50%);
  z-index: 10;
  
  /* Dimensions */
  width: 24px;
  height: 24px;
  padding: 0;
  line-height: 1;
  
  /* Appearance */
  background: transparent;
  border: none;
  color: #FF3333; /* Bright red color */
  font-size: 16px; /* Fixed font size instead of theme-based */
  font-weight: bold;
  opacity: 0.7; /* Slightly dimmed by default */
  
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Animation */
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  
  &:hover {
    background: transparent;
    color: #FF0000; /* Pure red on hover */
    transform: translateY(-50%) scale(1.3);
    opacity: 1;
    text-shadow: 0 0 8px rgba(255, 0, 0, 0.5); /* Glow effect */
  }
  
  &:focus {
    outline: none;
    color: #FF0000;
    opacity: 1;
  }
  
  ${NotificationItem}:hover & {
    opacity: 1;
  }
`;

const UnreadIndicator = styled.div`
  width: 8px;
  height: 8px;
  background-color: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  position: absolute;
  top: 12px;
  right: 12px;
  box-shadow: 0 0 5px ${({ theme }) => theme.colors.accentLight};
  animation: ${pulseAnimation} 2s infinite ease-in-out;
`;

/**
 * NotificationBell component displays a bell icon with a badge showing unread notifications count
 * and a dropdown panel with notification items.
 * 
 * Implements the futuristic, modern, semi-glassy design language of the SCAD system.
 */
const NotificationBell = () => {
  // Component state
  const [isOpen, setIsOpen] = useState(false);
  const [bellAnimating, setBellAnimating] = useState(false);
  
  // References
  const containerRef = useRef(null);
  
  // Context hooks
  const { 
    notifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification
  } = useNotifications();

  // ==============================
  // Side Effects
  // ==============================

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    // Add and clean up event listeners
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Animate bell when new notifications arrive
  useEffect(() => {
    if (getUnreadCount() > 0) {
      // Start animation
      setBellAnimating(true);
      
      // Stop animation after delay
      const timer = setTimeout(() => setBellAnimating(false), 1200);
      return () => clearTimeout(timer);
    }
  }, [getUnreadCount]);

  // ==============================
  // Event Handlers
  // ==============================
  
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
   * Adds a fade out animation before removing the notification
   */
  const handleDeleteClick = (e, notificationId) => {
    e.stopPropagation();
    
    // Get the notification element and add deleting class for animation
    const notificationElement = e.currentTarget.closest('.notification-item');
    if (notificationElement) {
      notificationElement.classList.add('deleting');
      
      // Wait for animation to complete before removing from state
      setTimeout(() => {
        deleteNotification(notificationId);
      }, 300); // Same duration as the animation
    } else {
      // Fallback if element not found
      deleteNotification(notificationId);
    }
  };

  // ==============================
  // Utility Functions
  // ==============================
  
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

  /**
   * Get icon color based on notification type
   */
  const getTypeColor = (type) => {
    switch(type) {
      case 'application': 
        return 'rgba(255, 99, 87, 1)';  // Brighter red for error/important
      case 'status': 
        return 'rgba(130, 177, 255, 1)'; // Brighter blue for status
      case 'workshop': 
        return 'rgba(129, 255, 132, 1)'; // Brighter green for success
      default: 
        return 'white';                  // White for default
    }
  };

  return (
    <BellContainer ref={containerRef} onClick={() => setIsOpen(!isOpen)}>
      <Bell hasUnread={bellAnimating || (getUnreadCount() > 0 && !isOpen)}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.93 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
        </svg>
      </Bell>
      {getUnreadCount() > 0 && (
        <Badge>{getUnreadCount() > 99 ? '99+' : getUnreadCount()}</Badge>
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
                  className="notification-item"
                >
                  <NotificationTitle 
                    style={{ color: getTypeColor(notification.type) }}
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
                    ✕
                  </DeleteButton>
                  {!notification.read && <UnreadIndicator />}
                </NotificationItem>
              ))
            ) : (
              <EmptyState>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.5, marginBottom: '8px' }}>
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
                </svg>
                <div>No notifications yet</div>
              </EmptyState>
            )}
          </NotificationList>
        </NotificationPanel>
      )}
    </BellContainer>
  );
};

export default NotificationBell; 