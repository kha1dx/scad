import React, { useState } from 'react';
import styled from 'styled-components';
import { Container } from '../../../styles/components/Layout';
import { Card, CardHeader, CardBody, CardTitle } from '../../../styles/components/ModernCard';
import { Link } from 'react-router-dom';
import InternshipApplication from '../../../components/student/InternshipApplication/InternshipApplication';
import { suggestedInternships, applicationStatus } from '../../../data/mock/studentInternships';
import Notification from '../../../components/common/NotificationSystem/Notification';
import { PrimaryButton, SecondaryButton } from '../../../styles/components';
import { 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalTitle, 
  ModalSection, 
  SectionTitle, 
  CloseButton, 
  ModalFooter 
} from '../../../styles/components/Modal';

const StudentDashboard = () => {
  // State for notifications
  const [notification, setNotification] = useState(null);
  // State for application modal
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  // State for selected internship
  const [selectedInternship, setSelectedInternship] = useState(null);
  // State for details modal
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  
  // Function to handle opening the application modal
  const handleOpenApplicationModal = (internship, e) => {
    e.preventDefault(); // Prevent default link behavior
    setSelectedInternship(internship);
    setShowApplicationModal(true);
  };

  // Function to handle closing the application modal
  const handleCloseApplicationModal = () => {
    setShowApplicationModal(false);
    setSelectedInternship(null);
  };

  // Function to handle viewing internship details
  const handleViewDetails = (internship, e) => {
    e.preventDefault();
    setSelectedInternship(internship);
    setShowDetailsModal(true);
  };

  // Function to handle closing the details modal
  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedInternship(null);
  };

  return (
    <Container>
      {/* Notification */}
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
      
      {/* Application Modal */}
      {showApplicationModal && selectedInternship && (
        <ModalOverlay>
          <ModalContent style={{ maxWidth: '850px', maxHeight: '90vh', overflow: 'auto' }}>
            <InternshipApplication 
              internship={selectedInternship} 
              onClose={handleCloseApplicationModal}
            />
          </ModalContent>
        </ModalOverlay>
      )}
      
      {/* Internship Details Modal */}
      {showDetailsModal && selectedInternship && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>{selectedInternship.title}</ModalTitle>
              <CloseButton onClick={handleCloseDetailsModal}>&times;</CloseButton>
            </ModalHeader>
            
            <ModalSection>
              <SectionTitle>Internship Details</SectionTitle>
              <DetailGrid>
                <DetailItem>
                  <DetailItemLabel>Duration</DetailItemLabel>
                  <DetailItemValue>{selectedInternship.duration}</DetailItemValue>
                </DetailItem>
                <DetailItem>
                  <DetailItemLabel>Application Deadline</DetailItemLabel>
                  <DetailItemValue>{selectedInternship.deadline}</DetailItemValue>
                </DetailItem>
                <DetailItem>
                  <DetailItemLabel>Start Date</DetailItemLabel>
                  <DetailItemValue>Flexible</DetailItemValue>
                </DetailItem>
                <DetailItem>
                  <DetailItemLabel>Type</DetailItemLabel>
                  <DetailItemValue>Full-time</DetailItemValue>
                </DetailItem>
              </DetailGrid>
            </ModalSection>
            
            <ModalSection>
              <SectionTitle>Description</SectionTitle>
              <DetailDescription>
                {selectedInternship.company} is looking for a talented {selectedInternship.title} to join our team. 
                This is a great opportunity to gain hands-on experience in a fast-paced environment.
                The intern will work closely with our team on real projects and gain valuable industry experience.
              </DetailDescription>
            </ModalSection>
            
            <ModalSection>
              <SectionTitle>Requirements</SectionTitle>
              <DetailList>
                <DetailListItem>Currently pursuing a degree in a relevant field</DetailListItem>
                <DetailListItem>Strong problem-solving skills</DetailListItem>
                <DetailListItem>Excellent communication skills</DetailListItem>
                <DetailListItem>Ability to work in a team environment</DetailListItem>
              </DetailList>
            </ModalSection>
            
            <ModalSection>
              <SectionTitle>Responsibilities</SectionTitle>
              <DetailList>
                <DetailListItem>Assist in the development of new features</DetailListItem>
                <DetailListItem>Collaborate with cross-functional teams</DetailListItem>
                <DetailListItem>Participate in code reviews and team meetings</DetailListItem>
                <DetailListItem>Document processes and contribute to knowledge base</DetailListItem>
              </DetailList>
            </ModalSection>
            
            <ModalFooter>
              <ModalSecondaryButton onClick={handleCloseDetailsModal}>
                Close
              </ModalSecondaryButton>
              <ModalPrimaryButton onClick={() => {
                handleCloseDetailsModal();
                handleOpenApplicationModal(selectedInternship, { preventDefault: () => {} });
              }}>
                Apply Now
              </ModalPrimaryButton>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle>Student Dashboard</CardTitle>
        </CardHeader>
        <CardBody>
          <WelcomeCard>
            <h2>Welcome to SCAD System</h2>
            <p>Find internships that match your interests and skills.</p>
          </WelcomeCard>
        </CardBody>
      </Card>
      
      <DashboardGrid>
        <GridColumn>
          <Card>
            <CardHeader>
              <CardTitle>Application Status</CardTitle>
              <ViewAllLink to="/applications">View All</ViewAllLink>
            </CardHeader>
            <CardBody>
              {applicationStatus.length > 0 ? (
                <ApplicationsList>
                  {applicationStatus.map(application => (
                    <ApplicationItem key={application.id}>
                      <ApplicationLogo src={application.logo || application.companyLogo} alt={application.company} />
                      <ApplicationInfo>
                        <ApplicationTitle>{application.position}</ApplicationTitle>
                        <ApplicationCompany>{application.company}</ApplicationCompany>
                        <ApplicationStatusRow>
                          <StatusBadge status={application.status.toLowerCase()}>
                            {application.status}
                          </StatusBadge>
                          <ApplicationDate>Updated: {application.lastUpdate}</ApplicationDate>
                        </ApplicationStatusRow>
                        <ApplicationNextStep>{application.nextStep}</ApplicationNextStep>
                      </ApplicationInfo>
                    </ApplicationItem>
                  ))}
                </ApplicationsList>
              ) : (
                <EmptyState>
                  <p>You haven't applied to any internships yet.</p>
                  <LinkButton to="/internships">Browse Internships</LinkButton>
                </EmptyState>
              )}
            </CardBody>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Profile Completion</CardTitle>
            </CardHeader>
            <CardBody>
              <ProfileCompletion>
                <ProgressBar>
                  <ProgressFill width="75%" />
                </ProgressBar>
                <ProgressText>75% Complete</ProgressText>
                <ProfileTasks>
                  <ProfileTask completed>
                    <TaskIcon completed>✓</TaskIcon>
                    <TaskText completed>Basic Information</TaskText>
                  </ProfileTask>
                  <ProfileTask completed>
                    <TaskIcon completed>✓</TaskIcon>
                    <TaskText completed>Education Details</TaskText>
                  </ProfileTask>
                  <ProfileTask completed>
                    <TaskIcon completed>✓</TaskIcon>
                    <TaskText completed>Skills & Interests</TaskText>
                  </ProfileTask>
                  <ProfileTask>
                    <TaskIcon>○</TaskIcon>
                    <TaskText>Upload Resume</TaskText>
                  </ProfileTask>
                </ProfileTasks>
                <CompleteProfileButton to="/profile">Complete Profile</CompleteProfileButton>
              </ProfileCompletion>
            </CardBody>
          </Card>
        </GridColumn>
        
        <GridColumn>
          <Card>
            <CardHeader>
              <CardTitle>Suggested Internships</CardTitle>
              <ViewAllLink to="/internships">View All</ViewAllLink>
            </CardHeader>
            <CardBody>
              <InternshipsList>
                {suggestedInternships.map(internship => (
                  <InternshipCard key={internship.id}>
                    <InternshipHeader>
                      <CompanyLogo src={internship.logo || internship.companyLogo} alt={internship.company} />
                      <InternshipInfo>
                        <InternshipTitle>{internship.title}</InternshipTitle>
                        <InternshipCompany>{internship.company}</InternshipCompany>
                        <InternshipLocation>{internship.location}</InternshipLocation>
                      </InternshipInfo>
                      <MatchBadge percentage={internship.matchPercentage}>
                        {internship.matchPercentage}% Match
                      </MatchBadge>
                    </InternshipHeader>
                    
                    <InternshipDetails>
                      <InternshipDetail>
                        <DetailLabel>Duration:</DetailLabel>
                        <DetailValue>{internship.duration}</DetailValue>
                      </InternshipDetail>
                      <InternshipDetail>
                        <DetailLabel>Deadline:</DetailLabel>
                        <DetailValue>{internship.deadline}</DetailValue>
                      </InternshipDetail>
                    </InternshipDetails>
                    
                    <InternshipActions>
                      <ViewDetailsButton 
                        to={`/internships/${internship.id}`}
                        onClick={(e) => handleViewDetails(internship, e)}
                      >
                        View Details
                      </ViewDetailsButton>
                      <ApplyButton 
                        to={`/apply/${internship.id}`}
                        onClick={(e) => handleOpenApplicationModal(internship, e)}
                      >
                        Apply Now
                      </ApplyButton>
                    </InternshipActions>
                  </InternshipCard>
                ))}
              </InternshipsList>
            </CardBody>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardBody>
              <DeadlinesList>
                <DeadlineItem urgent>
                  <DeadlineDate>May 15, 2025</DeadlineDate>
                  <DeadlineInfo>
                    <DeadlineTitle>Frontend Developer Intern</DeadlineTitle>
                    <DeadlineCompany>Tech Solutions Inc.</DeadlineCompany>
                  </DeadlineInfo>
                  <DeadlineTag urgent>2 days left</DeadlineTag>
                </DeadlineItem>
                
                <DeadlineItem>
                  <DeadlineDate>May 20, 2025</DeadlineDate>
                  <DeadlineInfo>
                    <DeadlineTitle>Data Analyst Intern</DeadlineTitle>
                    <DeadlineCompany>Data Insights Co.</DeadlineCompany>
                  </DeadlineInfo>
                  <DeadlineTag>7 days left</DeadlineTag>
                </DeadlineItem>
                
                <DeadlineItem>
                  <DeadlineDate>May 25, 2025</DeadlineDate>
                  <DeadlineInfo>
                    <DeadlineTitle>Mobile App Developer Intern</DeadlineTitle>
                    <DeadlineCompany>App Innovators</DeadlineCompany>
                  </DeadlineInfo>
                  <DeadlineTag>12 days left</DeadlineTag>
                </DeadlineItem>
              </DeadlinesList>
            </CardBody>
          </Card>
        </GridColumn>
      </DashboardGrid>
    </Container>
  );
};

