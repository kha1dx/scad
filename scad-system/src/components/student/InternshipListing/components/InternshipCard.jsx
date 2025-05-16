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
  
  return (
    <Card>
      <CardHeader style={{
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        marginBottom: '0.75rem'
      }}>
        <CompanyInfo style={{ 
          width: '65%',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem',
          '@media (max-width: 768px)': { width: '100%' } 
        }}>
          <CompanyLogo>
            <img 
              src={internship.companyLogo} 
              alt={`${internship.company} logo`}
            />
          </CompanyLogo>
          <CompanyText>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{internship.title}</h3>
            <p style={{ marginBottom: '0.5rem' }}>
              {internship.company} • <LocationPin><FaMapMarkerAlt /></LocationPin> {internship.location}
            </p>
            <TagsContainer style={{ gap: '0.5rem' }}>
              <Tag style={{ 
                padding: '0.25rem 0.5rem',
                fontSize: '0.8rem',
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center'
              }}>{internship.industry}</Tag>
              
              <Tag style={{ 
                padding: '0.25rem 0.5rem',
                fontSize: '0.8rem',
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center'
              }}>{internship.duration}</Tag>
              
              <Tag 
                className={internship.paid ? 'paid' : 'unpaid'}
                style={{ 
                  padding: '0.25rem 0.5rem',
                  fontSize: '0.8rem',
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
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
          width: '30%',
          '@media (max-width: 768px)': {
            width: '100%',
            alignItems: 'flex-start'
          }
        }}>
          <DeadlineInfo 
            expired={isExpired}
            lastDay={isLastDay}
            style={{ fontSize: '0.9rem' }}
          >
            <p>
              <strong>Deadline:</strong> {formatDate(internship.deadline)}
            </p>
            <p className="days-remaining">
              {calculateDaysRemaining(internship.deadline)}
            </p>
          </DeadlineInfo>
          {canApply && (
            <ApplyButton 
              onClick={() => openApplicationModal(internship)}
              disabled={isExpired}
              style={{ 
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                marginTop: '0.5rem'
              }}
            >
              {isExpired ? 'Expired' : 'Apply Now'}
            </ApplyButton>
          )}
        </div>
      </CardHeader>
      
      <ContentSection style={{ margin: '0.75rem 0', padding: '0.5rem 0' }}>
        <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Description</h4>
        <p style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>{internship.description}</p>
      </ContentSection>
      
      <ContentSection style={{ margin: '0', padding: '0.5rem 0' }}>
        <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Requirements</h4>
        <RequirementsList style={{ fontSize: '0.9rem', paddingLeft: '1.25rem' }}>
          {internship.requirements.map((requirement, index) => (
            <li key={index} style={{ marginBottom: '0.25rem' }}>{requirement}</li>
          ))}
        </RequirementsList>
      </ContentSection>
    </Card>
  );
};

export default InternshipCard;
