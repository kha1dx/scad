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
      case 'live':
        return '#FF5722';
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

const VideoSection = styled.div`
  margin-bottom: 2rem;
`;

const VideoPlayer = styled.div`
  margin-bottom: 1rem;
`;

const VideoControls = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ChatSection = styled.div`
  margin-top: 1rem;
`;

const ChatMessages = styled.div`
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 1rem;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 0.5rem;
  background: #FAFAFA;
`;

const ChatMessage = styled.div`
  margin-bottom: 0.5rem;
  p {
    margin: 0;
  }
`;

const ChatInput = styled.div`
  display: flex;
  gap: 0.5rem;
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

const PrerequisitesList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: #37474F;
`;

const NotesSection = styled.div`
  margin-bottom: 2rem;
  textarea {
    width: 100%;
    height: 100px;
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    border: 1px solid #E0E0E0;
    border-radius: 8px;
    resize: none;
  }
`;

const ChaptersList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  list-style: none;
`;

const ChapterItem = styled.li`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  padding: 0.5rem;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  background: #FAFAFA;
  &:hover {
    background: #E0E0E0;
  }
`;

const CompletedSection = styled.div`
  margin-bottom: 2rem;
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
  onJoin, 
  onWatch,
  onViewNotes,
  isRegistered,
  isCompleted,
  completedData
}) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [notes, setNotes] = useState('');
  const [videoRef, setVideoRef] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const handleRegister = async () => {
    if (isRegistered) return;
    setIsRegistering(true);
    await onRegister(workshop);
    setIsRegistering(false);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    setChatMessages(prev => [...prev, { 
      id: Date.now(),
      user: 'You',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString()
    }]);
    setNewMessage('');
  };

  const handleSaveNotes = () => {
    localStorage.setItem(`workshop-notes-${workshop.id}`, notes);
  };

  const handleChapterClick = (time) => {
    if (videoRef) {
      const [minutes, seconds] = time.split(':').map(Number);
      videoRef.currentTime = minutes * 60 + seconds;
      videoRef.play();
    }
  };

  const getWorkshopStatus = () => {
    if (isCompleted) return 'completed';
    if (workshop.type === 'recorded' || workshop.type === 'pre-recorded') return 'recorded';
    if (isRegistered && workshop.type === 'live') return 'live';
    return 'upcoming';
  };

  const status = getWorkshopStatus();

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        
        <WorkshopTitle>{workshop.title}</WorkshopTitle>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <WorkshopStatus status={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </WorkshopStatus>
          {isRegistered && !isCompleted && (
            <WorkshopStatus status="registered">
              Registered
            </WorkshopStatus>
          )}
        </div>

        {/* Video Player Section */}
        {(status === 'recorded' || (status === 'live' && isRegistered)) && (
          <VideoSection>
            <VideoPlayer>
              <video
                ref={setVideoRef}
                controls
                src={workshop.videoUrl}
                poster={workshop.thumbnailUrl}
              >
                Your browser does not support the video tag.
              </video>
              {status === 'recorded' && (
                <VideoControls>
                  <Button onClick={() => videoRef?.requestFullscreen()}>
                    Full Screen
                  </Button>
                  <Button onClick={() => videoRef?.play()}>
                    Play
                  </Button>
                  <Button onClick={() => videoRef?.pause()}>
                    Pause
                  </Button>
                  <Button onClick={() => { videoRef.pause(); videoRef.currentTime = 0; }}>
                    Stop
                  </Button>
                </VideoControls>
              )}
            </VideoPlayer>

            {status === 'live' && (
              <ChatSection>
                <ChatMessages>
                  {chatMessages.map(message => (
                    <ChatMessage key={message.id}>
                      <strong>{message.user}</strong> ({message.timestamp})
                      <p>{message.text}</p>
                    </ChatMessage>
                  ))}
                </ChatMessages>
                <ChatInput>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage}>Send</Button>
                </ChatInput>
              </ChatSection>
            )}
          </VideoSection>
        )}

        {/* Workshop Information */}
        <WorkshopInfo>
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
            <p>{workshop.time}</p>
          </InfoItem>
          <InfoItem>
            <h4>Presenter</h4>
            <p>{workshop.presenter}</p>
          </InfoItem>
          {!isCompleted && (
            <InfoItem>
              <h4>Capacity</h4>
              <p>{workshop.currentAttendees} / {workshop.maxAttendees} registered</p>
            </InfoItem>
          )}
          {workshop.price !== undefined && !isCompleted && (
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
              <h3>About the Presenter</h3>
              <p>{workshop.presenterBio}</p>
            </>
          )}
          
          {workshop.prerequisites && workshop.prerequisites.length > 0 && (
            <>
              <h3>Prerequisites</h3>
              <PrerequisitesList>
                {workshop.prerequisites.map((prerequisite, index) => (
                  <li key={index}>{prerequisite}</li>
                ))}
              </PrerequisitesList>
            </>
          )}
        </Description>

        {/* Notes Section */}
        {(status === 'live' || status === 'recorded') && (
          <NotesSection>
            <h3>Workshop Notes</h3>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Take notes during the workshop..."
            />
            <Button onClick={handleSaveNotes}>Save Notes</Button>
          </NotesSection>
        )}

        {/* Chapters Section */}
        {workshop.chapters && (
          <>
            <h3>Workshop Chapters</h3>
            <ChaptersList>
              {workshop.chapters.map((chapter, index) => (
                <ChapterItem
                  key={index}
                  onClick={() => handleChapterClick(chapter.time)}
                >
                  <span>{chapter.time}</span>
                  <span>{chapter.title}</span>
                </ChapterItem>
              ))}
            </ChaptersList>
          </>
        )}

        {/* Completed Workshop Section */}
        {isCompleted && completedData && (
          <CompletedSection>
            <h3>Your Workshop Experience</h3>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              color: '#FFA000',
              marginBottom: '16px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>{'★'.repeat(completedData.rating)}</span>
              <span style={{ color: '#757575' }}>Your Rating</span>
            </div>
            <p style={{ color: '#546E7A' }}>{completedData.feedback}</p>
          </CompletedSection>
        )}
        
        {/* Action Buttons */}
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
          
          {status === 'live' && isRegistered && (
            <Button primary onClick={() => onJoin(workshop)}>
              Join Live Session
            </Button>
          )}
          
          {status === 'recorded' && (
            <Button primary onClick={() => onWatch(workshop)}>
              Watch Recording
            </Button>
          )}
          
          {isCompleted && completedData?.certificate && (
            <Button primary onClick={() => window.open(`/certificates/${completedData.certificate}`, '_blank')}>
              View Certificate
            </Button>
          )}
          
          <Button onClick={onClose}>Close</Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default WorkshopModal;
