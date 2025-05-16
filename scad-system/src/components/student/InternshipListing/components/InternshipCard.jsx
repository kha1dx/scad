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
      <CardHeader>
        <CompanyInfo>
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
            <TagsContainer>
              <Tag>{internship.industry}</Tag>
              <Tag>{internship.duration}</Tag>
              <Tag className={internship.paid ? 'paid' : ''}>
                {internship.paid ? internship.salary : 'Unpaid'}
              </Tag>
            </TagsContainer>
          </CompanyText>
        </CompanyInfo>
        <div>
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
          <div style={{ textAlign: 'right' }}>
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
      
      <ContentSection>
        <h4>Description</h4>
        <p>{internship.description}</p>
      </ContentSection>
      
      <ContentSection>
        <h4>Requirements</h4>
        <RequirementsList>
          {internship.requirements.map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </RequirementsList>
      </ContentSection>
      
      <PostedDate>
        <p>Posted on {formatDate(internship.postedDate)}</p>
      </PostedDate>
    </Card>
  );
};

export default InternshipCard;
