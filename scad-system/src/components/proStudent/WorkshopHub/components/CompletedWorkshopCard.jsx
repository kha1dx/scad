import React, { useState } from 'react';
import styled from 'styled-components';
import { Card as BaseCard } from '../../../../styles/components/common';
import { Button as BaseButton } from '../../../../styles/components/common/buttons';

const Card = styled(BaseCard)`
  height: 100%;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const Title = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

const CompletedDate = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const ReviewContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: flex-start;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const CertificateSection = styled.div`
  flex: 0 0 auto;
`;

const ReviewSection = styled.div`
  flex: 1;
`;

const StarRating = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Star = styled.button`
  background: none;
  border: none;
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  cursor: pointer;
  color: ${({ filled, theme }) => filled ? theme.colors.warning : 'rgba(255, 255, 255, 0.2)'};
  transition: all ${({ theme }) => theme.transitions.fast};
  padding: 0;
  
  &:hover {
    transform: scale(1.1);
    color: ${({ theme }) => theme.colors.warningLight};
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 80px;
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: ${({ theme }) => theme.typography.lineHeight.normal};
  resize: vertical;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  background: rgba(15, 23, 42, 0.3);
  color: rgba(255, 255, 255, 0.9);
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const WorkshopButton = styled(BaseButton)`
  white-space: nowrap;
`;

const ThankYouMessage = styled.div`
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const SavedReview = styled.div`
  background: rgba(15, 23, 42, 0.2);
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const SavedRating = styled.div`
  color: ${({ theme }) => theme.colors.warning};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const SavedFeedback = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  margin: 0;
  line-height: ${({ theme }) => theme.typography.lineHeight.normal};
`;

const CertificateContainer = styled.div`
  margin-top: ${({ isVisible }) => isVisible ? '1.5rem' : '0'};
  max-height: ${({ isVisible }) => isVisible ? '500px' : '0'};
  overflow: hidden;
  transition: all ${({ theme }) => theme.transitions.normal};
`;

const Certificate = styled.div`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.15));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(196, 169, 98, 0.5);
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
  text-align: center;
  position: relative;
  margin: ${({ theme }) => theme.spacing.md} 0;
  font-family: 'Serif';
  border-radius: ${({ theme }) => theme.borderRadius.md};

  &::before {
    content: '';
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
    border: 1px solid rgba(230, 213, 167, 0.3);
  }
`;

const CertificateTitle = styled.h2`
  color: ${({ theme }) => theme.colors.textOnDark};
  font-size: ${({ theme }) => theme.typography.fontSize.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  font-family: 'Serif';
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const CertificateText = styled.p`
  color: ${({ theme }) => theme.colors.textOnDark};
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  line-height: ${({ theme }) => theme.typography.lineHeight.loose};
  margin: ${({ theme }) => theme.spacing.sm} 0;
`;

const CertificateName = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  color: ${({ theme }) => theme.colors.textOnDark};
  margin: ${({ theme }) => theme.spacing.xl} 0;
  font-style: italic;
`;

const CertificateDate = styled.div`
  color: rgba(255, 255, 255, 0.8);
  margin-top: ${({ theme }) => theme.spacing.xl};
  font-size: ${({ theme }) => theme.typography.fontSize.md};
`;

const CompletedWorkshopCard = ({ workshop, completedData, onViewCertificate, onRate }) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) return;
    
    setSubmitting(true);
    await onRate(workshop.id, { rating, feedback });
    setSubmitting(false);
    setSubmitted(true);
  };

  const toggleCertificate = () => {
    setShowCertificate(!showCertificate);
  };

  return (
    <Card>
      <CardContent>
        <div>
          <Title>{workshop.title}</Title>
          <CompletedDate>
            Completed on {new Date(completedData.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </CompletedDate>
        </div>

        <ReviewContainer>
          <CertificateSection>
            <WorkshopButton onClick={toggleCertificate}>
              {showCertificate ? 'Hide Certificate' : 'View Certificate'}
            </WorkshopButton>
          </CertificateSection>

          <ReviewSection>
            {!completedData.rating && !submitted ? (
              <>
                <StarRating>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      filled={star <= rating}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </Star>
                  ))}
                </StarRating>
                <Textarea
                  placeholder="Share your feedback about this workshop (optional)"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
                <WorkshopButton 
                  onClick={handleSubmit}
                  disabled={rating === 0 || submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </WorkshopButton>
              </>
            ) : (
              <>
                <ThankYouMessage>
                  Thank you for your review!
                </ThankYouMessage>
                <SavedReview>
                  <SavedRating>{'★'.repeat(completedData.rating || rating)}</SavedRating>
                  {(completedData.feedback || feedback) && (
                    <SavedFeedback>{completedData.feedback || feedback}</SavedFeedback>
                  )}
                </SavedReview>
              </>
            )}
          </ReviewSection>
        </ReviewContainer>

        <CertificateContainer isVisible={showCertificate}>
          <Certificate>
            <CertificateTitle>Certificate of Completion</CertificateTitle>
            <CertificateText>This certifies that</CertificateText>
            <CertificateName>Your Name</CertificateName>
            <CertificateText>has successfully completed the workshop</CertificateText>
            <CertificateName>{workshop.title}</CertificateName>
            <CertificateText>conducted by</CertificateText>
            <CertificateText>{workshop.presenter}</CertificateText>
            <CertificateDate>
              Completed on {new Date(completedData.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </CertificateDate>
          </Certificate>
        </CertificateContainer>
      </CardContent>
    </Card>
  );
};

export default CompletedWorkshopCard;
