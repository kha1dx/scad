import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SuggestedCompanies from '../../../components/proStudent/SuggestedCompanies/SuggestedCompanies';
// Import only what's needed to avoid unused variable warnings
import { Button } from '../../../styles/components';

const ProStudentDashboard = () => {
// Commented out due to eslint warnings - not currently used
// const [confirmationMessages, setConfirmationMessages] = useState([
//   { text: "Your appointment was accepted by SCAD Office", type: "accepted" },
//   { text: "Your appointment was rejected by SCAD Office", type: "rejected" }
// ]);

  // const [acceptedMessage, setAcceptedMessage] = useState(''); // Unused - commented out

  // Commented out due to eslint warnings - not currently used
  // const [viewingCompanies, setViewingCompanies] = useState([
  //   { name: 'Google', viewedAt: '2024-05-01' },
  //   { name: 'Amazon', viewedAt: '2024-05-02' },
  //   { name: 'Vodafone', viewedAt: '2024-05-04' }
  // ]);


  // Call-related state - commented due to eslint warnings (unused variables)
  // const [callActive, setCallActive] = useState(false);
  // const [videoEnabled, setVideoEnabled] = useState(true);
  // const [micMuted, setMicMuted] = useState(false);
  // const [screenShared, setScreenShared] = useState(false);
  // const [otherUserLeft, setOtherUserLeft] = useState(false);
  // const [callStatus, setCallStatus] = useState('idle'); // idle, accepted, rejected

  // More call-related state - commented due to eslint warnings (unused variables)
  // const [isCalling, setIsCalling] = useState(false);
  // const [incomingCall, setIncomingCall] = useState({ from: 'SCAD Office', status: 'ringing' }); // simulate call
  // const [isOtherUserOnline, setIsOtherUserOnline] = useState(true); // hardcoded for now
  const [notification, setNotification] = useState('');
// const [appointments, setAppointments] = useState([
//   { id: 201, from: 'Pro Student', to: 'SCAD Office', status: 'accepted' }
// ]); // Commented out due to eslint warnings
// const [appointmentDetails, setAppointmentDetails] = useState({ date: '', reason: '' }); // Unused
// const [showForm, setShowForm] = useState(false); // Unused
// eslint-disable-next-line no-unused-vars
const [incomingRequests, setIncomingRequests] = useState([
  { id: 1, from: 'SCAD Office', to: 'Pro Student', status: 'pending' },
  { id: 2, from: 'SCAD Office', to: 'Pro Student', status: 'pending' }
]);

// Function commented out due to eslint warnings (unused function)
// const respondToRequest = (id, decision) => {
//   setIncomingRequests(prev =>
//     prev.map(req =>
//       req.id === id ? { ...req, status: decision } : req
//     )
//   );
//   setNotification(`You ${decision} the appointment for ID ${id}`);
// };
useEffect(() => {
  if (notification) {
    const timer = setTimeout(() => setNotification(""), 3000);
    return () => clearTimeout(timer);
  }
}, [notification]);

useEffect(() => {
  const accepted = incomingRequests.find(req => req.status === 'accepted');
  const rejected = incomingRequests.find(req => req.status === 'rejected');
  if (accepted) {
    setNotification(`You accepted an appointment with ${accepted.from}`);
    const timer = setTimeout(() => setNotification(""), 3000);
    return () => clearTimeout(timer);
  }
  else if (rejected) {
    setNotification(`You rejected an appointment with ${rejected.from}`);
    const timer = setTimeout(() => setNotification(""), 3000);
    return () => clearTimeout(timer);
  }
}, [incomingRequests]); 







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
  background-color: rgba(79, 70, 229, 0.1);
  color: rgba(79, 70, 229, 0.9);
  border: 1px solid rgba(79, 70, 229, 0.2);
  padding: 6px 12px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.25s ease;
  backdrop-filter: blur(4px);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(79, 70, 229, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(99, 102, 241, 0.15);
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
    text-decoration: underline;
    transform: translateY(-1px);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.3);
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

const ScheduleButton = styled(Button)`
  padding: 5px 10px;
  font-size: 14px;
  background: rgba(79, 70, 229, 0.85);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(99, 102, 241, 0.5);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background: rgba(79, 70, 229, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px -5px rgba(79, 70, 229, 0.5), 0 0 0 2px rgba(129, 140, 248, 0.3);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    animation: pulse 1.5s infinite;
  }
  
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.7); }
    70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
    100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
  }
`;

const SuggestedCompaniesSection = styled.div`
  width: 100%;
  overflow: hidden;
`;

export default ProStudentDashboard;