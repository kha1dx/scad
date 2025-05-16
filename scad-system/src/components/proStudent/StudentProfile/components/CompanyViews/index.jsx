import React from 'react';
import styled from 'styled-components';
import { ProfileSection } from '../../../../common/ProfileSection';
import { glassMedium, glassHover } from '../../../../../styles/components/common/glassmorphism';

const ViewContainer = styled.div`
  ${glassMedium}
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  transition: all 0.3s ease;

  &:hover {
    ${glassHover}
    transform: translateY(-2px);
  }
`;

const ViewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const CompanyInfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0;
`;

const CompanyLogo = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  object-fit: cover;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const CompanyName = styled.h4`
  margin: 0;
  color: rgba(255, 255, 255, 0.95);
  font-size: 1rem;
`;

const ViewDate = styled.span`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.85rem;
`;

const CompanyDetails = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

const ViewCount = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  background: rgba(99, 102, 241, 0.2);
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.85rem;
  margin-top: 0.5rem;

  &:before {
    content: '👁️';
    margin-right: 0.5rem;
  }
`;

// Dummy data for profile views
const mockProfileViews = [
  {
    id: 1,
    companyName: "Tech Solutions Inc.",
    industry: "Software Development",
    location: "New York, NY",
    viewDate: "2025-05-15",
    viewCount: 3,
    logo: "https://ui-avatars.com/api/?name=Tech+Solutions&background=6366F1&color=fff&size=100"
  },
  {
    id: 2,
    companyName: "Global Innovations",
    industry: "Information Technology",
    location: "San Francisco, CA",
    viewDate: "2025-05-14",
    viewCount: 1,
    logo: "https://ui-avatars.com/api/?name=Global+Innovations&background=6366F1&color=fff&size=100"
  },
  {
    id: 3,
    companyName: "Digital Dynamics",
    industry: "AI & Machine Learning",
    location: "Remote",
    viewDate: "2025-05-13",
    viewCount: 2,
    logo: "https://ui-avatars.com/api/?name=Digital+Dynamics&background=6366F1&color=fff&size=100"
  }
];

const CompanyViews = () => {
  return (
    <ProfileSection>
      <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Profile Views</h3>
      {mockProfileViews.map(view => (
        <ViewContainer key={view.id}>
          <ViewHeader>
            <CompanyInfoContainer>
              <CompanyLogo 
                src={view.logo} 
                alt={`${view.companyName} logo`}
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(view.companyName)}&background=6366F1&color=fff&size=100`;
                }}
              />
              <div>
                <CompanyName>{view.companyName}</CompanyName>
                <CompanyDetails>{view.industry} • {view.location}</CompanyDetails>
              </div>
            </CompanyInfoContainer>
            <ViewDate>{new Date(view.viewDate).toLocaleDateString()}</ViewDate>
          </ViewHeader>
          <ViewCount>{view.viewCount} view{view.viewCount > 1 ? 's' : ''}</ViewCount>
        </ViewContainer>
      ))}
    </ProfileSection>
  );
};

export default CompanyViews;
