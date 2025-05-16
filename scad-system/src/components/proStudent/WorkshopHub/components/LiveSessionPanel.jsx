import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import VideoPlayer from './VideoPlayer';
import LiveChat from './LiveChat';
import Notes from './Notes';
import { useUI } from '../../../../contexts/UIContext';
import { 
  Card as BaseCard, 
  IconButton 
} from '../../../../styles/components';
import { glassDeep, glassMedium } from '../../../../styles/components/common/glassmorphism';
import { fadeInAnimation, scaleInAnimation } from '../../../../styles/components/common/animations';

const PanelOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(15, 23, 42, 0.95);
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  flex-direction: column;
  animation: ${fadeInAnimation} 0.3s ease-out;
`;

const Header = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textOnDark};
  ${glassDeep}
`;

const Title = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.textOnDark};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  transition: color 0.3s ease;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const CloseButton = styled(IconButton)`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textOnDark};
  margin-left: ${({ theme }) => theme.spacing.sm};
  transition: all 0.3s ease;
  
  &:hover {
    color: ${({ theme }) => theme.colors.textOnDark};
    background: rgba(255, 255, 255, 0.1);
    transform: rotate(90deg);
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  height: calc(100vh - 64px);
  overflow: hidden;
  animation: ${scaleInAnimation} 0.3s ease-out;
  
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
  background: rgba(15, 23, 42, 0.3);
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  ${glassMedium}
`;

const Tab = styled.button`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.sm};
  border: none;
  background: ${props => props.active ? 'rgba(99, 102, 241, 0.2)' : 'transparent'};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${props => props.active ? props.theme.colors.textOnDark : 'rgba(255, 255, 255, 0.7)'};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
    color: ${({ theme }) => theme.colors.textOnDark};
  }
`;

const ResourceCard = styled(BaseCard)`
  padding: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.textOnDark};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  height: 100%;
  overflow: auto;
  ${glassDeep}
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
  
  ul {
    padding: 0;
    list-style: none;
    margin: 0;
  }
  
  li {
    padding: ${({ theme }) => theme.spacing.sm};
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
    }
    
    &:last-child {
      border-bottom: none;
    }
  }
  
  a {
    color: ${({ theme }) => theme.colors.primaryLight};
    text-decoration: none;
    transition: all 0.3s ease;
    
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
      text-decoration: underline;
    }
  }
`;

const LiveSessionPanel = ({ workshop, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const { setWorkshopModalOpen } = useUI();
  
  useEffect(() => {
    // Set modal open when component mounts
    setWorkshopModalOpen(true);
    
    // Set modal closed when component unmounts
    return () => setWorkshopModalOpen(false);
  }, [setWorkshopModalOpen, workshop.id]);

  return (
    <PanelOverlay>
      <Header>
        <Title>{workshop.title}</Title>
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </Header>
      
      <Content>
        <MainSection>
          <VideoPlayer
            src={workshop.meetingLink}
            poster={workshop.thumbnailUrl}
            isLive={true}
          />
          <Notes
            workshopId={workshop.id}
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
              active={activeTab === 'resources'}
              onClick={() => setActiveTab('resources')}
            >
              Resources
            </Tab>
          </TabContainer>
          
          {activeTab === 'chat' ? (
            <LiveChat onlineCount={workshop.currentAttendees || 0} />
          ) : (
            <ResourceCard>
              <ul>
                {workshop.resources?.map((resource, index) => (
                  <li key={index}>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </ResourceCard>
          )}
        </SideSection>
      </Content>
    </PanelOverlay>
  );
};

export default LiveSessionPanel;
