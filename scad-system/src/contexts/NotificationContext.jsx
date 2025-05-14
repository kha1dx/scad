import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [popupNotification, setPopupNotification] = useState(null);

  // Clear popup notification
  const clearPopupNotification = () => {
    setPopupNotification(null);
  };

  // Load notifications when user logs in or changes
  useEffect(() => {
    if (user) {
      // Load relevant notifications based on user role
      loadRelevantNotifications(user.role);
    } else {
      // Clear notifications when user logs out
      setNotifications([]);
    }
  }, [user]);

  // Load notifications based on user role
  const loadRelevantNotifications = (role) => {
    let demoNotifications = [];
    
    switch(role) {
      case 'company':
        demoNotifications = [
          {
            id: 1,
            title: 'New Application Received',
            message: 'Sarah Johnson applied for the UI/UX Design Intern position.',
            read: false,
            timestamp: new Date(new Date().getTime() - 30 * 60000).toISOString(),
            type: 'application',
            forRole: 'company',
            data: { applicationId: 'app123' }
          },
          {
            id: 2,
            title: 'Application Status Updated',
            message: 'Your job posting for Backend Developer has been approved by SCAD Office.',
            read: true,
            timestamp: new Date(new Date().getTime() - 120 * 60000).toISOString(),
            type: 'status',
            forRole: 'company',
            data: { jobPostId: 'job456' }
          }
        ];
        break;
        
      case 'scadOffice':
        demoNotifications = [
          {
            id: 3,
            title: 'Appointment Accepted',
            message: 'Student Ahmed has accepted your appointment scheduled for May 15, 2025.',
            read: false,
            timestamp: new Date(new Date().getTime() - 45 * 60000).toISOString(),
            type: 'appointment',
            forRole: 'scadOffice',
            data: { appointmentId: 'apt789' }
          },
          {
            id: 4,
            title: 'New Company Registration',
            message: 'TechCorp has registered and is awaiting approval.',
            read: true,
            timestamp: new Date(new Date().getTime() - 8 * 60 * 60000).toISOString(),
            type: 'registration',
            forRole: 'scadOffice',
            data: { companyId: 'comp234' }
          }
        ];
        break;
        
      case 'proStudent':
        demoNotifications = [
          {
            id: 5,
            title: 'New Internship Cycle',
            message: 'Summer 2025 internship cycle has begun ends in June. Start applying now!',
            read: false,
            timestamp: new Date(new Date().getTime() - 12 * 60 * 60000).toISOString(),
            type: 'cycle',
            forRole: 'proStudent',
            data: { cycleId: 'cyc345' }
          },
          {
            id: 6,
            title: 'Report Status Updated',
            message: 'Your internship report has been approved by your academic supervisor.',
            read: false,
            timestamp: new Date(new Date().getTime() - 3 * 60 * 60000).toISOString(),
            type: 'report',
            forRole: 'proStudent',
            data: { reportId: 'rep567' }
          },
          {
            id: 7,
            title: 'Upcoming Workshop',
            message: 'Reminder: "Resume Building Workshop" starts in 2 days.',
            read: true,
            timestamp: new Date(new Date().getTime() - 24 * 60 * 60000).toISOString(),
            type: 'workshop',
            forRole: 'proStudent',
            data: { workshopId: 'wks678' }
          },
          {
            id: 8,
            title: 'New Workshop Message',
            message: 'Linda posted: "Will we receive certificates after completion?"',
            read: false,
            timestamp: new Date(new Date().getTime() - 2 * 60 * 60000).toISOString(),
            type: 'message',
            forRole: 'proStudent',
            data: { workshopId: 'wks678', messageId: 'msg123' }
          },
          {
            id: 9,
            title: 'Appointment Confirmed',
            message: 'SCAD Officer has accepted your appointment request for May 18, 2025.',
            read: true,
            timestamp: new Date(new Date().getTime() - 50 * 60000).toISOString(),
            type: 'appointment',
            forRole: 'proStudent',
            data: { appointmentId: 'apt890' }
          }
        ];
        break;
        
      case 'student':
        demoNotifications = [
          {
            id: 10,
            title: 'New Internship Cycle',
            message: 'Summer 2025 internship cycle has begun ends in June. Start applying now!',
            read: false,
            timestamp: new Date(new Date().getTime() - 12 * 60 * 60000).toISOString(),
            type: 'cycle',
            forRole: 'student',
            data: { cycleId: 'cyc345' }
          },
          {
            id: 11,
            title: 'Report Status Updated',
            message: 'Your internship report has been approved by your academic supervisor.',
            read: true,
            timestamp: new Date(new Date().getTime() - 5 * 60 * 60000).toISOString(),
            type: 'report',
            forRole: 'student',
            data: { reportId: 'rep901' }
          }
        ];
        break;
        
      default:
        demoNotifications = [];
    }
    
    setNotifications(demoNotifications);
  };
  // Add a new notification with role checking
  const addNotification = (notification, sendEmail = false) => {
    // Check if it's a component-based notification
    if (notification.component) {
      // Show component notification directly
      const NotificationComponent = notification.component;
      setPopupNotification({
        id: Date.now(),
        component: NotificationComponent,
        props: notification.props || {}
      });
      return null;
    }
    
    // Validate if the notification is meant for the current user's role
    if (user && notification.forRole && notification.forRole !== user.role) {
      console.warn(`Notification not added: Target role ${notification.forRole} doesn't match current user role ${user.role}`);
      return null;
    }
    
    const newNotification = {
      id: Date.now(),
      read: false,
      timestamp: new Date().toISOString(),
      ...notification
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Send an email if required
    if (sendEmail && user?.email) {
      sendEmailNotification(user.email, newNotification);
    }
    
    return newNotification;
  };
  
  // Simulated email notification function
  const sendEmailNotification = (email, notification) => {
    console.log(`Email notification sent to ${email}: "${notification.title}" - ${notification.message}`);
    // In a real application, this would call an API to send an actual email
  };

  // Add a company notification with email
  const addCompanyNotification = (notification) => {
    if (!notification.forRole) {
      notification.forRole = 'company';
    }
    
    // Companies receive both in-app and email notifications
    return addNotification(notification, true);
  };
  
  // Add a SCAD Office notification
  const addScadOfficeNotification = (notification) => {
    if (!notification.forRole) {
      notification.forRole = 'scadOffice';
    }
    
    return addNotification(notification);
  };
  
  // Add a Pro Student notification
  const addProStudentNotification = (notification) => {
    if (!notification.forRole) {
      notification.forRole = 'proStudent';
    }
    
    return addNotification(notification);
  };
  
  // Add a Student notification
  const addStudentNotification = (notification) => {
    if (!notification.forRole) {
      notification.forRole = 'student';
    }
    
    return addNotification(notification);
  };
  
  // Notify about application accepted/rejected (for company)
  const notifyApplicationStatusChange = (application, status) => {
    const title = `Application ${status === 'accepted' ? 'Accepted' : 'Rejected'}`;
    const message = `${application.studentName}'s application for ${application.position} has been ${status}.`;
    
    return addCompanyNotification({
      title,
      message,
      type: 'application-status',
      data: { applicationId: application.id, status }
    });
  };
  
  // Notify about a new application (for company)
  const notifyNewApplication = (application) => {
    return addCompanyNotification({
      title: 'New Application Received',
      message: `${application.studentName} applied for the ${application.position} position.`,
      type: 'application',
      data: { applicationId: application.id }
    });
  };
  
  // Notify about appointment acceptance (for SCAD Office)
  const notifyAppointmentAccepted = (appointment) => {
    return addScadOfficeNotification({
      title: 'Appointment Accepted',
      message: `${appointment.studentName} has accepted your appointment scheduled for ${new Date(appointment.date).toLocaleDateString()}.`,
      type: 'appointment',
      data: { appointmentId: appointment.id }
    });
  };
  
  // Notify about internship cycle (for students and pro students)
  const notifyInternshipCycle = (cycle, isUpcoming = false) => {
    const title = isUpcoming ? 'Upcoming Internship Cycle' : 'New Internship Cycle';
    const message = isUpcoming 
      ? `${cycle.name} internship cycle will begin on ${new Date(cycle.startDate).toLocaleDateString()}. Prepare your applications!`
      : `${cycle.name} internship cycle has begun. Start applying now!`;
      
    // Notify both student types
    addStudentNotification({
      title,
      message,
      type: 'cycle',
      data: { cycleId: cycle.id, isUpcoming }
    });
    
    addProStudentNotification({
      title,
      message,
      type: 'cycle',
      data: { cycleId: cycle.id, isUpcoming }
    });
  };
  
  // Notify about report status (for students and pro students)
  const notifyReportStatus = (report) => {
    const title = 'Report Status Updated';
    const message = `Your internship report status has been set to: ${report.status}.`;
    
    if (report.studentType === 'proStudent') {
      addProStudentNotification({
        title,
        message,
        type: 'report',
        data: { reportId: report.id, status: report.status }
      });
    } else {
      addStudentNotification({
        title,
        message,
        type: 'report',
        data: { reportId: report.id, status: report.status }
      });
    }
  };
  
  // Notify about upcoming workshop (for pro students)
  const notifyUpcomingWorkshop = (workshop) => {
    const daysUntil = Math.ceil((new Date(workshop.date) - new Date()) / (1000 * 60 * 60 * 24));
    
    return addProStudentNotification({
      title: 'Upcoming Workshop',
      message: `Reminder: "${workshop.title}" starts in ${daysUntil} days.`,
      type: 'workshop',
      data: { workshopId: workshop.id }
    });
  };
  
  // Notify about workshop messages (for pro students)
  const notifyWorkshopMessage = (message, workshop) => {
    return addProStudentNotification({
      title: 'New Workshop Message',
      message: `${message.senderName} posted: "${message.content.substring(0, 50)}${message.content.length > 50 ? '...' : ''}"`,
      type: 'message',
      data: { workshopId: workshop.id, messageId: message.id }
    });
  };
  
  // Notify about appointment acceptance (for pro students)
  const notifyStudentAppointmentAccepted = (appointment) => {
    return addProStudentNotification({
      title: 'Appointment Confirmed',
      message: `${appointment.officerName} has accepted your appointment scheduled for ${new Date(appointment.date).toLocaleDateString()}.`,
      type: 'appointment',
      data: { appointmentId: appointment.id }
    });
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
    popupNotification,
    clearPopupNotification,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteWorkshopNotifications,
    getUnreadCount,
    // Stakeholder-specific notification functions
    addCompanyNotification,
    addScadOfficeNotification,
    addProStudentNotification,
    addStudentNotification,
    // Specific notification type creators
    notifyApplicationStatusChange,
    notifyNewApplication,
    notifyAppointmentAccepted,
    notifyInternshipCycle,
    notifyReportStatus,
    notifyUpcomingWorkshop,
    notifyWorkshopMessage,
    notifyStudentAppointmentAccepted
  };
  return (
    <NotificationContext.Provider value={value}>
      {children}
      {popupNotification && (
        <popupNotification.component
          {...popupNotification.props}
          onClose={clearPopupNotification}
        />
      )}
    </NotificationContext.Provider>
  );
};