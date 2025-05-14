import React, { useState } from 'react';
import styled from 'styled-components';
import { FiX, FiStar } from 'react-icons/fi';

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  width: 90%;
  z-index: 1000;
`;

const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.textSecondary};
  
  &:hover {
    color: ${({ theme }) => theme.textPrimary};
  }
`;

const Title = styled.h2`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.textPrimary};
`;

const StarRating = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const StarButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${({ theme, active }) => active ? theme.warning : theme.textSecondary};
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.2);
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 1rem;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 8px;
  margin-bottom: 1rem;
  font-family: inherit;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 12px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    background: ${({ theme }) => theme.textSecondary};
    cursor: not-allowed;
  }
`;

const FeedbackModal = ({ workshop, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    onSubmit({ rating, feedback });
    onClose();
  };

  return (
    <>
      <Backdrop onClick={onClose} />
      <StyledModal>
        <CloseButton onClick={onClose}><FiX size={24} /></CloseButton>
        
        <Title>Rate Workshop</Title>
        
        <StarRating>
          {[1, 2, 3, 4, 5].map((star) => (
            <StarButton
              key={star}
              active={star <= rating}
              onClick={() => setRating(star)}
            >
              <FiStar />
            </StarButton>
          ))}
        </StarRating>
        
        <Textarea
          placeholder="Share your experience with this workshop..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        
        <SubmitButton
          onClick={handleSubmit}
          disabled={!rating}
        >
          Submit Feedback
        </SubmitButton>
      </StyledModal>
    </>
  );
};

export default FeedbackModal;
