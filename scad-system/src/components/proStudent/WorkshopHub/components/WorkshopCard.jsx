import React from 'react';
import styled from 'styled-components';
import { Card as BaseCard } from '../../../../styles/components/common';
import { Button, OutlineButton } from '../../../../styles/components/common/buttons';
import theme from '../../../../styles/theme';

const Card = styled(BaseCard)`
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0;
  background: rgba(15, 23, 42, 0.6);
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const CardImage = styled.div`
  position: relative;
  padding-top: 56.25%; // 16:9 aspect ratio
  background: ${({ theme: propTheme }) => (propTheme || theme).colors.backgroundLight};
  overflow: hidden;
`;

const StatusBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme: propTheme }) => (propTheme || theme).borderRadius.pill};
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.sm};
  font-weight: ${({ theme: propTheme }) => (propTheme || theme).typography.fontWeight.medium};
  background: ${({ theme: propTheme, status }) => {
    const currTheme = propTheme || theme;
    switch (status) {
      case 'live':
      case 'in-progress':
        return currTheme.colors.gradientPrimary;
      case 'upcoming':
        return currTheme.colors.gradientWarning;
      case 'pre-recorded':
        return currTheme.colors.gradientSuccess;
      default:
        return currTheme.colors.gradientPrimary;
    }
  }};
  backdrop-filter: blur(8px);
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnPrimary};
  box-shadow: ${({ theme: propTheme }) => (propTheme || theme).shadows.sm};
`;

const CardContent = styled.div`
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.lg};
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Title = styled.h3`
  margin: 0 0 ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.lg};
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-weight: ${({ theme: propTheme }) => (propTheme || theme).typography.fontWeight.semibold};
`;

const Info = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.sm};
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
  margin-bottom: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
`;

const Description = styled.p`
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.sm};
  margin-bottom: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: ${({ theme: propTheme }) => (propTheme || theme).typography.lineHeight.normal};
`;

const ButtonsContainer = styled.div`
  display: flex;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
  margin-top: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
`;

const ActionButton = styled(Button)`
  flex: 1;
`;

const ViewDetailsButton = styled(OutlineButton)`
  flex: 1;
`;

const CapacityBar = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: ${({ theme: propTheme }) => (propTheme || theme).borderRadius.sm};
  overflow: hidden;
  margin-bottom: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
`;

const CapacityFill = styled.div`
  height: 100%;
  width: ${({ current, max }) => (current / max) * 100}%;
  background: ${({ isFull, theme: propTheme }) => (isFull ? (propTheme || theme).colors.error : (propTheme || theme).colors.success)};
  transition: width 0.3s ease;
`;

const CapacityText = styled.div`
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.xs};
  color: ${({ isFull, theme: propTheme }) => (isFull ? (propTheme || theme).colors.error : (propTheme || theme).colors.textSecondary)};
  font-weight: ${({ theme: propTheme }) => (propTheme || theme).typography.fontWeight.medium};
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
    <Card onClick={() => onClick(workshop)}>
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
              color: workshop.price === 0 ? 'rgba(16, 185, 129, 0.9)' : 'rgba(255, 255, 255, 0.9)',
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
              color: '#FFC107'
            }}>
              <span>{'★'.repeat(Math.round(workshop.rating || 0))}</span>
              {!isCompleted && (
                <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                  ({workshop.reviews?.length || 0})
                </span>
              )}
            </div>
          )}
          
          <ButtonsContainer>
            <ViewDetailsButton onClick={handleViewDetails}>
              View Details
            </ViewDetailsButton>
            {actionButton.show && (
              <ActionButton 
                onClick={(e) => {
                  e.stopPropagation();
                  onClick(workshop);
                }}
                disabled={actionButton.disabled}
              >
                {actionButton.label}
              </ActionButton>
            )}
          </ButtonsContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkshopCard;
