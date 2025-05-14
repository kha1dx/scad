import React, { useState } from 'react';
import styled from 'styled-components';
import { FiX, FiStar } from 'react-icons/fi';
import { 
  ModalContent, 
  ModalBackdrop,
  PrimaryButton,
  Textarea,
  IconButton
} from '../../../../styles/components';

const StyledModal = styled(ModalContent)`
  max-width: 500px;
  width: 90%;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const CloseButton = styled(IconButton)`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.textSecondary};
  
  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const Title = styled.h2`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
`;

const StarRating = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const StarButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme, active }) => active ? theme.colors.warning : theme.colors.textSecondary};
  transition: transform ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    transform: scale(1.2);
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const FeedbackTextArea = styled(Textarea)`
  width: 100%;
  min-height: 120px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  resize: vertical;
`;

const SubmitButton = styled(PrimaryButton)`
  width: 100%;
  
  &:disabled {
    background: ${({ theme }) => theme.colors.textDisabled};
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
      <ModalBackdrop onClick={onClose} />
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
        
        <FeedbackTextArea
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
