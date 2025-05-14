import React from 'react';
import { Notification } from '../../../../styles/components/CompaniesList';

const NotificationComponent = ({ notification }) => {
  if (!notification) return null;
  
  return (
    <Notification type={notification.type}>
      {notification.message}
    </Notification>
  );
};

export default NotificationComponent;
