import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter, 
  CardTitle, 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  Button, 
  StatusBadge, 
  Tag, 
  TagGroup,
  Divider,
  Section,
  SectionTitle,
  Grid,
  GridItem,
  Flex
} from '../../../styles/components';
import styled from 'styled-components';

// Styled components specific to this component
const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const ProfileAvatar = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: ${props => props.theme.colors.primaryLight};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.primary};
  margin-right: 2rem;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @media (max-width: 768px) {
    margin-bottom: 1rem;
  }
`;

const ProfileInfo = styled.div`
  flex: 1;
`;

const ProfileName = styled.h2`
  margin: 0;
  font-size: 1.8rem;
`;

const ProfileId = styled.p`
  margin: 0.25rem 0 0.5rem 0;
  color: ${props => props.theme.colors.textSecondary};
  font-size: ${props => props.theme.typography.fontSize.md};
`;

const ProfileContact = styled.div`
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const InfoCard = styled(Card)`
  height: 100%;
`;

const InfoItem = styled.div`
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const InfoLabel = styled.div`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.div`
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
`;

const BackButton = styled(Button)`
  margin-bottom: 1rem;
`;

const CompanyLogo = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
  background-color: ${props => props.theme.colors.primaryLight};
  margin-right: 0.75rem;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 12px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: transparent;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1.5rem;
  cursor: pointer;
  
  &:hover {
    color: ${props => props.theme.colors.textPrimary};
  }
