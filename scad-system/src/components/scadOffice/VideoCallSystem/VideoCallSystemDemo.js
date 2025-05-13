import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNotifications } from "../../../contexts/NotificationContext";
import {
  VideoCallInterface,
  VideoCallNotification,
  AppointmentNotification,
  OnlineStatusIndicator,
} from "./index";

// Styled components for the demo container
const DemoContainer = styled.div`
  padding: 1.5rem;
  border-radius: 14px;
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
  z-index: 1;

  /* Futuristic glassy border effect */
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);

  /* Space background gradients */
  &:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
        circle at 15% 50%,
        rgba(99, 102, 241, 0.12) 0%,
        transparent 45%
      ),
      radial-gradient(
        circle at 85% 30%,
        rgba(124, 58, 237, 0.08) 0%,
        transparent 45%
      );
    z-index: -1;
  }

  /* Star-like dots in background */
  &:after {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
    background-image: radial-gradient(
        1px 1px at 20% 30%,
        rgba(255, 255, 255, 0.8) 1px,
        transparent 0
      ),
      radial-gradient(
        1px 1px at 40% 70%,
        rgba(255, 255, 255, 0.7) 1px,
        transparent 0
      ),
      radial-gradient(
        1px 1px at 60% 40%,
        rgba(255, 255, 255, 0.8) 1px,
        transparent 0
      ),
      radial-gradient(
        1px 1px at 80% 60%,
        rgba(255, 255, 255, 0.7) 1px,
        transparent 0
      );
    opacity: 0.4;
  }

  h4 {
    color: #e2e8f0;
    margin-top: 0;
  }
`;

const DemoTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #2196f3; /* Changed to a brighter blue color */

  span {
    color: #4caf50; /* Changed to a distinct green color */
    font-size: 0.8em;
  }
`;

const DemoControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.85rem;
  }
`;

const DemoButton = styled.button`
  padding: 0.75rem 1.25rem;
  background: rgba(79, 70, 229, 0.75);
  color: white;
  border: 1px solid rgba(99, 102, 241, 0.5);
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  overflow: hidden;

  &:hover {
    background: rgba(79, 70, 229, 0.85);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px -5px rgba(79, 70, 229, 0.5),
      0 0 15px rgba(99, 102, 241, 0.6);
    text-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
  }

  &:disabled {
    background-color: rgba(148, 163, 184, 0.4);
    border: 1px solid rgba(148, 163, 184, 0.2);
    box-shadow: none;
    cursor: not-allowed;
    transform: none;
  }

  /* Futuristic gradient overlay */
  &:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(129, 140, 248, 0.4) 0%,
      rgba(79, 70, 229, 0.4) 100%
    );
    z-index: -1;
  }
`;

const UserCard = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
  background: rgba(15, 23, 42, 0.4);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  border: 1px solid rgba(148, 163, 184, 0.15);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15), 0 0 10px rgba(99, 102, 241, 0.2);
    border: 1px solid rgba(99, 102, 241, 0.3);
  }

  .avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 1rem;
    object-fit: cover;
    box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
    border: 2px solid rgba(99, 102, 241, 0.2);
  }

  .user-info {
    flex: 1;

    h4 {
      margin: 0 0 0.25rem 0;
      color: #e2e8f0;
    }

    p {
      margin: 0;
      color: #94a3b8;
      font-size: 0.875rem;
    }
  }

  .status {
    margin-left: 1rem;
  }
