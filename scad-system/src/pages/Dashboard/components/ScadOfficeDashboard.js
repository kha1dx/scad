import React, { useState, useEffect } from 'react';
import { 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle,
  Flex,
  FormGroup,
  FormLabel,
  FormInput,
  Divider
} from '../../../styles/components';
import StudentsList from '../../../components/scadOffice/StudentsList/StudentsList';
import StudentProfile from '../../../components/scadOffice/StudentProfile/StudentProfile';
import ReportsList from '../../../components/scadOffice/ReportsList/ReportsList';
import CompaniesList from '../../../components/scadOffice/CompaniesList/CompaniesList';
import styled from 'styled-components';
import { 
  Card, 
  CardHeader, 
  CardBody, 
  CardTitle, 
  CardSubtitle,
  CardGrid,
  CardFooter,
  CardBadge
} from '../../../styles/components/ModernCard';
import { FaUserGraduate, FaBuilding, FaClipboardCheck, FaFileAlt, FaCog, FaChartLine } from 'react-icons/fa';

// Styled Components
const DashboardNav = styled.nav`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NavButton = styled.button`
  flex: 1;
  min-width: 150px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.textPrimary};
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.active ? props.theme.colors.primaryDark : 'rgba(0, 0, 0, 0.05)'};
    transform: translateY(-2px);
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const StatCard = styled(Card)`
  text-align: center;
  transition: all 0.3s ease;
  overflow: visible;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
  }
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 0.5rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 3px;
    background-color: ${props => props.theme.colors.primary};
    border-radius: 3px;
  }
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 1rem;
`;

const CycleManagementCard = styled(Card)`
  margin-bottom: 2rem;
  border-left: 4px solid ${props => props.theme.colors.primary};
`;

const DateInputGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: ${props => props.primary ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.primary ? 'white' : props.theme.colors.primary};
  border: ${props => props.primary ? 'none' : `1px solid ${props.theme.colors.primary}`};
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background-color: ${props => props.primary ? props.theme.colors.primaryDark : 'rgba(63, 81, 181, 0.05)'};
    transform: translateY(-2px);
    box-shadow: ${props => props.primary ? '0 4px 12px rgba(63, 81, 181, 0.2)' : 'none'};
  }
  
  svg {
    font-size: 1rem;
  }
