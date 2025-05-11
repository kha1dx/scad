import React from 'react';
import styled from 'styled-components';
import { Card, Button } from '../../../styles/components';

const DetailsContainer = styled(Card)`
  padding: 1.5rem;
  margin-bottom: 1rem;
  max-height: 90vh;
  overflow-y: auto;
`;

const DetailsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
`;

const Title = styled.h2`
  margin-bottom: 0.5rem;
`;

const SubTitle = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const DetailSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  margin: 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
`;

const DetailItem = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.h4`
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const Value = styled.p`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Tag = styled.span`
  background-color: ${({ theme }) => theme.colors.primaryLight};
  color: ${({ theme }) => theme.colors.primary};
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const SpeakerCard = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.backgroundLight};
  border-radius: 8px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SpeakerImage = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SpeakerInfo = styled.div`
  flex: 1;
`;

const SpeakerName = styled.h4`
  margin-bottom: 0.3rem;
`;

const SpeakerTitle = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const AgendaItem = styled.div`
  display: flex;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const AgendaTime = styled.div`
  width: 150px;
  font-weight: 500;
  flex-shrink: 0;
`;

const AgendaActivity = styled.div`
  flex: 1;
`;

const MaterialLink = styled.a`
  display: block;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  font-size: 0.85rem;
  background-color: ${({ status, theme }) => 
    status === 'upcoming' 
      ? theme.colors.infoLight 
      : status === 'in-progress' 
        ? theme.colors.warningLight 
        : status === 'completed' 
          ? theme.colors.successLight 
          : theme.colors.dangerLight};
  color: ${({ status, theme }) => 
    status === 'upcoming' 
      ? theme.colors.info 
      : status === 'in-progress' 
        ? theme.colors.warning 
        : status === 'completed' 
          ? theme.colors.success 
          : theme.colors.danger};
`;

// Format date/time for display
const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const WorkshopDetails = ({ workshop, onEdit, onDelete, onClose }) => {
  return (
    <DetailsContainer>
      <DetailsHeader>
        <div>
          <Title>{workshop.title}</Title>
          <SubTitle>
            {formatDateTime(workshop.startDateTime)} to {formatDateTime(workshop.endDateTime)}
          </SubTitle>
          <StatusBadge status={workshop.status}>
            {workshop.status === 'upcoming'
              ? 'Upcoming'
              : workshop.status === 'in-progress'
                ? 'In Progress'
                : workshop.status === 'completed'
                  ? 'Completed'
                  : 'Cancelled'}
          </StatusBadge>
        </div>
        <ActionButtons>
          <Button variant="secondary" onClick={onEdit}>
            Edit
          </Button>
          <Button variant="danger" onClick={onDelete}>
            Delete
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </ActionButtons>
      </DetailsHeader>
      
      <DetailSection>
        <DetailItem>
          <Label>Location</Label>
          <Value>{workshop.location}</Value>
        </DetailItem>
        
        {workshop.meetingLink && (
          <DetailItem>
            <Label>Meeting Link</Label>
            <Value>
              <a href={workshop.meetingLink} target="_blank" rel="noopener noreferrer">
                {workshop.meetingLink}
              </a>
            </Value>
          </DetailItem>
        )}
        
        <DetailItem>
          <Label>Registration</Label>
          <Value>
            {workshop.currentParticipants || 0} registered out of {workshop.maxParticipants || 'unlimited'} spots
            <br />
            Registration deadline: {formatDateTime(workshop.registrationDeadline)}
          </Value>
        </DetailItem>
      </DetailSection>
      
      <DetailSection>
        <SectionTitle>Description</SectionTitle>
        <Value>{workshop.longDescription || workshop.shortDescription}</Value>
      </DetailSection>
      
      {workshop.speakers && workshop.speakers.length > 0 && (
        <DetailSection>
          <SectionTitle>Speakers</SectionTitle>
          {workshop.speakers.map((speaker, index) => (
            <SpeakerCard key={index}>
              {speaker.image && (
                <SpeakerImage>
                  <img src={speaker.image} alt={speaker.name} />
                </SpeakerImage>
              )}
              <SpeakerInfo>
                <SpeakerName>{speaker.name}</SpeakerName>
                {speaker.title && <SpeakerTitle>{speaker.title}</SpeakerTitle>}
                {speaker.bio && <Value>{speaker.bio}</Value>}
              </SpeakerInfo>
            </SpeakerCard>
          ))}
        </DetailSection>
      )}
      
      {workshop.agenda && workshop.agenda.length > 0 && (
        <DetailSection>
          <SectionTitle>Agenda</SectionTitle>
          {workshop.agenda.map((item, index) => (
            <AgendaItem key={index}>
              <AgendaTime>{item.time}</AgendaTime>
              <AgendaActivity>{item.activity}</AgendaActivity>
            </AgendaItem>
          ))}
        </DetailSection>
      )}
      
      {workshop.materials && workshop.materials.length > 0 && (
        <DetailSection>
          <SectionTitle>Workshop Materials</SectionTitle>
          {workshop.materials.map((material, index) => (
            <MaterialLink key={index} href={material.link} target="_blank" rel="noopener noreferrer">
              📄 {material.name}
            </MaterialLink>
          ))}
        </DetailSection>
      )}
      
      {workshop.tags && workshop.tags.length > 0 && (
        <DetailSection>
          <SectionTitle>Tags</SectionTitle>
          <TagContainer>
            {workshop.tags.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </TagContainer>
        </DetailSection>
      )}
    </DetailsContainer>
  );
};

export default WorkshopDetails;