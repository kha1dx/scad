import React, { useState } from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  padding: 1.5rem;
`;

const Title = styled.h3`
  margin: 0 0 1rem;
  font-size: 1.1rem;
  color: #263238;
`;

const CompletedDate = styled.div`
  font-size: 0.875rem;
  color: #546E7A;
  margin-bottom: 1.5rem;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ReviewContainer = styled.div`
  display: flex;
  gap: 2rem;
  align-items: flex-start;
`;

const CertificateSection = styled.div`
  flex: 0 0 auto;
`;

const ReviewSection = styled.div`
  flex: 1;
`;

const StarRating = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1rem;
`;

const Star = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ filled }) => filled ? '#FFC107' : '#E0E0E0'};
  transition: transform 0.1s;
  padding: 0;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 80px;
  padding: 0.75rem;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.875rem;
  line-height: 1.5;
  resize: vertical;
  margin-bottom: 1rem;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
  }
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  background: ${props => props.primary ? '#2196F3' : '#4CAF50'};
  color: white;
  border: none;
  white-space: nowrap;
  
  &:hover {
    background: ${props => props.primary ? '#1976D2' : '#43A047'};
  }

  &:disabled {
    background: #E0E0E0;
    cursor: not-allowed;
  }
`;

const ThankYouMessage = styled.div`
  color: #4CAF50;
  font-weight: 500;
  margin-bottom: 1rem;
`;

const SavedReview = styled.div`
  background: #F5F5F5;
  padding: 1rem;
  border-radius: 8px;
`;

const SavedRating = styled.div`
  color: #FFC107;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
`;

const SavedFeedback = styled.p`
  color: #546E7A;
  font-size: 0.875rem;
  margin: 0;
  line-height: 1.5;
`;

const CertificateContainer = styled.div`
  margin-top: ${({ isVisible }) => isVisible ? '1.5rem' : '0'};
  max-height: ${({ isVisible }) => isVisible ? '500px' : '0'};
  overflow: hidden;
  transition: all 0.3s ease-in-out;
`;

const Certificate = styled.div`
  background: #FFFFFF;
  border: 2px solid #C4A962;
  padding: 3rem 2rem;
  text-align: center;
  position: relative;
  margin: 1rem 0;
  font-family: 'Serif';

  &::before {
    content: '';
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
    border: 1px solid #E6D5A7;
  }
`;

const CertificateTitle = styled.h2`
  color: #2C3E50;
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  font-family: 'Serif';
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const CertificateText = styled.p`
  color: #34495E;
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 0.5rem 0;
`;

const CertificateName = styled.div`
  font-size: 1.5rem;
  color: #2C3E50;
  margin: 1.5rem 0;
  font-style: italic;
`;

const CertificateDate = styled.div`
  color: #7F8C8D;
  margin-top: 2rem;
  font-size: 1rem;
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
            <Button onClick={toggleCertificate}>
              {showCertificate ? 'Hide Certificate' : 'View Certificate'}
            </Button>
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
                <Button 
                  primary
                  onClick={handleSubmit}
                  disabled={rating === 0 || submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </Button>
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