`;

const ActivityItem = styled.div`
  padding: 0.75rem;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.02);
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ActivityIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: ${props => props.theme.colors.primaryLight};
  color: ${props => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: 500;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 0.25rem;
`;

const ActivityTime = styled.div`
  font-size: 0.8rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const ApprovalItem = styled.div`
  padding: 0.75rem;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  border-left: 3px solid ${props => props.theme.colors.warning};
  background-color: rgba(255, 193, 7, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ApprovalContent = styled.div`
  flex: 1;
`;

const ApprovalTitle = styled.div`
  font-weight: 500;
  color: ${props => props.theme.colors.textPrimary};
`;

const ApprovalCount = styled.div`
  font-size: 0.85rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const ApprovalAction = styled.button`
  padding: 0.4rem 0.75rem;
  background-color: ${props => props.theme.colors.warning};
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.theme.colors.warningDark};
  }
`;

const WelcomeSection = styled.div`
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  border-radius: 12px;
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 300px;
    height: 100%;
    background: url('https://cdn-icons-png.flaticon.com/512/2534/2534204.png') no-repeat;
    background-size: contain;
    background-position: right center;
    opacity: 0.1;
  }
`;

const WelcomeTitle = styled.h2`
  
  font-size: 1.8rem;
  color: white;
  margin: 0 0 0.5rem 0;
  font-weight: 600;
`;

const WelcomeText = styled.p`
  font-size: 1.1rem;
  margin: 0;
  max-width: 600px;
  opacity: 0.9;
`;

const QuickStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ScadOfficeDashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [cycleStartDate, setCycleStartDate] = useState('2025-05-01');
  const [cycleEndDate, setCycleEndDate] = useState('2025-08-31');
  const [isEditingCycle, setIsEditingCycle] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Function to handle viewing a student profile
  const handleViewStudentProfile = (studentId) => {
    setSelectedStudentId(studentId);
    setActiveView('studentProfile');
  };
  
  // Function to go back to students list
  const handleBackToStudents = () => {
    setSelectedStudentId(null);
    setActiveView('students');
  };

  // Function to save internship cycle dates
  const saveCycleDates = () => {
    // In a real application, this would update the dates in the database
    console.log(`Setting internship cycle: ${cycleStartDate} to ${cycleEndDate}`);
    setIsEditingCycle(false);
  };
  
  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Render the appropriate view based on activeView state
  const renderView = () => {
    switch (activeView) {
      case 'students':
        return <StudentsList onViewProfile={handleViewStudentProfile} />;
      case 'studentProfile':
        return <StudentProfile studentId={selectedStudentId} onBack={handleBackToStudents} />;
      case 'reports':
        return <ReportsList />;
      case 'companies':
        return <CompaniesList />;
      case 'settings':
        return (
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
            </CardHeader>
            <CardBody>
              <h3>Internship Cycle Management</h3>
              <p>Set the start and end dates for the current internship cycle.</p>
              
              {isEditingCycle ? (
                <>
                  <DateInputGroup>
                    <FormGroup>
                      <FormLabel>Cycle Start Date</FormLabel>
                      <FormInput 
                        type="date" 
                        value={cycleStartDate}
                        onChange={(e) => setCycleStartDate(e.target.value)}
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <FormLabel>Cycle End Date</FormLabel>
                      <FormInput 
                        type="date" 
                        value={cycleEndDate}
                        onChange={(e) => setCycleEndDate(e.target.value)}
                      />
                    </FormGroup>
                  </DateInputGroup>
                  
                  <Flex gap="1rem">
                    <ActionButton primary onClick={saveCycleDates}>Save Cycle</ActionButton>
                    <ActionButton onClick={() => setIsEditingCycle(false)}>Cancel</ActionButton>
                  </Flex>
                </>
              ) : (
                <>
                  <p><strong>Current Cycle:</strong> {formatDate(cycleStartDate)} to {formatDate(cycleEndDate)}</p>
                  <ActionButton primary onClick={() => setIsEditingCycle(true)}>Edit Cycle Dates</ActionButton>
                </>
              )}
              
              <Divider margin="2rem 0" />
              
              <h3>System Maintenance</h3>
              <p>Perform system maintenance tasks.</p>
              <Flex gap="1rem" flexWrap="wrap">
                <ActionButton>Archive Old Data</ActionButton>
                <ActionButton>Generate System Report</ActionButton>
                <ActionButton>Backup System</ActionButton>
              </Flex>
            </CardBody>
          </Card>
        );
      case 'dashboard':
      default:
        return (
          <>
            <WelcomeSection>
              <WelcomeTitle>Welcome to SCAD Office Dashboard</WelcomeTitle>
              <WelcomeText>
                Manage student internships, company partnerships, and monitor the overall internship program from this central dashboard.
              </WelcomeText>
            </WelcomeSection>
            
            <CycleManagementCard>
              <CardBody>
                <Flex justifyContent="space-between" alignItems="center" flexWrap="wrap">
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Current Internship Cycle</h3>
                    <p style={{ margin: 0 }}>
                      <strong>{formatDate(cycleStartDate)} to {formatDate(cycleEndDate)}</strong>
                      <CardBadge success style={{ marginLeft: '1rem' }}>Active</CardBadge>
                    </p>
                  </div>
                  <ActionButton 
                    primary
                    onClick={() => setActiveView('settings')}
                  >
                    Manage Cycle
                  </ActionButton>
                </Flex>
              </CardBody>
            </CycleManagementCard>
            
            <QuickStatsGrid>
              <StatCard>
                <CardBody>
                  <StatValue>152</StatValue>
                  <StatLabel>Active Students</StatLabel>
                </CardBody>
              </StatCard>
              <StatCard>
                <CardBody>
                  <StatValue>43</StatValue>
                  <StatLabel>Partner Companies</StatLabel>
                </CardBody>
              </StatCard>
              <StatCard>
                <CardBody>
                  <StatValue>87</StatValue>
                  <StatLabel>Active Internships</StatLabel>
                </CardBody>
              </StatCard>
              <StatCard>
                <CardBody>
                  <StatValue>24</StatValue>
                  <StatLabel>Pending Reports</StatLabel>
                </CardBody>
              </StatCard>
            </QuickStatsGrid>
            
            <CardGrid columns={2}>
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardSubtitle>{currentTime.toLocaleDateString()}</CardSubtitle>
                </CardHeader>
                <CardBody>
                  <ActivityItem>
                    <ActivityIcon>
                      <FaBuilding />
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>New company registration: Tech Solutions Inc.</ActivityTitle>
                      <ActivityTime>Today, 10:25 AM</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                  <ActivityItem>
                    <ActivityIcon>
                      <FaFileAlt />
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>Student Ahmed Mohamed submitted a new report</ActivityTitle>
                      <ActivityTime>Today, 09:15 AM</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                  <ActivityItem>
                    <ActivityIcon>
                      <FaBuilding />
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>5 new internship opportunities posted</ActivityTitle>
                      <ActivityTime>Yesterday, 04:30 PM</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                  <ActivityItem>
                    <ActivityIcon>
                      <FaClipboardCheck />
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>Faculty member approved 3 internship reports</ActivityTitle>
                      <ActivityTime>Yesterday, 02:45 PM</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                  <ActivityItem>
                    <ActivityIcon>
                      <FaUserGraduate />
                    </ActivityIcon>
                    <ActivityContent>
                      <ActivityTitle>PRO student status granted to 2 students</ActivityTitle>
                      <ActivityTime>May 8, 2025</ActivityTime>
                    </ActivityContent>
                  </ActivityItem>
                </CardBody>
                <CardFooter centered>
                  <ActionButton onClick={() => setActiveView('companies')}>
                    View All Activities
                  </ActionButton>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardBadge warning>Requires Action</CardBadge>
                </CardHeader>
                <CardBody>
                  <ApprovalItem>
                    <ApprovalContent>
                      <ApprovalTitle>Company Registrations</ApprovalTitle>
                      <ApprovalCount>3 awaiting approval</ApprovalCount>
                    </ApprovalContent>
                    <ApprovalAction>Review</ApprovalAction>
                  </ApprovalItem>
                  <ApprovalItem>
                    <ApprovalContent>
                      <ApprovalTitle>Internship Reports</ApprovalTitle>
                      <ApprovalCount>12 need review</ApprovalCount>
                    </ApprovalContent>
                    <ApprovalAction>Review</ApprovalAction>
                  </ApprovalItem>
                  <ApprovalItem>
                    <ApprovalContent>
                      <ApprovalTitle>PRO Status Requests</ApprovalTitle>
                      <ApprovalCount>5 students requesting verification</ApprovalCount>
                    </ApprovalContent>
                    <ApprovalAction>Review</ApprovalAction>
                  </ApprovalItem>
                  <ApprovalItem>
                    <ApprovalContent>
                      <ApprovalTitle>Company Profile Updates</ApprovalTitle>
                      <ApprovalCount>2 companies requesting changes</ApprovalCount>
                    </ApprovalContent>
                    <ApprovalAction>Review</ApprovalAction>
                  </ApprovalItem>
                </CardBody>
                <CardFooter centered>
                  <ActionButton primary onClick={() => setActiveView('reports')}>
                    Process All Approvals
                  </ActionButton>
                </CardFooter>
              </Card>
            </CardGrid>
          </>
        );
    }
  };
  
  return (
    <PageContainer>
      <Container>
        <PageHeader>
          <PageTitle>SCAD Office Dashboard</PageTitle>
        </PageHeader>
        
        <DashboardNav>
          <NavButton 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')}
          >
            <FaChartLine /> Dashboard
          </NavButton>
          <NavButton 
            active={activeView === 'students'} 
            onClick={() => setActiveView('students')}
          >
            <FaUserGraduate /> Students
          </NavButton>
          <NavButton 
            active={activeView === 'reports'} 
            onClick={() => setActiveView('reports')}
          >
            <FaFileAlt /> Reports
          </NavButton>
          <NavButton 
            active={activeView === 'companies'} 
            onClick={() => setActiveView('companies')}
          >
            <FaBuilding /> Companies
          </NavButton>
          <NavButton 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')}
          >
            <FaCog /> Settings
          </NavButton>
        </DashboardNav>
        
        {renderView()}
      </Container>
    </PageContainer>
  );
};

export default ScadOfficeDashboard;