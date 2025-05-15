import React, { useState, useEffect, useCallback } from "react";
import { FaCalendarCheck, FaTimes } from "react-icons/fa";
import {
  NotificationWrapper,
  NotificationHeader,
  NotificationContent,
} from "./AppointmentNotificationStyles";

const AppointmentNotification = ({ appointment, onClose }) => {
  const [show, setShow] = useState(false);
  const { user, status, date, topic } = appointment;

  // Animate the notification in
  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Auto dismiss after a period
  const handleClose = useCallback(() => {
    setShow(false);

    // Give time for exit animation before removing from DOM
    setTimeout(() => {
      if (onClose) onClose();
    }, 300);
  }, [onClose]);
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        handleClose();
      }, 6000); // Auto dismiss after 6 seconds

      return () => clearTimeout(timer);
    }
  }, [show, handleClose]);

  // handleClose is now defined above with useCallback

  // Format date for display
  const formatDate = (dateString) => {
    const options = {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <NotificationWrapper show={show}>
      <NotificationHeader>
        <h4>
          <FaCalendarCheck />
          Appointment {status}
        </h4>
        <button onClick={handleClose}>
          <FaTimes />
        </button>
      </NotificationHeader>
      <NotificationContent>
        <p>
          <span className="highlight">{user.name}</span> has {status} your
          appointment request.
        </p>
        <div className="appointment-details">
          <p>
            <strong>Topic:</strong> {topic}
          </p>
          <p>
            <strong>Date & Time:</strong>{" "}
            <span className="appointment-time">{formatDate(date)}</span>
          </p>
          <p>
            <strong>With:</strong> {user.name} ({user.role})
          </p>
        </div>
      </NotificationContent>
    </NotificationWrapper>
  );
};

export default AppointmentNotification;
