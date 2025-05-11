import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  overflow: hidden;
`;

const ChatHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid #E0E0E0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #FAFAFA;
  
  h3 {
    margin: 0;
    font-size: 1rem;
    color: #263238;
  }
  
  span {
    background: #4CAF50;
    color: white;
    font-size: 0.75rem;
    padding: 0.25rem 0.5rem;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      background: currentColor;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
  }

  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Message = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  
  .header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    .name {
      font-weight: 500;
      color: #263238;
    }
    
    .time {
      font-size: 0.75rem;
      color: #757575;
    }
  }
  
  .content {
    color: #37474F;
    font-size: 0.875rem;
    line-height: 1.4;
    word-break: break-word;
  }
`;

const InputContainer = styled.div`
  padding: 1rem;
  border-top: 1px solid #E0E0E0;
  display: flex;
  gap: 0.5rem;
`;

const Input = styled.input`
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-size: 0.875rem;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
  }
`;

const SendButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #1976D2;
  }
  
  &:disabled {
    background: #BDBDBD;
    cursor: not-allowed;
  }
`;

// Mock data for demonstration
const mockMessages = [
  { id: 1, user: 'Alice Chen', content: 'Great session! Looking forward to learning more.', time: '2:30 PM' },
  { id: 2, user: 'Mohammed Ali', content: 'Could you explain the previous slide in more detail?', time: '2:32 PM' },
  { id: 3, user: 'Sarah Johnson', content: 'The practical example really helped clarify things.', time: '2:35 PM' },
  { id: 4, user: 'David Kim', content: 'Love how interactive this workshop is!', time: '2:36 PM' },
  { id: 5, user: 'Fatima Hassan', content: 'Does anyone have experience implementing this in a real project?', time: '2:38 PM' }
];

const LiveChat = ({ onlineCount = 0 }) => {
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: Date.now(),
      user: 'You',
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <ChatContainer>
      <ChatHeader>
        <h3>Live Chat</h3>
        <span>{onlineCount} online</span>
      </ChatHeader>
      
      <MessagesContainer>
        {messages.map(message => (
          <Message key={message.id} isOwnMessage={message.user === 'You'}>
            <div className="header">
              <span className="name">{message.user}</span>
              <span className="time">{message.time}</span>
            </div>
            <div className="content">{message.content}</div>
          </Message>
        ))}
        <div ref={messagesEndRef} />
      </MessagesContainer>
      
      <InputContainer>
        <Input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <SendButton onClick={handleSend} disabled={!newMessage.trim()}>
          Send
        </SendButton>
      </InputContainer>
    </ChatContainer>
  );
};

export default LiveChat;
