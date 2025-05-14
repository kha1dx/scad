import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { FaCalendarCheck, FaTimes } from "react-icons/fa";

const NotificationWrapper = styled.div`
  position: fixed;
  top: 80px; /* Moved down from 20px to 80px to position it below the header */
  right: 20px;
  background-color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  width: 320px;
  padding: 1rem;
  z-index: 1000;
  transform: translateX(${(props) => (props.show ? "0" : "120%")});
  transition: transform 0.3s ease-in-out;
`;

const NotificationHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;

  h4 {
    margin: 0;
    color: #2196f3;
    display: flex;
    align-items: center;

    svg {
      margin-right: 0.5rem;
    }
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
    color: #7f8c8d;

    &:hover {
      color: #2c3e50;
    }
  }
`;

const NotificationContent = styled.div`
  p {
    margin: 0.5rem 0;
    font-size: 0.875rem;
  }

  .highlight {
    font-weight: 500;
  }

  .appointment-details {
    background-color: #f5f7fa;
    padding: 0.75rem;
    border-radius: 5px;
    margin-top: 0.5rem;
    font-size: 0.8125rem;
  }

  .appointment-time {
    color: #2196f3;
    font-weight: 500;
  }
`;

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

  // Format date to a more readable form
  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <NotificationWrapper show={show}>
      <NotificationHeader>
        <h4>
          <FaCalendarCheck />
          Upcoming Appointment
        </h4>
        <button onClick={handleClose}>
          <FaTimes />
        </button>
      </NotificationHeader>
      <NotificationContent>
        <p>
          You have a <span className="highlight">{status}</span> appointment with{" "}
          <span className="highlight">{user.name}</span>.
        </p>
        <div className="appointment-details">
          <p className="appointment-time">{formatDate(date)}</p>
          <p>Topic: {topic}</p>
        </div>
      </NotificationContent>
    </NotificationWrapper>
  );
};

export default AppointmentNotification;
