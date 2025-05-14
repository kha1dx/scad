import React, { useState, useEffect } from 'react';
import { 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle
} from '../../../styles/components';
import { CardGrid } from '../../../styles/components/ModernCard';
import styled, { keyframes } from 'styled-components';
import FacultyReportsList from '../../../components/faculty/FacultyReportsList/FacultyReportsList';
import FacultyNav from '../../../components/faculty/FacultyNav/FacultyNav';
import FacultyInternshipListing from '../../../components/faculty/FacultyInternshipListing/FacultyInternshipListing';
import FacultyDownloadCenter from '../../../components/faculty/FacultyDownloadCenter/FacultyDownloadCenter';
import FacultyStatistics from '../../../components/faculty/FacultyStatistics/FacultyStatistics';
import { FaChartLine, FaFileAlt, FaChartBar, FaBriefcase, FaDownload } from 'react-icons/fa';

// Animation keyframes
const titleGlow = keyframes`
  0% { text-shadow: 0 0 10px rgba(99, 102, 241, 0.5), 0 0 20px rgba(99, 102, 241, 0.3); }
  50% { text-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 30px rgba(99, 102, 241, 0.5); }
  100% { text-shadow: 0 0 10px rgba(99, 102, 241, 0.5), 0 0 20px rgba(99, 102, 241, 0.3); }
`;

const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const lightSweep = keyframes`
  0% { background-position: -300% 0; }
  100% { background-position: 300% 0; }
`;

// Styled components
const StyledPageContainer = styled(PageContainer)`
  position: relative;
  overflow: hidden;
  min-height: unset;
  padding: 2rem 0;
`;

const GlowingPageTitle = styled(PageTitle)`
  color: rgba(255, 255, 255, 0.95);
  position: relative;
  animation: ${titleGlow} 4s infinite ease-in-out, ${floatAnimation} 6s infinite ease-in-out;
  letter-spacing: 1px;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, rgba(99, 102, 241, 0.8), transparent);
    border-radius: 1px;
  }
`;

const SpaceBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  background-image: 
    radial-gradient(1px 1px at 5% 5%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 25% 20%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 50% 5%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 75% 25%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 95% 15%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 10% 40%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 30% 65%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 55% 45%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 80% 70%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 90% 55%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 15% 80%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 35% 95%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 60% 85%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 85% 90%, rgba(255, 255, 255, 0.6) 1px, transparent 0),
    radial-gradient(1px 1px at 95% 80%, rgba(255, 255, 255, 0.6) 1px, transparent 0);
  opacity: 0.3;
`;

const WelcomeSection = styled.div`
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(41, 121, 255, 0.2) 0%, rgba(77, 171, 247, 0.3) 100%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.18);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 10% 20%, rgba(28, 175, 252, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 30%, rgba(117, 91, 255, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 30% 70%, rgba(252, 99, 251, 0.1) 0%, transparent 40%);
    z-index: -1;
    opacity: 0.1;
  }
`;

const WelcomeTitle = styled.h2`
  font-size: 2rem;
  color: rgba(255, 255, 255, 0.95);
  margin: 0 0 0.8rem 0;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-shadow: 0 0 15px rgba(114, 137, 218, 0.5);
  position: relative;
  z-index: 2;
`;

const WelcomeText = styled.p`
  font-size: 1.1rem;
  margin: 0;
  max-width: 600px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
  position: relative;
  z-index: 2;
`;

const StyledCard = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  h3 {
    color: rgba(255, 255, 255, 0.95);
    margin: 0 0 1rem 0;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-shadow: 0 0 10px rgba(114, 137, 218, 0.3);
  }
  
  p, ul, li, button {
    color: rgba(255, 255, 255, 0.8);
  }

  button.btn {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.8) 0%, rgba(79, 82, 193, 0.9) 100%);
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
    
    &:hover {
      transform: translateY(-2px);
    }
  }
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const FacultyDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedReport, setSelectedReport] = useState(null);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);

  // Faculty-specific report stats
  const reportStats = {
    accepted: 42,
    rejected: 7,
    flagged: 3,
    avgReviewTime: '1.3 days',
    pendingReview: 15
  };

  // Department data for statistics
  const trendData = {
    courses: ['CS101', 'MKT210', 'ENG303'],
    companies: ['Google', 'IBM', 'Nestlé'],
    frequentCompanies: ['Amazon', 'Vodafone', 'Microsoft']
  };

  // View handlers for different dashboard sections
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <>
            <WelcomeSection>
              <WelcomeTitle>Welcome to Faculty Dashboard</WelcomeTitle>
              <WelcomeText>
                Review student internship reports, monitor internship opportunities, 
                and generate department performance analytics.
              </WelcomeText>
            </WelcomeSection>
            
            <CardContainer>
              <StyledCard>
                <h3>Student Reports</h3>
                <p>Review and evaluate student internship reports. Accept, flag, or reject reports based on your evaluation.</p>
                <button className="btn" onClick={() => setActiveView('reports')}>View Reports</button>
              </StyledCard>
              
              <StyledCard>
                <h3>Available Internships</h3>
                <p>Browse available internship opportunities for your department students.</p>
                <button className="btn" onClick={() => setActiveView('internships')}>View Internships</button>
              </StyledCard>
              
              <StyledCard>
                <h3>Department Statistics</h3>
                <p>View analytics and trends related to your department's internship program.</p>
                <button className="btn" onClick={() => setActiveView('statistics')}>View Statistics</button>
              </StyledCard>
              
              <StyledCard>
                <h3>Download Reports</h3>
                <p>Generate and download PDF reports for department analysis and record-keeping.</p>
                <button className="btn" onClick={() => setActiveView('downloads')}>Download Center</button>
              </StyledCard>
            </CardContainer>
          </>
        );
        
      case 'reports':
        // Using the faculty-specific FacultyReportsList component
        return <FacultyReportsList />;
        
      case 'internships':
        // Using the faculty-specific InternshipListing component
        return <FacultyInternshipListing />;
        
      case 'statistics':
        return <FacultyStatistics />;
        
      case 'downloads':
        return <FacultyDownloadCenter />;
        
      default:
        return <div>Select an option from the navigation bar</div>;
    }
  };

  return (
    <StyledPageContainer>
      <SpaceBackground />
      <Container>
        <PageHeader>
          <GlowingPageTitle>Faculty Dashboard</GlowingPageTitle>
        </PageHeader>

        <FacultyNav
          activeView={activeView}
          onChangeView={setActiveView}
        />

        {renderView()}
      </Container>
    </StyledPageContainer>
  );
};

export default FacultyDashboard;