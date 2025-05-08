import React, { useState } from 'react';
import { 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  Card, 
  CardHeader, 
  CardBody, 
  CardTitle, 
  Button, 
  Grid, 
  GridItem,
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

const DashboardNav = styled.nav`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NavButton = styled(Button)`
  flex: 1;
  min-width: 150px;
`;

const StatCard = styled(Card)`
  text-align: center;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const CycleManagementCard = styled(Card)`
  margin-bottom: 2rem;
`;

const DateInputGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ScadOfficeDashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [cycleStartDate, setCycleStartDate] = useState('2025-05-01');
  const [cycleEndDate, setCycleEndDate] = useState('2025-08-31');
  const [isEditingCycle, setIsEditingCycle] = useState(false);
  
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
                    <Button variant="primary" onClick={saveCycleDates}>Save Cycle</Button>
                    <Button variant="outline" onClick={() => setIsEditingCycle(false)}>Cancel</Button>
                  </Flex>
                </>
              ) : (
                <>
                  <p><strong>Current Cycle:</strong> {new Date(cycleStartDate).toLocaleDateString()} to {new Date(cycleEndDate).toLocaleDateString()}</p>
                  <Button variant="primary" onClick={() => setIsEditingCycle(true)}>Edit Cycle Dates</Button>
                </>
              )}
              
              <Divider margin="2rem 0" />
              
              <h3>System Maintenance</h3>
              <p>Perform system maintenance tasks.</p>
              <Flex gap="1rem" flexWrap="wrap">
                <Button variant="outline">Archive Old Data</Button>
                <Button variant="outline">Generate System Report</Button>
                <Button variant="outline">Backup System</Button>
              </Flex>
            </CardBody>
          </Card>
        );
      case 'dashboard':
      default:
        return (
          <>
            <CycleManagementCard>
              <CardBody>
                <Flex justifyContent="space-between" alignItems="center" flexWrap="wrap">
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Current Internship Cycle</h3>
                    <p style={{ margin: 0 }}><strong>{new Date(cycleStartDate).toLocaleDateString()} to {new Date(cycleEndDate).toLocaleDateString()}</strong></p>
                  </div>
                  <Button 
                    variant="primary" 
                    onClick={() => setActiveView('settings')}
                  >
                    Manage Cycle
                  </Button>
                </Flex>
              </CardBody>
            </CycleManagementCard>
            
            <Grid columns={4} mobileColumns={2}>
              <GridItem>
                <StatCard>
                  <CardBody>
                    <StatValue>152</StatValue>
                    <StatLabel>Active Students</StatLabel>
                  </CardBody>
                </StatCard>
              </GridItem>
              <GridItem>
                <StatCard>
                  <CardBody>
                    <StatValue>43</StatValue>
                    <StatLabel>Partner Companies</StatLabel>
                  </CardBody>
                </StatCard>
              </GridItem>
              <GridItem>
                <StatCard>
                  <CardBody>
                    <StatValue>87</StatValue>
                    <StatLabel>Active Internships</StatLabel>
                  </CardBody>
                </StatCard>
              </GridItem>
              <GridItem>
                <StatCard>
                  <CardBody>
                    <StatValue>24</StatValue>
                    <StatLabel>Pending Reports</StatLabel>
                  </CardBody>
                </StatCard>
              </GridItem>
            </Grid>
            
            <Grid columns={2} mobileColumns={1} style={{ marginTop: '2rem' }}>
              <GridItem>
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      <li>New company registration: Tech Solutions Inc.</li>
                      <li>Student Ahmed Mohamed submitted a new report</li>
                      <li>5 new internship opportunities posted</li>
                      <li>Faculty member approved 3 internship reports</li>
                      <li>PRO student status granted to 2 students</li>
                    </ul>
                    <Flex justifyContent="center" marginTop="1rem">
                      <Button variant="outline" size="small">View All Activities</Button>
                    </Flex>
                  </CardBody>
                </Card>
              </GridItem>
              <GridItem>
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Approvals</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      <li>3 company registrations awaiting approval</li>
                      <li>12 internship reports need review</li>
                      <li>5 students requesting PRO status verification</li>
                      <li>2 companies requesting profile updates</li>
                    </ul>
                    <Flex justifyContent="center" marginTop="1rem">
                      <Button variant="outline" size="small">Process Approvals</Button>
                    </Flex>
                  </CardBody>
                </Card>
              </GridItem>
            </Grid>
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
            variant={activeView === 'dashboard' ? 'primary' : 'outline'} 
            onClick={() => setActiveView('dashboard')}
          >
            Dashboard
          </NavButton>
          <NavButton 
            variant={activeView === 'students' ? 'primary' : 'outline'} 
            onClick={() => setActiveView('students')}
          >
            Students
          </NavButton>
          <NavButton 
            variant={activeView === 'reports' ? 'primary' : 'outline'} 
            onClick={() => setActiveView('reports')}
          >
            Reports
          </NavButton>
          <NavButton 
            variant={activeView === 'companies' ? 'primary' : 'outline'} 
            onClick={() => setActiveView('companies')}
          >
            Companies
          </NavButton>
          <NavButton 
            variant={activeView === 'settings' ? 'primary' : 'outline'} 
            onClick={() => setActiveView('settings')}
          >
            Settings
          </NavButton>
        </DashboardNav>
        
        {renderView()}
      </Container>
    </PageContainer>
  );
};

export default ScadOfficeDashboard;