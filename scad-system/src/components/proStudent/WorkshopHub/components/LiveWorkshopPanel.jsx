import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import VideoPlayer from './VideoPlayer';
import LiveChat from './LiveChat';
import Notes from './Notes';
import { useUI } from '../../../../contexts/UIContext';
import { 
  Card as BaseCard, 
  glassDeep,
  // Removed unused import: OutlineButton
  IconButton 
} from '../../../../styles/components';

const PanelOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme }) => theme.colors.primary};
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primaryDark};
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textOnDark};
`;

const Title = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.textOnDark};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const StatusBadge = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.success};
  background: ${({ theme }) => theme.colors.successLight};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const StatusIndicator = styled.span`
  width: 8px;
  height: 8px;
  background: ${({ theme }) => theme.colors.success};
  border-radius: 50%;
  animation: pulse 2s infinite;

  @keyframes pulse {
    0% {
      opacity: 0.5;
      transform: scale(0.8);
    }
    50% {
      opacity: 1;
      transform: scale(1.2);
    }
    100% {
      opacity: 0.5;
      transform: scale(0.8);
    }
  }
`;

const CloseButton = styled(IconButton)`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textOnDark};
  margin-left: ${({ theme }) => theme.spacing.sm};
  
  &:hover {
    color: ${({ theme }) => theme.colors.textOnDark};
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  height: calc(100vh - 64px);
  overflow: hidden;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const MainSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  overflow: hidden;
  min-height: 0;
`;

const SideSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  overflow: hidden;
  min-height: 0;
`;

const TabContainer = styled.div`
  display: flex;
  background: ${({ theme }) => theme.colors.backgroundLight};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Tab = styled.button`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.sm};
  border: none;
  background: ${props => props.active ? props.theme.colors.surface : 'transparent'};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${props => props.active ? props.theme.colors.textPrimary : props.theme.colors.textSecondary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background: ${props => props.active ? props.theme.colors.surface : props.theme.colors.surfaceHover};
  }
`;

const ParticipantsList = styled(BaseCard)`
  padding: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  height: 100%;
  overflow: auto;
  ${glassDeep}
`;

const ParticipantCount = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ParticipantItem = styled.div`
  padding: ${({ theme }) => theme.spacing.sm};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.divider};
  
  &:last-child {
    border-bottom: none;
  }
`;

const ParticipantAvatar = styled.div`
  width: 32px;
  height: 32px;
  background: ${({ theme }) => theme.colors.backgroundLight};
  border-radius: 50%;
`;

const LiveWorkshopPanel = ({ workshop, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem(`workshop-notes-${workshop.id}`) || '';
  });
  const { setWorkshopModalOpen } = useUI();

  useEffect(() => {
    // Set modal open when component mounts
    setWorkshopModalOpen(true);
    
    // Set modal closed when component unmounts
    return () => setWorkshopModalOpen(false);
  }, [setWorkshopModalOpen]);

  const handleSaveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem(`workshop-notes-${workshop.id}`, newNotes);
  };

  return (
    <PanelOverlay>
      <Header>
        <Title>
          {workshop.title}
          <StatusBadge>
            <StatusIndicator />
            Live Now
          </StatusBadge>
        </Title>
      </Header>
      
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-start',
        padding: '0 16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </div>
      
      <Content>
        <MainSection>
          <VideoPlayer
            src={workshop.meetingLink}
            poster={workshop.thumbnailUrl}
            isLive={true}
            style={{
              width: '100%',
              aspectRatio: '16/9',
              backgroundColor: '#000'
            }}
          />
          <Notes
            workshopId={workshop.id}
            initialValue={notes}
            onSave={handleSaveNotes}
            style={{
              marginTop: '1rem',
              height: '200px'
            }}
          />
        </MainSection>
        
        <SideSection>
          <TabContainer>
            <Tab
              active={activeTab === 'chat'}
              onClick={() => setActiveTab('chat')}
            >
              Live Chat
            </Tab>
            <Tab
              active={activeTab === 'participants'}
              onClick={() => setActiveTab('participants')}
            >
              Participants ({workshop.currentAttendees})
            </Tab>
          </TabContainer>
          
          {activeTab === 'chat' ? (
            <LiveChat onlineCount={workshop.currentAttendees} />
          ) : (
            <ParticipantsList>
              <ParticipantCount>
                {workshop.currentAttendees} participants in session
              </ParticipantCount>
              {Array.from({ length: workshop.currentAttendees }).map((_, i) => (
                <ParticipantItem key={i}>
                  <ParticipantAvatar />
                  <div>Participant {i + 1}</div>
                </ParticipantItem>
              ))}
            </ParticipantsList>
          )}
        </SideSection>
      </Content>
    </PanelOverlay>
  );
};

export default LiveWorkshopPanel;
