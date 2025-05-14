import React from 'react';
import styled from 'styled-components';
import VideoPlayer from './VideoPlayer';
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
  flex: 1;
  display: grid;
  grid-template-columns: 3fr 1fr;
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
`;

const ChaptersList = styled.div`
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  overflow: hidden;
`;

const ChapterItem = styled.button`
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid #E0E0E0;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: #F5F5F5;
  }
  
  .time {
    color: #2196F3;
    font-weight: 500;
    min-width: 4rem;
  }
  
  .title {
    color: #37474F;
  }
  
  &.current {
    background: #E3F2FD;
    
    .time, .title {
      color: #1976D2;
    }
  }
`;

const NotesSection = styled.div`
  height: 100%;
  overflow: hidden;
`;

const PreRecordedPanel = ({ workshop, onClose }) => {
  const [currentChapter, setCurrentChapter] = React.useState(0);
  const videoRef = React.useRef(null);
  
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
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </Header>
      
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
