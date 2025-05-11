import React, { useState } from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  padding: 20px;
  backdrop-filter: blur(3px);
`;

const ModalContent = styled.div`
  background-color: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  padding: 28px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #546E7A;
  z-index: 1;
  
  &:hover {
    color: #263238;
  }
`;

const WorkshopTitle = styled.h2`
  margin: 0 0 1rem;
  color: #263238;
  font-size: 1.75rem;
`;

const WorkshopStatus = styled.div`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: ${({ status }) => {
  switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'in-progress':
        return '#2196F3';  // Changed from #FF5722 to a more appropriate blue
      case 'recorded':
        return '#2196F3';
      case 'registered':
        return '#FFC107';
      default:
        return '#9E9E9E';
    }
  }};
  color: #FFFFFF;
  border-radius: 1rem;
  font-size: 0.875rem;
`;

const WorkshopInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const InfoItem = styled.div`
  h4 {
    margin: 0 0 0.25rem;
    color: #546E7A;
    font-size: 0.875rem;
  }
  
  p {
    margin: 0;
    color: #263238;
    font-weight: 500;
  }
`;

const Description = styled.div`
  margin-bottom: 2rem;
  h3 {
    color: #263238;
    margin-bottom: 0.5rem;
  }
  p {
    color: #37474F;
    line-height: 1.6;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: ${({ primary }) => (primary ? '#2196F3' : '#E0E0E0')};
  color: ${({ primary }) => (primary ? '#FFFFFF' : '#263238')};
  &:hover {
    background: ${({ primary }) => (primary ? '#1976D2' : '#BDBDBD')};
  }
`;

const WorkshopModal = ({ 
  workshop, 
  onClose, 
  onRegister, 
  onUnregister,
  onJoin,
  isRegistered,
  completedData 
}) => {
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async () => {
    setIsRegistering(true);
    await onRegister(workshop);
    setIsRegistering(false);
  };

  const handleUnregister = () => {
    onUnregister(workshop);
  };

  const handleJoinSession = () => {
    if (workshop.meetingLink) {
      onJoin(workshop);
    }
  };

  const getWorkshopStatus = () => {
    if (completedData && workshop.type !== 'live') return 'completed';
    
    const now = new Date();
    const [startTime, endTime] = workshop.time.split(' - ');
    const workshopDate = new Date(`${workshop.date} ${startTime}`);
    const workshopEndDate = new Date(`${workshop.date} ${endTime}`);
    if (workshop.type === 'live') {
      return 'in-progress';
    }
    
    if (workshop.type === 'recorded' || workshop.type === 'pre-recorded') {
      return 'recorded';
    }
    if (now < workshopDate) {
      return 'upcoming';
    }
    
    return 'completed';
  };

  const status = getWorkshopStatus();
  const [startTime, endTime] = workshop.time.split(' - ');

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        
        <WorkshopTitle>{workshop.title}</WorkshopTitle>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <WorkshopStatus status={status}>
            {status === 'in-progress' ? 'In Progress' : 
             status.charAt(0).toUpperCase() + status.slice(1)}
          </WorkshopStatus>
          {isRegistered && (
            <WorkshopStatus status="registered">
              Registered
            </WorkshopStatus>
          )}
        </div>

        <WorkshopInfo>
          <InfoItem>
            <h4>Category</h4>
            <p>{workshop.category}</p>
          </InfoItem>
          <InfoItem>
            <h4>Date</h4>
            <p>{new Date(workshop.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
          </InfoItem>
          <InfoItem>
            <h4>Time</h4>
            <p>{startTime} - {endTime}</p>
          </InfoItem>
          <InfoItem>
            <h4>Duration</h4>
            <p>{workshop.duration}</p>
          </InfoItem>
          <InfoItem>
            <h4>Instructor</h4>
            <p>{workshop.presenter}</p>
          </InfoItem>
          {workshop.price !== undefined && (
            <InfoItem>
              <h4>Price</h4>
              <p>{workshop.price === 0 ? 'Free' : `$${workshop.price}`}</p>
            </InfoItem>
          )}
        </WorkshopInfo>

        <Description>
          <h3>About this Workshop</h3>
          <p>{workshop.description}</p>
          
          {workshop.presenterBio && (
            <>
              <h3>About the Instructor</h3>
              <p>{workshop.presenterBio}</p>
            </>
          )}
        </Description>

        <ButtonGroup>
          {status === 'upcoming' && !isRegistered && (
            <Button
              primary
              onClick={handleRegister}
              disabled={isRegistering || workshop.currentAttendees >= workshop.maxAttendees}
            >
              {isRegistering ? 'Registering...' : 
               workshop.currentAttendees >= workshop.maxAttendees ? 'Workshop Full' : 
               'Register Now'}
            </Button>
          )}
          
          {status === 'upcoming' && isRegistered && (
            <Button onClick={handleUnregister}>
              Unregister
            </Button>
          )}
          
          {status === 'live' && isRegistered && (
            <Button primary onClick={handleJoinSession}>
              Join Live Session
            </Button>
          )}
          
          {status === 'recorded' && workshop.videoUrl && (
            <Button primary onClick={() => onJoin(workshop)}>
              Watch Recording
            </Button>
          )}
          
          <Button onClick={onClose}>Close</Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default WorkshopModal;
