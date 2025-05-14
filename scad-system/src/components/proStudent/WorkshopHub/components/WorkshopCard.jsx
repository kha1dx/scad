import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  height: 100%;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const CardImage = styled.div`
  position: relative;
  padding-top: 56.25%; // 16:9 aspect ratio
  background: ${({ theme }) => theme.backgroundLight};
  overflow: hidden;
`;

const StatusBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  background: ${({ theme, status }) => {
    switch (status) {
      case 'live':
      case 'in-progress':
        return '#2196F3CC';
      case 'upcoming':
        return '#FF9800CC';
      case 'pre-recorded':
        return '#4CAF50CC';
      default:
        return theme.primary + 'CC';
    }
  }};
  color: white;
`;

const CardContent = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Title = styled.h3`
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.textPrimary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Info = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 0.5rem;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.875rem;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
`;

const ButtonsContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
`;

const Button = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  flex: 1;
  
  &.primary {
    background-color: #2196F3;
    color: white;
    
    &:hover {
      background-color: #1976D2;
    }
  }
  
  &.secondary {
    background-color: #F5F5F5;
    color: #37474F;
    
    &:hover {
      background-color: #E0E0E0;
    }
  }
  
  &:disabled {
    background-color: #E0E0E0;
    color: #9E9E9E;
    cursor: not-allowed;
  }
`;

const CapacityBar = styled.div`
  height: 8px;
  background: #E0E0E0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const CapacityFill = styled.div`
  height: 100%;
  width: ${({ current, max }) => (current / max) * 100}%;
  background: ${({ isFull }) => (isFull ? '#D32F2F' : '#4CAF50')};
`;

const CapacityText = styled.div`
  font-size: 0.75rem;
  color: ${({ isFull }) => (isFull ? '#D32F2F' : '#757575')};
  font-weight: 500;
`;

const WorkshopCard = ({ workshop, onClick, onViewDetails, isRegistered, isCompleted }) => {
  const handleViewDetails = (e) => {
    e.stopPropagation();
    onViewDetails(workshop);
  };

  const getWorkshopStatus = () => {
    if (workshop.type === 'live') return 'live';
    if (isRegistered) return 'registered';
    return workshop.type;
  };

  const getActionButton = () => {
    // Get workshop status but don't assign to a variable since it's not used
    getWorkshopStatus();
    
    // Always show Join Now for live workshops
    if (workshop.type === 'live') {
      return {
        show: true,
        label: 'Join Now',
        action: 'join'
      };
    }

    // Handle upcoming workshops
    if (workshop.type === 'upcoming') {
      if (isRegistered) {
        return {
          show: true,
          label: 'Unregister',
          action: 'unregister'
        };
      }
      return {
        show: true,
        label: 'Register',
        action: 'register',
        disabled: workshop.currentAttendees >= workshop.maxAttendees
      };
    }

    // Handle pre-recorded workshops
    if (workshop.type === 'pre-recorded') {
      return {
        show: true,
        label: 'Watch Now',
        action: 'watch'
      };
    }

    return {
      show: false
    };
  };

  const status = getWorkshopStatus();
  const actionButton = getActionButton();

  return (
    <Card>
      <CardImage>
        <img 
          src={workshop.thumbnailUrl} 
          alt={workshop.title}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <StatusBadge status={status}>
          {workshop.type === 'live' ? 'Live' :
           workshop.type === 'upcoming' ? 'Upcoming' :
           workshop.type === 'pre-recorded' ? 'Pre-recorded' :
           status.charAt(0).toUpperCase() + status.slice(1)}
        </StatusBadge>
      </CardImage>
      <CardContent>
        <Title>{workshop.title}</Title>
        <Info>
          <span>
            {new Date(workshop.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric'
            })}
          </span>
          <span>•</span>
          <span>{workshop.time}</span>
        </Info>
        <Info>
          <span>{workshop.presenter}</span>
        </Info>
        
        {!isRegistered && !isCompleted && (
          <Description>{workshop.description}</Description>
        )}
        
        <div style={{ marginTop: 'auto' }}>
          {workshop.price !== undefined && !isCompleted && (
            <div style={{ 
              marginBottom: '0.5rem',
              color: workshop.price === 0 ? '#4CAF50' : '#37474F',
              fontWeight: '500'
            }}>
              {workshop.price === 0 ? 'Free' : `$${workshop.price}`}
            </div>
          )}
          
          {!isRegistered && !isCompleted && (
            <>
              <CapacityBar>
                <CapacityFill 
                  current={workshop.currentAttendees}
                  max={workshop.maxAttendees}
                  isFull={workshop.currentAttendees >= workshop.maxAttendees}
                />
              </CapacityBar>
              <CapacityText isFull={workshop.currentAttendees >= workshop.maxAttendees}>
                {workshop.currentAttendees >= workshop.maxAttendees ? 'Workshop Full' : 
                 `${workshop.currentAttendees} / ${workshop.maxAttendees} registered`}
              </CapacityText>
            </>
          )}
          
          {(isCompleted || workshop.rating > 0) && (
            <div style={{ 
              marginTop: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              color: '#FFA000'
            }}>
              <span>{'★'.repeat(Math.round(workshop.rating || 0))}</span>
              {!isCompleted && (
                <span style={{ color: '#757575' }}>
                  ({workshop.reviews?.length || 0})
                </span>
              )}
            </div>
          )}
          
          <ButtonsContainer>
            <Button className="secondary" onClick={handleViewDetails}>
              View Details
            </Button>
            {actionButton.show && (
              <Button 
                className="primary"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick(workshop);
                }}
                disabled={actionButton.disabled}
              >
                {actionButton.label}
              </Button>
            )}
          </ButtonsContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkshopCard;
