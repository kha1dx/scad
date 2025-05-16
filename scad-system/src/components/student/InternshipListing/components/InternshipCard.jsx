import React, { useContext } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { AuthContext } from '../../../../App';
import {
  InternshipCard as Card,
  CardHeader,
  CompanyInfo,
  CompanyLogo,
  CompanyText,
  LocationPin,
  TagsContainer,
  Tag,
  DeadlineInfo,
  ApplyButton,
  ContentSection,
  RequirementsList,
  PostedDate
} from '../../../../styles/components/InternshipListing';

const InternshipCard = ({ 
  internship, 
  formatDate, 
  calculateDaysRemaining, 
  openApplicationModal 
}) => {
  const { user } = useContext(AuthContext);
  const isExpired = new Date(internship.deadline) < new Date();
  const isLastDay = calculateDaysRemaining(internship.deadline) === 'Last day to apply!';
  const isCompany = user && user.role === 'company';
  const isScadOffice = user && user.role === 'scadOffice';
  const isFaculty = user && user.role === 'faculty';
  const canApply = !isCompany && !isScadOffice && !isFaculty;
  
  // Add CSS class for the card header
  const cardHeaderStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: '1.5rem'
  };
  
  return (
    <Card>
      <CardHeader style={cardHeaderStyles}>
        <CompanyInfo style={{ width: '65%', '@media (max-width: 768px)': { width: '100%' } }}>
          <CompanyLogo>
            <img 
              src={internship.companyLogo} 
              alt={`${internship.company} logo`}
            />
          </CompanyLogo>
          <CompanyText>
            <h3>{internship.title}</h3>
            <p>
              {internship.company} • <LocationPin><FaMapMarkerAlt /></LocationPin> {internship.location}
            </p>
            <TagsContainer style={{ marginTop: '0.75rem' }}>
              <Tag style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                minWidth: '70px' 
              }}>{internship.industry}</Tag>
              
              <Tag style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                minWidth: '70px' 
              }}>{internship.duration}</Tag>
              
              <Tag 
                className={internship.paid ? 'paid' : 'unpaid'}
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  minWidth: '70px',
                  fontWeight: '500',
                  background: internship.paid 
                    ? 'rgba(16, 185, 129, 0.15)' 
                    : 'rgba(245, 158, 11, 0.15)',
                  color: internship.paid 
                    ? 'rgba(16, 185, 129, 0.9)' 
                    : 'rgba(245, 158, 11, 0.9)',
                  border: internship.paid 
                    ? '1px solid rgba(16, 185, 129, 0.3)' 
                    : '1px solid rgba(245, 158, 11, 0.3)'
                }}
              >
                {internship.paid ? internship.salary : 'Unpaid'}
              </Tag>
            </TagsContainer>
          </CompanyText>
        </CompanyInfo>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          minHeight: '100px',
          width: '35%',
          '@media (max-width: 768px)': {
            width: '100%',
            alignItems: 'flex-start',
            marginTop: '1rem'
          }
        }}>
          <DeadlineInfo 
            expired={isExpired}
            lastDay={isLastDay}
          >
            <p>
              <strong>Deadline:</strong> {formatDate(internship.deadline)}
            </p>
            <p className="days-remaining">
              {calculateDaysRemaining(internship.deadline)}
            </p>
          </DeadlineInfo>
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '0.5rem'
          }}>
            {canApply && (
              <ApplyButton 
                onClick={() => openApplicationModal(internship)}
                disabled={isExpired}
              >
                {isExpired ? 'Expired' : 'Apply Now'}
              </ApplyButton>
            )}
          </div>
        </div>
      </CardHeader>
      
      <ContentSection style={{ margin: '2rem 0 1.75rem 0' }}>
        <h4>Description</h4>
        <p>{internship.description}</p>
      </ContentSection>
      
      <ContentSection style={{ margin: '1.75rem 0' }}>
        <h4>Requirements</h4>
        <RequirementsList>
          {internship.requirements.map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </RequirementsList>
      </ContentSection>
      
      <PostedDate style={{ marginTop: '1.5rem', textAlign: 'right' }}>
        <p>Posted on {formatDate(internship.postedDate)}</p>
      </PostedDate>
    </Card>
  );
};

export default InternshipCard;