// Styled Components
const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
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

const ApplicationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ApplicationItem = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 15px;
  border-radius: 8px;
  background-color: #f9f9f9;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  }
`;

const ApplicationLogo = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 15px;
`;

const ApplicationInfo = styled.div`
  flex: 1;
`;

const ApplicationTitle = styled.div`
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 4px;
`;

const ApplicationCompany = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
`;

const ApplicationStatusRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: white;
  background-color: ${props => 
    props.status === 'accepted' ? '#4caf50' : 
    props.status === 'rejected' ? '#f44336' : 
    props.status === 'interview' ? '#ff9800' : 
    '#2196f3'};
`;

const ApplicationDate = styled.div`
  font-size: 12px;
  color: #888;
`;

const ApplicationNextStep = styled.div`
  font-size: 13px;
  color: #555;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 30px 0;
  
  p {
    color: #666;
    margin-bottom: 15px;
  }
`;

const LinkButton = styled(Link)`
  display: inline-block;
  background: rgba(79, 70, 229, 0.85);
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(129, 140, 248, 0.2) 0%,
      rgba(99, 102, 241, 0.2) 50%,
      rgba(79, 70, 229, 0.1) 100%
    );
    z-index: -1;
  }
  
  &:hover {
    background: rgba(79, 70, 229, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px -5px rgba(79, 70, 229, 0.5), 0 0 0 2px rgba(129, 140, 248, 0.3);
  }
`;

