import React, { useState } from 'react';
import styled from 'styled-components';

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

const Content = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  height: calc(100vh - 64px);
  overflow: hidden;
`;

const MainPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;
`;

const VideoContainer = styled.div`
  aspect-ratio: 16/9;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
`;

const NotesSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  textarea {
    flex: 1;
    padding: 1rem;
    border: 1px solid #E0E0E0;
    border-radius: 8px;
    resize: none;
    font-size: 0.875rem;
    line-height: 1.6;
    
    &:focus {
      outline: none;
      border-color: #2196F3;
    }
  }
`;

const ChatPanel = styled.div`
  display: flex;
  flex-direction: column;
  background: #F5F5F5;
  border-radius: 8px;
  overflow: hidden;
`;

const ChatHeader = styled.div`
  padding: 1rem;
  background: white;
  border-bottom: 1px solid #E0E0E0;
  font-weight: 500;
`;

const ChatMessages = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
`;

const ChatInput = styled.div`
  padding: 1rem;
  background: white;
  border-top: 1px solid #E0E0E0;
  display: flex;
  gap: 0.5rem;
  
  input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #E0E0E0;
    border-radius: 4px;
    
    &:focus {
      outline: none;
      border-color: #2196F3;
    }
  }
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  background: #2196F3;
  color: white;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    background: #1976D2;
  }
`;

const LiveWorkshopPanel = ({ workshop, onClose }) => {
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');

  const handleSaveNote = () => {
    // In a real app, this would save to a backend
    console.log('Saving note:', note);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    // In a real app, this would send to a chat backend
    console.log('Sending message:', message);
    setMessage('');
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
            borderRadius: '1rem'
          }}>Live</span>
        </Title>
        <Button onClick={onClose}>Close</Button>
      </Header>
      
      <Content>
        <MainPanel>
          <VideoContainer>
            {workshop.streamUrl ? (
              <iframe
                src={workshop.streamUrl}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                title="Live Workshop Stream"
              />
            ) : (
              <div style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                Stream starting soon...
              </div>
            )}
          </VideoContainer>
          
          <NotesSection>
            <h3>Workshop Notes</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Take notes during the workshop..."
            />
            <Button onClick={handleSaveNote}>Save Notes</Button>
          </NotesSection>
        </MainPanel>
        
        <ChatPanel>
          <ChatHeader>Live Chat</ChatHeader>
          <ChatMessages>
            {/* Chat messages would be rendered here */}
          </ChatMessages>
          <ChatInput>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage}>Send</Button>
          </ChatInput>
        </ChatPanel>
      </Content>
    </PanelOverlay>
  );
};

export default LiveWorkshopPanel;
