import React from 'react';
import styled from 'styled-components';
import SuggestedCompanies from '../../../components/proStudent/SuggestedCompanies/SuggestedCompanies';

const ProStudentDashboard = () => {
  return (
    <DashboardContainer>
      <WelcomeSection>
        <h1>PRO Student Dashboard</h1>
        <WelcomeCard>
          <h2>Welcome to SCAD System</h2>
          <p>Enhance your career with additional resources as a PRO Student.</p>
        </WelcomeCard>
      </WelcomeSection>
      
      <DashboardGrid>
        <GridColumn>
          <DashboardCard>
            <h3>Upcoming Workshops</h3>
            <p>Build skills for your career journey.</p>
            <WorkshopsList>
              <WorkshopItem>
                <WorkshopDate>May 15, 2025</WorkshopDate>
                <WorkshopTitle>Technical Interview Preparation</WorkshopTitle>
                <WorkshopLocation>Online (Zoom)</WorkshopLocation>
              </WorkshopItem>
              <WorkshopItem>
                <WorkshopDate>May 22, 2025</WorkshopDate>
                <WorkshopTitle>Resume Building Workshop</WorkshopTitle>
                <WorkshopLocation>Room H14, GUC Campus</WorkshopLocation>
              </WorkshopItem>
            </WorkshopsList>
            <ViewAllButton>View All Workshops</ViewAllButton>
          </DashboardCard>
          
          <DashboardCard>
            <h3>Career Guidance</h3>
            <p>Schedule appointments with career counselors.</p>
            <CounselorsList>
              <CounselorItem>
                <CounselorImage src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Dr. Sarah Ahmed" />
                <CounselorInfo>
                  <CounselorName>Dr. Sarah Ahmed</CounselorName>
                  <CounselorSpecialty>Technology Careers</CounselorSpecialty>
                  <ScheduleButton>Schedule Meeting</ScheduleButton>
                </CounselorInfo>
              </CounselorItem>
              <CounselorItem>
                <CounselorImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Dr. Mohamed Hassan" />
                <CounselorInfo>
                  <CounselorName>Dr. Mohamed Hassan</CounselorName>
                  <CounselorSpecialty>Engineering Careers</CounselorSpecialty>
                  <ScheduleButton>Schedule Meeting</ScheduleButton>
                </CounselorInfo>
              </CounselorItem>
            </CounselorsList>
          </DashboardCard>
        </GridColumn>
        
        <GridColumn>
          <SuggestedCompaniesSection>
            <SuggestedCompanies />
          </SuggestedCompaniesSection>
        </GridColumn>
      </DashboardGrid>
    </DashboardContainer>
  );
};

// Styled Components
const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const WelcomeSection = styled.div`
  margin-bottom: 30px;
  
  h1 {
    margin-bottom: 20px;
    color: #333;
  }
`;

const WelcomeCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  h2 {
    color: #2196f3;
    margin-top: 0;
  }
  
  p {
    color: #666;
    margin-bottom: 0;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const GridColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const DashboardCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  h3 {
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
  }
  
  p {
    color: #666;
    margin-bottom: 20px;
  }
`;

const WorkshopsList = styled.div`
  margin-bottom: 20px;
`;

const WorkshopItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const WorkshopDate = styled.div`
  font-size: 14px;
  color: #2196f3;
  font-weight: bold;
`;

const WorkshopTitle = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin: 5px 0;
`;

const WorkshopLocation = styled.div`
  font-size: 14px;
  color: #666;
`;

const ViewAllButton = styled.button`
  background-color: transparent;
  color: #2196f3;
  border: none;
  padding: 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
`;

const CounselorsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const CounselorItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  background-color: #f5f5f5;
`;

const CounselorImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
`;

const CounselorInfo = styled.div`
  flex: 1;
`;

const CounselorName = styled.div`
  font-weight: bold;
  margin-bottom: 5px;
`;

const CounselorSpecialty = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
`;

const ScheduleButton = styled.button`
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 14px;
  cursor: pointer;
  
  &:hover {
    background-color: #1976d2;
  }
`;

const SuggestedCompaniesSection = styled.div`
  width: 100%;
  overflow: hidden;
`;

export default ProStudentDashboard;