const ProfileCompletion = styled.div`
  padding: 10px 0;
`;

const ProgressBar = styled.div`
  height: 8px;
  background-color: #e0e0e0;
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.width || '0%'};
  background-color: #4caf50;
  border-radius: 4px;
`;

const ProgressText = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  text-align: right;
`;

const ProfileTasks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
`;

const ProfileTask = styled.div`
  display: flex;
  align-items: center;
`;

const TaskIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.completed ? '#e3f2fd' : '#f5f5f5'};
  color: ${props => props.completed ? '#2196f3' : '#9e9e9e'};
  margin-right: 10px;
  font-size: 14px;
`;

const TaskText = styled.span`
  color: ${props => props.completed ? '#333' : '#666'};
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
`;

const CompleteProfileButton = styled(Link)`
  display: block;
  text-align: center;
  background: rgba(79, 70, 229, 0.85);
  color: white;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(99, 102, 241, 0.5);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(129, 140, 248, 0.2) 0%,
      rgba(99, 102, 241, 0.2) 50%,
      rgba(79, 70, 229, 0.1) 100%
    );
    z-index: -1;
  }
  
  &:hover {
    background: rgba(79, 70, 229, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px -5px rgba(79, 70, 229, 0.5), 0 0 0 2px rgba(129, 140, 248, 0.3);
  }
`;

const InternshipsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const InternshipCard = styled.div`
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const InternshipHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
`;

const CompanyLogo = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 15px;
`;

const InternshipInfo = styled.div`
  flex: 1;
`;

const InternshipTitle = styled.div`
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 4px;
`;

const InternshipCompany = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 4px;
`;

const InternshipLocation = styled.div`
  font-size: 14px;
  color: #666;
`;

const MatchBadge = styled.div`
  background-color: ${props => 
    props.percentage >= 90 ? '#4caf50' : 
    props.percentage >= 80 ? '#ff9800' : 
    '#f44336'};
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
`;

const InternshipDetails = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
`;

const InternshipDetail = styled.div`
  display: flex;
  flex-direction: column;
`;

const DetailLabel = styled.span`
  font-size: 12px;
  color: #888;
  margin-bottom: 4px;
`;

const DetailValue = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const InternshipActions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
`;

const ViewDetailsButton = styled(Link)`
  flex: 1;
  text-align: center;
  padding: 8px 0;
  border: 1.5px solid rgba(99, 102, 241, 0.6);
  border-radius: 8px;
  color: rgba(79, 70, 229, 0.9);
  background: rgba(15, 23, 42, 0.3);
  box-shadow: inset 0 0 10px rgba(99, 102, 241, 0.1);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.25s ease;
  
  &:hover {
    background: rgba(99, 102, 241, 0.15);
    border-color: rgba(99, 102, 241, 0.8);
    transform: translateY(-2px);
    box-shadow: 0 7px 20px -5px rgba(31, 38, 135, 0.3), 0 0 0 2px rgba(99, 102, 241, 0.1);
  }
`;

const ApplyButton = styled(Link)`
  flex: 1;
  text-align: center;
  padding: 8px 0;
  border: 1px solid rgba(99, 102, 241, 0.5);
  border-radius: 8px;
  background: rgba(79, 70, 229, 0.85);
  color: white;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(129, 140, 248, 0.2) 0%,
      rgba(99, 102, 241, 0.2) 50%,
      rgba(79, 70, 229, 0.1) 100%
    );
    z-index: -1;
  }
  
  &:hover {
    background: rgba(79, 70, 229, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px -5px rgba(79, 70, 229, 0.5), 0 0 0 2px rgba(129, 140, 248, 0.3);
  }
`;

const DeadlinesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DeadlineItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background-color: ${props => props.urgent ? '#fff8e1' : '#f9f9f9'};
  border-left: 3px solid ${props => props.urgent ? '#ff9800' : '#e0e0e0'};
`;

const DeadlineDate = styled.div`
  width: 80px;
  font-size: 14px;
  font-weight: 500;
  color: #555;
`;

const DeadlineInfo = styled.div`
  flex: 1;
`;

const DeadlineTitle = styled.div`
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 2px;
`;

const DeadlineCompany = styled.div`
  font-size: 13px;
  color: #666;
`;

const DeadlineTag = styled.div`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.urgent ? '#e65100' : '#555'};
  background-color: ${props => props.urgent ? '#ffe0b2' : '#eeeeee'};
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const DetailItemLabel = styled.div`
  font-size: 13px;
  color: #666;
`;

const DetailItemValue = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: #333;
`;

const DetailDescription = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: #444;
  margin: 0;
`;

const DetailList = styled.ul`
  margin: 0;
  padding-left: 20px;
`;

const DetailListItem = styled.li`
  font-size: 14px;
  color: #444;
  margin-bottom: 8px;
  line-height: 1.5;
`;

// This component is defined for future use in action buttons
// eslint-disable-next-line no-unused-vars
const DetailActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 30px;
`;

// Provide custom styling for the modal buttons
const ModalSecondaryButton = styled(SecondaryButton)`
  padding: 10px 16px;
`;

const ModalPrimaryButton = styled(PrimaryButton)`
  padding: 10px 16px;
`;

const ViewAllLink = styled(Link)`
  color: ${props => props.theme.colors.primary};
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

export default StudentDashboard;