import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SuggestedCompanies from '../../../components/proStudent/SuggestedCompanies/SuggestedCompanies';

const ProStudentDashboard = () => {
  const navigate = useNavigate();

  const goToWorkshops = () => navigate('/workshops');
  const goToAssessments = () => navigate('/assessments');
  const goToCertificates = () => navigate('/certificates');

  const workshops = [
    {
      id: 1,
      date: '2025-05-15',
      title: 'Technical Interview Preparation',
      location: 'Online',
      platform: 'Zoom',
      presenter: 'John Doe',
      currentAttendees: 50,
      maxAttendees: 100
    },
    {
      id: 2,
      date: '2025-05-22',
      title: 'Resume Building Workshop',
      location: 'Room H14, GUC Campus',
      presenter: 'Jane Smith',
      currentAttendees: 30,
      maxAttendees: 50
    }
  ];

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
              {workshops.slice(0, 2).map(workshop => (
                <WorkshopItem key={workshop.id}>
                  <WorkshopDate>
                    {new Date(workshop.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </WorkshopDate>
                  <WorkshopTitle>{workshop.title}</WorkshopTitle>
                  <WorkshopLocation>
                    {workshop.location}
                    {workshop.platform ? ` (${workshop.platform})` : ''}
                  </WorkshopLocation>
                  <WorkshopPresenter>{workshop.presenter}</WorkshopPresenter>
                  <WorkshopCapacity>
                    {workshop.currentAttendees} / {workshop.maxAttendees} registered
                  </WorkshopCapacity>
                </WorkshopItem>
              ))}
            </WorkshopsList>
            <ViewAllButton onClick={goToWorkshops}>View All Workshops</ViewAllButton>
          </DashboardCard>

          <DashboardCard>
            <h3>Online Assessments</h3>
            <p>Test and showcase your skills.</p>
            <AssessmentList>
              <AssessmentItem>
                <AssessmentTitle>Technical Skills Assessment</AssessmentTitle>
                <AssessmentDescription>Web Development, Algorithms, System Design</AssessmentDescription>
                <AssessmentButton onClick={goToAssessments}>Take Assessment</AssessmentButton>
              </AssessmentItem>
              <AssessmentItem>
                <AssessmentTitle>Soft Skills Evaluation</AssessmentTitle>
                <AssessmentDescription>Communication, Leadership, Problem Solving</AssessmentDescription>
                <AssessmentButton onClick={goToAssessments}>Take Assessment</AssessmentButton>
              </AssessmentItem>
            </AssessmentList>
          </DashboardCard>
        </GridColumn>

        <GridColumn>
          <DashboardCard>
            <h3>My Certificates</h3>
            <p>View and download your earned certificates.</p>
            <CertificatesList>
              <CertificateItem>
                <CertificateTitle>Technical Interview Workshop</CertificateTitle>
                <CertificateDate>Completed: May 8, 2025</CertificateDate>
                <ViewCertificateButton onClick={goToCertificates}>View Certificate</ViewCertificateButton>
              </CertificateItem>
            </CertificatesList>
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
                  <CounselorSpecialty>Industry Relations</CounselorSpecialty>
                  <ScheduleButton>Schedule Meeting</ScheduleButton>
                </CounselorInfo>
              </CounselorItem>
            </CounselorsList>
          </DashboardCard>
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

const WorkshopPresenter = styled.div`
  font-size: 14px;
  color: #666;
  margin-top: 5px;
`;

const WorkshopCapacity = styled.div`
  font-size: 13px;
  color: #2196f3;
  margin-top: 5px;
  font-weight: 500;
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

const AssessmentList = styled.div`
  margin-bottom: 20px;
`;

const AssessmentItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const AssessmentTitle = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;
`;

const AssessmentDescription = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
`;

const AssessmentButton = styled.button`
  background-color: #2196f3;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    background-color: #1976d2;
  }
`;

const CertificatesList = styled.div`
  margin-bottom: 20px;
`;

const CertificateItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const CertificateTitle = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;
`;

const CertificateDate = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
`;

const ViewCertificateButton = styled.button`
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    background-color: #388e3c;
  }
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