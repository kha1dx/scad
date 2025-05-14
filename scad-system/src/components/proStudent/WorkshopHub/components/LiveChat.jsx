import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import theme from '../../../../styles/theme';
import { 
  Card, 
  glassDeep,
  Input,
  PrimaryButton
} from '../../../../styles/components';

const ChatContainer = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  ${glassDeep}
`;

const ChatHeader = styled.div`
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  border-bottom: 1px solid ${({ theme: propTheme }) => (propTheme || theme).colors.divider};
  display: flex;
  align-items: center;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
  background: ${({ theme: propTheme }) => (propTheme || theme).colors.backgroundLight};
  
  h3 {
    margin: 0;
    font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.md};
    color: ${({ theme: propTheme }) => (propTheme || theme).colors.textPrimary};
  }
`;

const OnlineCounter = styled.span`
  background: ${({ theme: propTheme }) => (propTheme || theme).colors.success};
  color: ${({ theme: propTheme }) => (propTheme || theme).colors.textOnDark};
  font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.xs};
  padding: ${({ theme: propTheme }) => `${(propTheme || theme).spacing.xs} ${(propTheme || theme).spacing.sm}`};
  border-radius: ${({ theme: propTheme }) => (propTheme || theme).borderRadius.pill};
  display: flex;
  align-items: center;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.xs};
  
  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: white;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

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

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
`;

const Message = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.xs};
  
  .header {
    display: flex;
    align-items: center;
    gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
    
    .name {
      font-weight: ${({ theme: propTheme }) => (propTheme || theme).typography.fontWeight.medium};
      color: ${({ theme: propTheme }) => (propTheme || theme).colors.textPrimary};
    }
    
    .time {
      color: ${({ theme: propTheme }) => (propTheme || theme).colors.textSecondary};
      font-size: ${({ theme: propTheme }) => (propTheme || theme).typography.fontSize.xs};
    }
  }
  
  .content {
    color: ${({ theme: propTheme }) => (propTheme || theme).colors.textPrimary};
    line-height: ${({ theme: propTheme }) => (propTheme || theme).typography.lineHeight.normal};
  }
`;

const InputContainer = styled.div`
  padding: ${({ theme: propTheme }) => (propTheme || theme).spacing.md};
  border-top: 1px solid ${({ theme: propTheme }) => (propTheme || theme).colors.divider};
  display: flex;
  gap: ${({ theme: propTheme }) => (propTheme || theme).spacing.sm};
`;



const SendButton = styled(PrimaryButton)`
  white-space: nowrap;
  
  &:disabled {
    background: ${({ theme: propTheme }) => (propTheme || theme).colors.textDisabled};
    cursor: not-allowed;
  }
`;

// Mock data for demonstration
const mockMessages = [
  { id: 1, user: 'Alice Chen', content: 'Great session! Looking forward to learning more.', time: '2:30 PM' },
  { id: 2, user: 'Mohammed Ali', content: 'Could you explain the previous slide in more detail?', time: '2:32 PM' },
  { id: 3, user: 'Sarah Johnson', content: 'The practical example really helped clarify things.', time: '2:35 PM' },
];

const LiveChat = ({ onlineCount }) => {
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
    
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        user: 'You',
        content: newMessage.trim(),
        time: new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: 'numeric',
        }).format(new Date()),
      },
    ]);
    setNewMessage('');
  };

  return (
    <ChatContainer>
      <ChatHeader>
        <h3>Live Chat</h3>
        <OnlineCounter>{onlineCount} online</OnlineCounter>
      </ChatHeader>
      
      <MessagesContainer>
        {messages.map((message) => (
          <Message key={message.id}>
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