`;

const VideoCallSystemDemo = () => {
  const { addNotification } = useNotifications();
  const [activeCall, setActiveCall] = useState(false);
  const [incomingCall, setIncomingCall] = useState(null);
  const [isExitingCall, setIsExitingCall] = useState(false);
  const [showAppointmentNotification, setShowAppointmentNotification] =
    useState(false);
  const [currentParticipant, setCurrentParticipant] = useState(null);

  // Mock users data
  const users = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Student",
      status: "online",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    },
    {
      id: 2,
      name: "Michael Brown",
      role: "PRO Student",
      status: "online",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    },
    {
      id: 3,
      name: "David Wilson",
      role: "Student",
      status: "offline",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    },
  ];
  // Mock appointment data
  const mockAppointment = {
    id: 1,
    user: {
      name: "Sarah Johnson",
      role: "Student",
    },
    status: "accepted",
    date: "2025-05-15T14:00:00",
    topic: "Career Guidance Session",
  };
  // Automatically trigger appointment notification and incoming call when component mounts
  useEffect(() => {
    // Flag to ensure this only runs once per component mount
    const hasRun = sessionStorage.getItem("appointmentNotificationShown");

    if (!hasRun) {
      // Mark notification as shown
      sessionStorage.setItem("appointmentNotificationShown", "true");

      // Show appointment notification after 10 seconds
      const appointmentTimer = setTimeout(() => {
        setShowAppointmentNotification(true);
      }, 10000);
      // Simulate incoming call after 20 seconds
      const callTimer = setTimeout(() => {
        // Force an incoming call regardless of other states
        simulateIncomingCall(users[0]);
      }, 20000);

      return () => {
        clearTimeout(appointmentTimer);
        clearTimeout(callTimer);
      };
    }
  }, []);
  // Clean up session storage when leaving the appointments tab
  useEffect(() => {
    return () => {
      // This will run when component unmounts
      sessionStorage.removeItem("appointmentNotificationShown");
    };
  }, []);

  // Function to simulate an incoming call
  const simulateIncomingCall = (user) => {
    setIncomingCall(user);
  };

  // Function to handle appointment notification
  const showAppointmentAccepted = () => {
    setShowAppointmentNotification(true);
  };

  // Function to handle starting a call
  const startCall = (user) => {
    setCurrentParticipant(user);
    setActiveCall(true);

    addNotification({
      title: "Call Started",
      message: `You started a call with ${user.name}`,
      type: "info",
    });
  };

  // Function to handle ending a call
  const endCall = () => {
    setActiveCall(false);
    setCurrentParticipant(null);
  };

  // Function to handle accepting an incoming call
  const acceptCall = (caller) => {
    setCurrentParticipant(caller);
    setActiveCall(true);
    setIncomingCall(null);
  }; // Automatically dismiss incoming call after 8 seconds
  useEffect(() => {
    if (incomingCall && !isExitingCall) {
      const autoRejectTimer = setTimeout(() => {
        setIsExitingCall(true);

        // Wait for animation to complete before removing
        setTimeout(() => {
          setIncomingCall(null);
          setIsExitingCall(false);
        }, 300);
      }, 8000);

      return () => clearTimeout(autoRejectTimer);
    }
  }, [incomingCall, isExitingCall]);
  // Function to handle rejecting an incoming call
  const rejectCall = () => {
    setIsExitingCall(true);

    // Wait for animation to complete before removing
    setTimeout(() => {
      setIncomingCall(null);
      setIsExitingCall(false);
    }, 300);
  };
  return (
    <div>
      <DemoTitle>Video Appointments System</DemoTitle>
      <DemoContainer>
        <h4>Available Users</h4>
        {users.map((user) => (
          <UserCard key={user.id}>
            <img src={user.avatar} alt={user.name} className="avatar" />
            <div className="user-info">
              <h4>{user.name}</h4>
              <p>{user.role}</p>
            </div>
            <div className="status">
              <OnlineStatusIndicator isOnline={user.status === "online"} />
            </div>
            <DemoButton
              onClick={() => startCall(user)}
              disabled={activeCall || user.status !== "online"}
            >
              Call
            </DemoButton>
          </UserCard>
        ))}
      </DemoContainer>
      {/* Video Call Interface */}
      {activeCall && currentParticipant && (
        <VideoCallInterface
          participant={currentParticipant}
          onEndCall={endCall}
        />
      )}{" "}
      {/* Incoming Call Notification */}
      {incomingCall && (
        <VideoCallNotification
          caller={incomingCall}
          onAccept={acceptCall}
          onReject={rejectCall}
          isExiting={isExitingCall}
        />
      )}
      {/* Appointment Notification */}
      {showAppointmentNotification && (
        <AppointmentNotification
          appointment={mockAppointment}
          onClose={() => setShowAppointmentNotification(false)}
        />
      )}
    </div>
  );
};

export default VideoCallSystemDemo;
