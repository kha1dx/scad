import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNotifications } from '../../../contexts/NotificationContext';
import {
  VideoCallInterface,
  VideoCallNotification,
  AppointmentNotification,
  OnlineStatusIndicator
} from './index';

// Styled components for the demo container
const DemoContainer = styled.div`
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #f9f9f9;
  margin-bottom: 2rem;
`;

const DemoTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const DemoControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const DemoButton = styled.button`
  padding: 0.75rem 1.25rem;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #1976d2;
  }
  
  &:disabled {
    background-color: #b0bec5;
    cursor: not-allowed;
  }
`;

const UserCard = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 1rem;
  
  .avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 1rem;
    object-fit: cover;
  }
  
  .user-info {
    flex: 1;
    
    h4 {
      margin: 0 0 0.25rem 0;
    }
    
    p {
      margin: 0;
      color: #7f8c8d;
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
  const [showAppointmentNotification, setShowAppointmentNotification] = useState(false);
  const [currentParticipant, setCurrentParticipant] = useState(null);
  
  // Mock users data
  const users = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Student',
      status: 'online',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 2,
      name: 'Michael Brown',
      role: 'PRO Student',
      status: 'online',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 3,
      name: 'David Wilson',
      role: 'Student',
      status: 'offline',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  ];
  
  // Mock appointment data
  const mockAppointment = {
    id: 1,
    user: {
      name: 'Sarah Johnson',
      role: 'Student'
    },
    status: 'accepted',
    date: '2025-05-15T14:00:00',
    topic: 'Career Guidance Session'
  };
  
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
      title: 'Call Started',
      message: `You started a call with ${user.name}`,
      type: 'info'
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
  };
  
  // Function to handle rejecting an incoming call
  const rejectCall = () => {
    setIncomingCall(null);
  };
  
  return (
    <div>
      <DemoTitle>
        Video Call System
        <span>SCAD Office View</span>
      </DemoTitle>
      
      <DemoContainer>
        <h4>Controls</h4>
        <DemoControls>
          <DemoButton 
            onClick={() => simulateIncomingCall(users[0])} 
            disabled={activeCall || incomingCall}
          >
            Simulate Incoming Call
          </DemoButton>
          <DemoButton 
            onClick={showAppointmentAccepted}
            disabled={showAppointmentNotification}
          >
            Show Appointment Notification
          </DemoButton>
        </DemoControls>
        
        <h4>Available Users</h4>
        {users.map(user => (
          <UserCard key={user.id}>
            <img src={user.avatar} alt={user.name} className="avatar" />
            <div className="user-info">
              <h4>{user.name}</h4>
              <p>{user.role}</p>
            </div>
            <div className="status">
              <OnlineStatusIndicator isOnline={user.status === 'online'} />
            </div>
            <DemoButton 
              onClick={() => startCall(user)} 
              disabled={activeCall || user.status !== 'online'}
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
      )}
      
      {/* Incoming Call Notification */}
      {incomingCall && (
        <VideoCallNotification 
          caller={incomingCall}
          onAccept={acceptCall}
          onReject={rejectCall}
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