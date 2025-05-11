import React, { useState } from 'react';
import styled from 'styled-components';
import VideoPlayer from './VideoPlayer';
import LiveChat from './LiveChat';
import Notes from './Notes';

const PanelOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #FFFFFF;
  z-index: 2000;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  padding: 1rem;
  border-bottom: 1px solid #E0E0E0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.25rem;
  color: #263238;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #546E7A;
  padding: 0.5rem;
  
  &:hover {
    color: #263238;
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  height: calc(100vh - 64px);
  overflow: hidden;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const MainSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  min-height: 0;
`;

const SideSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  min-height: 0;
`;

const TabContainer = styled.div`
  display: flex;
  background: #F5F5F5;
  border-radius: 8px;
  padding: 0.25rem;
  margin-bottom: 0.5rem;
`;

const Tab = styled.button`
  flex: 1;
  padding: 0.5rem;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  border-radius: 6px;
  color: ${props => props.active ? '#263238' : '#546E7A'};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.active ? 'white' : '#E0E0E0'};
  }
`;

const LiveWorkshopPanel = ({ workshop, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem(`workshop-notes-${workshop.id}`) || '';
  });

  const handleSaveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem(`workshop-notes-${workshop.id}`, newNotes);
  };

  return (
    <PanelOverlay>
      <Header>
        <Title>
          {workshop.title}
          <span style={{
            fontSize: '0.875rem',
            color: '#4CAF50',
            background: '#E8F5E9',
            padding: '0.25rem 0.75rem',
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              background: '#4CAF50',
              borderRadius: '50%',
              animation: 'pulse 2s infinite'
            }} />
            Live Now
          </span>
        </Title>
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </Header>
      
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
            <div style={{
              padding: '1rem',
              color: '#546E7A',
              fontSize: '0.875rem',
              background: 'white',
              border: '1px solid #E0E0E0',
              borderRadius: '8px',
              height: '100%',
              overflow: 'auto'
            }}>
              <div style={{ fontWeight: '500', marginBottom: '1rem' }}>
                {workshop.currentAttendees} participants in session
              </div>
              {Array.from({ length: workshop.currentAttendees }).map((_, i) => (
                <div key={i} style={{
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  borderBottom: i < workshop.currentAttendees - 1 ? '1px solid #E0E0E0' : 'none'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    background: '#E0E0E0',
                    borderRadius: '50%'
                  }} />
                  <div>Participant {i + 1}</div>
                </div>
              ))}
            </div>
          )}
        </SideSection>
      </Content>
    </PanelOverlay>
  );
};

export default LiveWorkshopPanel;