`;

const StudentProfile = ({ studentId, onBack }) => {
  // State for modals
  const [showInternshipDetails, setShowInternshipDetails] = useState(false);
  const [showReportDetails, setShowReportDetails] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);

  // Dummy data for student profile
  // In a real application, this would be fetched based on the studentId
  const student = {
    id: 'S-2025-001',
    name: 'Ahmed Mohamed',
    email: 'ahmed.mohamed@student.guc.edu.eg',
    phone: '+20 123 456 7890',
    major: 'Computer Science',
    semester: 6,
    gpa: 3.75,
    internshipStatus: 'current',
    skills: ['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'MongoDB', 'Express'],
    avatar: 'AM',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    address: 'New Cairo, Cairo, Egypt',
    dateOfBirth: '1999-05-15',
    enrollmentDate: '2021-09-01',
    expectedGraduation: '2025-06-30',
    currentInternship: {
      company: 'Tech Solutions Inc.',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      position: 'Frontend Developer Intern',
      startDate: '2025-01-15',
      endDate: '2025-04-15',
      supervisor: 'Mohamed Ahmed',
      supervisorEmail: 'mohamed.ahmed@techsolutions.com',
      supervisorPhone: '+20 123 987 6543',
      supervisorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      description: 'Working on developing responsive user interfaces using React and implementing API integrations for a customer management system.',
      technologies: ['React', 'Redux', 'REST APIs', 'Material UI'],
      achievements: [
        'Implemented a new dashboard interface that improved user engagement by 25%',
        'Reduced application load time by 40% through code optimization',
        'Created reusable component library for future projects'
      ]
    },
    academicAdvisor: 'Dr. Khaled Ibrahim',
    previousInternships: [
      {
        company: 'Digital Innovations',
        companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        position: 'Web Development Intern',
        startDate: '2024-06-01',
        endDate: '2024-08-31',
        status: 'completed',
        supervisor: 'Laila Hassan',
        supervisorEmail: 'laila@digitalinnovations.com',
        supervisorPhone: '+20 123 456 7777',
        supervisorImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
        description: 'Worked on developing and maintaining web applications for clients in the e-commerce sector.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
        achievements: [
          'Developed a responsive e-commerce website for a local business',
          'Implemented payment gateway integrations',
          'Optimized database queries improving site performance'
        ],
        report: {
          title: 'Web Development Internship at Digital Innovations',
          submissionDate: '2024-09-15',
          status: 'accepted',
          content: 'This report details my experience as a Web Development Intern at Digital Innovations during the summer of 2024. Throughout the internship, I gained valuable experience in web development technologies and best practices.',
          sections: [
            { title: 'Introduction', content: 'Overview of the company and my role' },
            { title: 'Projects', content: 'Details of the projects I worked on' },
            { title: 'Skills Acquired', content: 'New skills and technologies learned' },
            { title: 'Challenges', content: 'Challenges faced and how they were overcome' },
            { title: 'Conclusion', content: 'Summary of the internship experience' }
          ],
          evaluation: {
            technical: 85,
            communication: 90,
            problemSolving: 88,
            teamwork: 92,
            overall: 89
          }
        }
      }
    ]
  };

  // Function to get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'current':
        return <StatusBadge status="pending">Current Intern</StatusBadge>;
      case 'completed':
        return <StatusBadge status="accepted">Completed</StatusBadge>;
      case 'pending':
        return <StatusBadge status="interview">Application Pending</StatusBadge>;
      case 'none':
        return <StatusBadge status="closed">No Internship</StatusBadge>;
      default:
        return <StatusBadge>Unknown</StatusBadge>;
    }
  };

  // Function to handle viewing internship details
  const handleViewInternshipDetails = () => {
    setSelectedInternship(student.currentInternship);
    setShowInternshipDetails(true);
  };

  // Function to handle viewing report details
  const handleViewReport = (internship) => {
    setSelectedInternship(internship);
    setShowReportDetails(true);
  };

  return (
    <PageContainer>
      <Container>
        <BackButton variant="outline" onClick={onBack}>
          &larr; Back to Students List
        </BackButton>
        
        <Card>
          <CardBody>
            <ProfileHeader>
              <ProfileAvatar>
                {student.image ? (
                  <img src={student.image} alt={student.name} />
                ) : (
                  student.avatar
                )}
              </ProfileAvatar>
              <ProfileInfo>
                <ProfileName>{student.name}</ProfileName>
                <ProfileId>{student.id} • {student.major}</ProfileId>
                <div style={{ marginTop: '0.5rem' }}>
                  {getStatusBadge(student.internshipStatus)}
                </div>
                <ProfileContact>
                  <div>
                    <InfoLabel>Email</InfoLabel>
                    <InfoValue>{student.email}</InfoValue>
                  </div>
                  <div>
                    <InfoLabel>Phone</InfoLabel>
                    <InfoValue>{student.phone}</InfoValue>
                  </div>
                </ProfileContact>
              </ProfileInfo>
            </ProfileHeader>
            
            <TagGroup>
              {student.skills.map((skill, index) => (
                <Tag key={index} color="primary">{skill}</Tag>
              ))}
            </TagGroup>
          </CardBody>
        </Card>
        
        <Section>
          <SectionTitle>Academic Information</SectionTitle>
          <Grid columns={2} mobileColumns={1}>
            <GridItem>
              <InfoCard>
                <CardBody>
                  <InfoItem>
                    <InfoLabel>Major</InfoLabel>
                    <InfoValue>{student.major}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>Current Semester</InfoLabel>
                    <InfoValue>{student.semester}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>GPA</InfoLabel>
                    <InfoValue>{student.gpa}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>Enrollment Date</InfoLabel>
                    <InfoValue>{new Date(student.enrollmentDate).toLocaleDateString()}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>Expected Graduation</InfoLabel>
                    <InfoValue>{new Date(student.expectedGraduation).toLocaleDateString()}</InfoValue>
                  </InfoItem>
                </CardBody>
              </InfoCard>
            </GridItem>
            <GridItem>
              <InfoCard>
                <CardBody>
                  <InfoItem>
                    <InfoLabel>Address</InfoLabel>
                    <InfoValue>{student.address}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>Date of Birth</InfoLabel>
                    <InfoValue>{new Date(student.dateOfBirth).toLocaleDateString()}</InfoValue>
                  </InfoItem>
                  <InfoItem>
                    <InfoLabel>Academic Advisor</InfoLabel>
                    <InfoValue>{student.academicAdvisor}</InfoValue>
                  </InfoItem>
                </CardBody>
              </InfoCard>
            </GridItem>
          </Grid>
        </Section>
        
        {student.currentInternship && (
          <Section>
            <SectionTitle>Current Internship</SectionTitle>
            <Card>
              <CardBody>
                <Flex alignItems="center" marginBottom="1rem">
                  <CompanyLogo>
                    <img src={student.currentInternship.companyLogo} alt={student.currentInternship.company} />
                  </CompanyLogo>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0' }}>{student.currentInternship.position}</h3>
                    <p style={{ margin: 0, color: '#666' }}>{student.currentInternship.company}</p>
                  </div>
                </Flex>
                <Grid columns={2} mobileColumns={1}>
                  <GridItem>
                    <InfoItem>
                      <InfoLabel>Duration</InfoLabel>
                      <InfoValue>
                        {new Date(student.currentInternship.startDate).toLocaleDateString()} - 
                        {new Date(student.currentInternship.endDate).toLocaleDateString()}
                      </InfoValue>
                    </InfoItem>
                  </GridItem>
                  <GridItem>
                    <InfoItem>
                      <InfoLabel>Supervisor</InfoLabel>
                      <InfoValue>{student.currentInternship.supervisor}</InfoValue>
                    </InfoItem>
                  </GridItem>
                </Grid>
              </CardBody>
              <CardFooter>
                <Button variant="primary" onClick={handleViewInternshipDetails}>View Internship Details</Button>
              </CardFooter>
            </Card>
          </Section>
        )}
        
        {student.previousInternships && student.previousInternships.length > 0 && (
          <Section>
            <SectionTitle>Previous Internships</SectionTitle>
            {student.previousInternships.map((internship, index) => (
              <Card key={index} style={{ marginBottom: '1rem' }}>
                <CardBody>
                  <Flex justifyContent="space-between" alignItems="flex-start">
                    <Flex>
                      <CompanyLogo>
                        <img src={internship.companyLogo} alt={internship.company} />
                      </CompanyLogo>
                      <div>
                        <h3 style={{ margin: '0 0 0.5rem 0' }}>{internship.position}</h3>
                        <p style={{ margin: '0 0 0.5rem 0' }}>{internship.company}</p>
                        <p style={{ margin: '0', color: '#666' }}>
                          {new Date(internship.startDate).toLocaleDateString()} - 
                          {new Date(internship.endDate).toLocaleDateString()}
                        </p>
                      </div>
                    </Flex>
                    <StatusBadge status="accepted">Completed</StatusBadge>
                  </Flex>
                </CardBody>
                <CardFooter>
                  <Button variant="outline" onClick={() => handleViewReport(internship)}>View Report</Button>
                </CardFooter>
              </Card>
            ))}
          </Section>
        )}
      </Container>

      {/* Internship Details Modal */}
      {showInternshipDetails && selectedInternship && (
        <Modal>
          <ModalContent>
            <CloseButton onClick={() => setShowInternshipDetails(false)}>&times;</CloseButton>
            
            <Flex alignItems="center" marginBottom="1.5rem">
              <CompanyLogo style={{ width: '60px', height: '60px' }}>
                <img src={selectedInternship.companyLogo} alt={selectedInternship.company} />
              </CompanyLogo>
              <div>
                <h2 style={{ margin: '0 0 0.25rem 0' }}>{selectedInternship.position}</h2>
                <p style={{ margin: 0, color: '#666' }}>{selectedInternship.company}</p>
              </div>
            </Flex>
            
            <Grid columns={2} mobileColumns={1}>
              <GridItem>
                <InfoItem>
                  <InfoLabel>Start Date</InfoLabel>
                  <InfoValue>{new Date(selectedInternship.startDate).toLocaleDateString()}</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>End Date</InfoLabel>
                  <InfoValue>{new Date(selectedInternship.endDate).toLocaleDateString()}</InfoValue>
                </InfoItem>
              </GridItem>
              <GridItem>
                <InfoItem>
                  <InfoLabel>Status</InfoLabel>
                  <InfoValue>{getStatusBadge(selectedInternship.status || 'current')}</InfoValue>
                </InfoItem>
              </GridItem>
            </Grid>
            
            <Divider margin="1.5rem 0" />
            
            <h3>Supervisor Information</h3>
            <Flex alignItems="center" marginBottom="1rem">
              <ProfileAvatar style={{ width: '50px', height: '50px' }}>
                {selectedInternship.supervisorImage ? (
                  <img src={selectedInternship.supervisorImage} alt={selectedInternship.supervisor} />
                ) : (
                  selectedInternship.supervisor.charAt(0)
                )}
              </ProfileAvatar>
              <div>
                <h4 style={{ margin: '0 0 0.25rem 0' }}>{selectedInternship.supervisor}</h4>
                <p style={{ margin: 0, color: '#666' }}>{selectedInternship.supervisorEmail}</p>
                <p style={{ margin: 0, color: '#666' }}>{selectedInternship.supervisorPhone}</p>
              </div>
            </Flex>
            
            <Divider margin="1.5rem 0" />
            
            <h3>Internship Description</h3>
            <p>{selectedInternship.description}</p>
            
            <h3>Technologies Used</h3>
            <TagGroup>
              {selectedInternship.technologies && selectedInternship.technologies.map((tech, index) => (
                <Tag key={index}>{tech}</Tag>
              ))}
            </TagGroup>
            
            <h3>Key Achievements</h3>
            <ul>
              {selectedInternship.achievements && selectedInternship.achievements.map((achievement, index) => (
                <li key={index}>{achievement}</li>
              ))}
            </ul>
          </ModalContent>
        </Modal>
      )}

      {/* Report Details Modal */}
      {showReportDetails && selectedInternship && selectedInternship.report && (
        <Modal>
          <ModalContent>
            <CloseButton onClick={() => setShowReportDetails(false)}>&times;</CloseButton>
            
            <h2>{selectedInternship.report.title}</h2>
            <p style={{ color: '#666' }}>Submitted on {new Date(selectedInternship.report.submissionDate).toLocaleDateString()}</p>
            
            <Flex justifyContent="space-between" alignItems="center" marginTop="1rem" marginBottom="1.5rem">
              <Flex alignItems="center">
                <CompanyLogo>
                  <img src={selectedInternship.companyLogo} alt={selectedInternship.company} />
                </CompanyLogo>
                <div>
                  <p style={{ margin: 0, fontWeight: 500 }}>{selectedInternship.position}</p>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{selectedInternship.company}</p>
                </div>
              </Flex>
              {getStatusBadge(selectedInternship.report.status)}
            </Flex>
            
            <Divider margin="1.5rem 0" />
            
            <p>{selectedInternship.report.content}</p>
            
            <h3 style={{ marginTop: '1.5rem' }}>Report Sections</h3>
            {selectedInternship.report.sections.map((section, index) => (
              <Card key={index} style={{ marginBottom: '1rem' }}>
                <CardBody>
                  <h4>{section.title}</h4>
                  <p>{section.content}</p>
                </CardBody>
              </Card>
            ))}
            
            <h3 style={{ marginTop: '1.5rem' }}>Evaluation</h3>
            <Grid columns={2} mobileColumns={1}>
              <GridItem>
                <InfoItem>
                  <InfoLabel>Technical Skills</InfoLabel>
                  <InfoValue>{selectedInternship.report.evaluation.technical}/100</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>Communication</InfoLabel>
                  <InfoValue>{selectedInternship.report.evaluation.communication}/100</InfoValue>
                </InfoItem>
              </GridItem>
              <GridItem>
                <InfoItem>
                  <InfoLabel>Problem Solving</InfoLabel>
                  <InfoValue>{selectedInternship.report.evaluation.problemSolving}/100</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>Teamwork</InfoLabel>
                  <InfoValue>{selectedInternship.report.evaluation.teamwork}/100</InfoValue>
                </InfoItem>
              </GridItem>
            </Grid>
            
            <InfoItem style={{ marginTop: '1rem' }}>
              <InfoLabel>Overall Score</InfoLabel>
              <InfoValue style={{ fontSize: '1.2rem', color: '#4CAF50' }}>{selectedInternship.report.evaluation.overall}/100</InfoValue>
            </InfoItem>
          </ModalContent>
        </Modal>
      )}
    </PageContainer>
  );
};

export default StudentProfile;
