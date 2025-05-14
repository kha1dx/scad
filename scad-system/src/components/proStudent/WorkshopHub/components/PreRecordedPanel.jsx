import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import VideoPlayer from './VideoPlayer';
import Notes from './Notes';
import { useUI } from '../../../../contexts/UIContext';
import theme from '../../../../styles/theme';
import { 
  Card as BaseCard, 
  glassDeep, 
  IconButton 
} from '../../../../styles/components';

const PanelOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme: propTheme }) => (propTheme || theme).colors.primary};
  z-index: ${({ theme: propTheme }) => (propTheme || theme).zIndex.modal};
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  border-bottom: 1px solid ${({ theme: propTheme }) => (propTheme || theme).colors.primaryDark};
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme: propTheme }) => (propTheme || theme).colors.primary};
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
`;

const Title = styled.h2`
  margin: 0;
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.lg};
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
`;

const CloseButton = styled(IconButton)`
  font-size: 1.5rem;
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
  margin-left: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
  
  &:hover {
    color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Content = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  height: calc(100vh - 64px);
  overflow: hidden;
  
  @media (max-width: ${({ theme: propTheme }) => (propTheme || theme).breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const MainSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
`;

const ChaptersList = styled(BaseCard)`
  ${glassDeep}
  overflow: hidden;
`;

const ChapterItem = styled.button`
  width: 100%;
  padding: ${({ theme: propTheme }) => `${(propTheme || theme).spacing.md} ${(propTheme || theme).spacing.lg}`};
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  border-bottom: 1px solid ${({ theme: propTheme }) => (propTheme || theme).colors.divider};
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: ${({ theme: propTheme }) => (propTheme || theme).colors.surfaceHover};
  }
  
  .time {
    color: ${({ theme: propTheme }) => (propTheme || theme).colors.primary};
    font-weight: ${({ theme: propTheme }) => (propTheme || theme).typography.fontWeight.medium};
    min-width: 4rem;
  }
  
  .title {
    color: ${({ theme: propTheme }) => (propTheme || theme).colors.textPrimary};
  }
  
  &.current {
    background: ${({ theme: propTheme }) => (propTheme || theme).colors.primaryLight};
    
    .time, .title {
      color: ${({ theme: propTheme }) => (propTheme || theme).colors.primaryDark};
    }
  }
`;

const NotesSection = styled.div`
  height: 100%;
  overflow: hidden;
`;

const PreRecordedPanel = ({ workshop, onClose }) => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const videoRef = React.useRef(null);
  const { setWorkshopModalOpen } = useUI();
  
  useEffect(() => {
    // Set modal open when component mounts
    setWorkshopModalOpen(true);
    
    // Set modal closed when component unmounts
    return () => setWorkshopModalOpen(false);
  }, [setWorkshopModalOpen]);
  
  const handleChapterClick = (index, time) => {
    setCurrentChapter(index);
    if (videoRef.current) {
      const [minutes, seconds] = time.split(':').map(Number);
      videoRef.current.currentTime = minutes * 60 + seconds;
      videoRef.current.play();
    }
  };
  
  return (
    <PanelOverlay>
      <Header>
        <Title>{workshop.title}</Title>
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
            ref={videoRef}
            src={workshop.videoUrl}
            poster={workshop.thumbnailUrl}
          />
          
          {workshop.chapters && (
            <ChaptersList>
              {workshop.chapters.map((chapter, index) => (
                <ChapterItem
                  key={index}
                  className={currentChapter === index ? 'current' : ''}
                  onClick={() => handleChapterClick(index, chapter.time)}
                >
                  <span className="time">{chapter.time}</span>
                  <span className="title">{chapter.title}</span>
                </ChapterItem>
              ))}
            </ChaptersList>
          )}
        </MainSection>
        
        <NotesSection>
          <Notes
            workshopId={workshop.id}
            onSave={notes => {
              // In a real app, this would save to a backend
              console.log('Saving notes:', notes);
            }}
          />
        </NotesSection>
      </Content>
    </PanelOverlay>
  );
};

export default PreRecordedPanel;
