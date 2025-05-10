import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SuggestedCompanies from '../../../components/proStudent/SuggestedCompanies/SuggestedCompanies';
import { useAuth } from '../../../contexts/AuthContext';

const initialAppointments = [
  { id: 201, from: 'Pro Student', to: 'SCAD Office', status: 'accepted', date: '2025-05-15T10:30', reason: 'Career guidance discussion' }
]; 

const mockWorkshops = [
  {
    id: 1,
    title: 'Technical Interview Preparation',
    date: 'May 15, 2025',
    location: 'Online (Zoom)',
    description: 'Learn strategies to ace technical interviews in the tech industry.'
  },
  {
    id: 2,
    title: 'Resume Building Workshop',
    date: 'May 22, 2025',
    location: 'Room H14, GUC Campus',
    description: 'Create a standout resume that highlights your skills and experiences.'
  },
  {
    id: 3,
    title: 'Industry Networking Event',
    date: 'June 5, 2025',
    location: 'Grand Hall, Main Campus',
    description: 'Connect with industry professionals and potential employers.'
  }
];

const counselors = [
  {
    id: 1,
    name: 'Dr. Sarah Ahmed',
    specialty: 'Technology Careers',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Mon-Wed, 10:00 AM - 2:00 PM'
  },
  {
    id: 2,
    name: 'Dr. Mohamed Hassan',
    specialty: 'Engineering Careers',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Tue-Thu, 1:00 PM - 5:00 PM'
  },
  {
    id: 3,
    name: 'Dr. Laila Ibrahim',
    specialty: 'Business & Management',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Wed-Fri, 9:00 AM - 12:00 PM'
  }
];

const ProStudentDashboard = () => {
  const { user } = useAuth() || { user: { name: 'Ahmed Mohamed' } };
  const [confirmationMessages, setConfirmationMessages] = useState([
    { text: "Your appointment was accepted by SCAD Office", type: "accepted" },
    { text: "Your appointment was rejected by SCAD Office", type: "rejected" }
  ]);

  const [viewingCompanies, setViewingCompanies] = useState([
    { name: 'Google', viewedAt: '2024-05-01' },
    { name: 'Amazon', viewedAt: '2024-05-02' },
    { name: 'Vodafone', viewedAt: '2024-05-04' }
  ]);

  const [callActive, setCallActive] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [micMuted, setMicMuted] = useState(false);
  const [screenShared, setScreenShared] = useState(false);
  const [otherUserLeft, setOtherUserLeft] = useState(false);
  const [notification, setNotification] = useState('');
  const [appointments, setAppointments] = useState(initialAppointments);
  const [appointmentDetails, setAppointmentDetails] = useState({ date: '', reason: '' });
  const [showForm, setShowForm] = useState(false);
  const [incomingRequests, setIncomingRequests] = useState([
    { id: 1, from: 'SCAD Office', to: 'Pro Student', status: 'pending', date: '2025-05-12T14:00', reason: 'Discuss internship opportunities' },
    { id: 2, from: 'SCAD Office', to: 'Pro Student', status: 'pending', date: '2025-05-17T11:30', reason: 'Review your resume and portfolio' }
  ]);
  const [activeWorkshops, setActiveWorkshops] = useState(mockWorkshops);
  const [activeCounselors, setActiveCounselors] = useState(counselors);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [currentDateTime] = useState(new Date());
  const [incomingCall, setIncomingCall] = useState(null);

  const respondToRequest = (id, decision) => {
    setIncomingRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: decision } : req
      )
    );
    setNotification(`You ${decision} the appointment for ID ${id}`);
  };

  const handleWorkshopRegistration = (workshopId) => {
    setActiveWorkshops(prev => 
      prev.map(workshop => 
        workshop.id === workshopId 
          ? { ...workshop, registered: true } 
          : workshop
      )
    );
    setNotification(`Successfully registered for the workshop!`);
    setSelectedWorkshop(null);
  };

  const handleScheduleMeeting = (counselorId) => {
    setShowForm(true);
    setAppointmentDetails({
      ...appointmentDetails,
      counselorId,
      to: activeCounselors.find(c => c.id === counselorId).name
    });
  };

  const submitAppointmentRequest = () => {
    if (appointmentDetails.date && appointmentDetails.reason) {
      const newAppointment = {
        id: Date.now(),
        from: user.name || 'Pro Student',
        to: appointmentDetails.to || 'SCAD Office',
        status: 'pending',
        date: appointmentDetails.date,
        reason: appointmentDetails.reason
      };
      
      setAppointments([...appointments, newAppointment]);
      setAppointmentDetails({ date: '', reason: '' });
      setShowForm(false);
      setNotification('Appointment requested successfully!');
    } else {
      setNotification('Please fill all required fields.');
    }
  };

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
    } else if (rejected) {
      setNotification(`You rejected an appointment with ${rejected.from}`);
    }
  }, [incomingRequests]);

  return (
    <DashboardContainer>
      {notification && (
        <NotificationBar type={notification.includes('rejected') ? 'error' : 'success'}>
          {notification}
        </NotificationBar>
      )}

      <WelcomeSection>
        <h1>PRO Student Dashboard</h1>
        <WelcomeCard>
          <h2>Welcome to SCAD System, {user.name || 'Pro Student'}</h2>
          <p>Enhance your career with additional resources as a PRO Student. Today is {currentDateTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          
          {confirmationMessages.length > 0 && (
            <ConfirmationMessagesContainer>
              {confirmationMessages.map((msg, index) => (
                <ConfirmationMessage key={index} type={msg.type}>
                  {msg.type === 'accepted' ? '✅ ' : '❌ '}{msg.text}
                  <CloseButton onClick={() => setConfirmationMessages(prev => prev.filter((_, i) => i !== index))}>×</CloseButton>
                </ConfirmationMessage>
              ))}
            </ConfirmationMessagesContainer>
          )}
        </WelcomeCard>
      </WelcomeSection>
      
      <DashboardGrid>
        <GridColumn>
          <DashboardCard>
            <h3>Upcoming Workshops</h3>
            <p>Build skills for your career journey.</p>
            <WorkshopsList>
              {activeWorkshops.map(workshop => (
                <WorkshopItem key={workshop.id} onClick={() => setSelectedWorkshop(workshop)}>
                  <WorkshopDate>{workshop.date}</WorkshopDate>
                  <WorkshopTitle>{workshop.title}</WorkshopTitle>
                  <WorkshopLocation>{workshop.location}</WorkshopLocation>
                  {workshop.registered && <RegisteredBadge>Registered</RegisteredBadge>}
                </WorkshopItem>
              ))}
            </WorkshopsList>
            <ViewAllButton>View All Workshops</ViewAllButton>
          </DashboardCard>
          
          <DashboardCard>
            <h3>Career Guidance</h3>
            <p>Schedule appointments with career counselors.</p>
            <CounselorsList>
              {activeCounselors.map(counselor => (
                <CounselorItem key={counselor.id}>
                  <CounselorImage src={counselor.image} alt={counselor.name} />
                  <CounselorInfo>
                    <CounselorName>{counselor.name}</CounselorName>
                    <CounselorSpecialty>{counselor.specialty}</CounselorSpecialty>
                    <CounselorAvailability>Available: {counselor.availability}</CounselorAvailability>
                    <ScheduleButton onClick={() => handleScheduleMeeting(counselor.id)}>
                      Schedule Meeting
                    </ScheduleButton>
                  </CounselorInfo>
                </CounselorItem>
              ))}
            </CounselorsList>
          </DashboardCard>

          <DashboardCard>
            <h3>What Internships Count?</h3>
            <p>This video explains what types of internships are approved for your major.</p>
            <VideoContainer>
              <video width="100%" controls poster="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg">
                <source src="/assets/videos/internship-guidelines.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </VideoContainer>
          </DashboardCard>
        </GridColumn>
        
        <GridColumn>
          <DashboardCard>
            <h3>Companies That Viewed Your Profile</h3>
            <p>These companies have viewed your profile recently.</p>
            {viewingCompanies.length === 0 ? (
              <EmptyState>
                <p>No companies have viewed your profile yet.</p>
              </EmptyState>
            ) : (
              <CompanyViewsList>
                {viewingCompanies.map((company, index) => (
                  <CompanyViewItem key={index}>
                    <CompanyViewIcon>🏢</CompanyViewIcon>
                    <CompanyViewDetails>
                      <CompanyName>{company.name}</CompanyName>
                      <ViewDate>Viewed on: {company.viewedAt}</ViewDate>
                    </CompanyViewDetails>
                  </CompanyViewItem>
                ))}
              </CompanyViewsList>
            )}
          </DashboardCard>

          <DashboardCard>
            <h3>Video Call Appointments</h3>

            <AppointmentRequestForm isVisible={showForm}>
              <h4>Request a New Appointment</h4>
              <FormInputGroup>
                <label>Date & Time:</label>
                <input
                  type="datetime-local"
                  value={appointmentDetails.date}
                  onChange={(e) => setAppointmentDetails({ ...appointmentDetails, date: e.target.value })}
                  min={new Date().toISOString().slice(0, 16)}
                  required
                />
              </FormInputGroup>
              <FormInputGroup>
                <label>Reason:</label>
                <input
                  type="text"
                  placeholder="Briefly describe the purpose of this meeting"
                  value={appointmentDetails.reason}
                  onChange={(e) => setAppointmentDetails({ ...appointmentDetails, reason: e.target.value })}
                  required
                />
              </FormInputGroup>
              <FormButtons>
                <Button onClick={() => setShowForm(false)} secondary>Cancel</Button>
                <Button onClick={submitAppointmentRequest}>Submit Request</Button>
              </FormButtons>
            </AppointmentRequestForm>

            {!showForm && (
              <Button onClick={() => setShowForm(true)}>Request New Appointment</Button>
            )}

            <SectionDivider />

            <h4>Your Appointments</h4>
            {appointments.length === 0 ? (
              <EmptyState>
                <p>You have no scheduled appointments.</p>
              </EmptyState>
            ) : (
              <AppointmentsList>
                {appointments.map(app => (
                  <AppointmentItem key={app.id} status={app.status}>
                    <AppointmentHeader>
                      <span>With: {app.to}</span>
                      <AppointmentStatus status={app.status}>
                        {app.status === 'accepted' ? '✅ Accepted' : 
                         app.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                      </AppointmentStatus>
                    </AppointmentHeader>
                    <AppointmentDetails>
                      <p><strong>Date:</strong> {new Date(app.date).toLocaleString()}</p>
                      <p><strong>Reason:</strong> {app.reason}</p>
                    </AppointmentDetails>
                    {app.status === 'accepted' && (
                      <Button onClick={() => setCallActive(true)}>
                        Start Call
                      </Button>
                    )}
                  </AppointmentItem>
                ))}
              </AppointmentsList>
            )}

            <SectionDivider />

            <h4>Incoming Appointment Requests</h4>
            {incomingRequests.length === 0 ? (
              <EmptyState>
                <p>No pending requests.</p>
              </EmptyState>
            ) : (
              <AppointmentsList>
                {incomingRequests.map(req => (
                  <AppointmentItem key={req.id} status={req.status}>
                    <AppointmentHeader>
                      <span>From: {req.from}</span>
                      <AppointmentStatus status={req.status}>
                        {req.status === 'accepted' ? '✅ Accepted' : 
                         req.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                      </AppointmentStatus>
                    </AppointmentHeader>
                    <AppointmentDetails>
                      <p><strong>Date:</strong> {new Date(req.date).toLocaleString()}</p>
                      <p><strong>Reason:</strong> {req.reason}</p>
                    </AppointmentDetails>
                    {req.status === 'pending' && (
                      <AppointmentActions>
                        <Button onClick={() => respondToRequest(req.id, 'accepted')}>
                          Accept
                        </Button>
                        <Button onClick={() => respondToRequest(req.id, 'rejected')} secondary>
                          Reject
                        </Button>
                      </AppointmentActions>
                    )}
                    {req.status === 'accepted' && (
                      <Button onClick={() => setIncomingCall(req)}>
                        Start Call
                      </Button>
                    )}
                  </AppointmentItem>
                ))}
              </AppointmentsList>
            )}

            <SectionDivider />

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button onClick={() => setIncomingCall({
                from: 'SCAD Office',
                time: new Date().toLocaleTimeString(),
                status: 'ringing'
              })}>
                Simulate Incoming Call
              </Button>
            </div>
          </DashboardCard>

          <SuggestedCompaniesCard>
            <h3>Suggested Companies for You</h3>
            <p>Based on your major and interests.</p>
            <SuggestedCompanies />
          </SuggestedCompaniesCard>
        </GridColumn>
      </DashboardGrid>

      {/* Workshop Details Modal */}
      {selectedWorkshop && (
        <ModalOverlay onClick={() => setSelectedWorkshop(null)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <h3>{selectedWorkshop.title}</h3>
              <CloseButton onClick={() => setSelectedWorkshop(null)}>×</CloseButton>
            </ModalHeader>
            <ModalBody>
              <p><strong>Date:</strong> {selectedWorkshop.date}</p>
              <p><strong>Location:</strong> {selectedWorkshop.location}</p>
              <p><strong>Description:</strong> {selectedWorkshop.description}</p>
              <p>Join this workshop to enhance your skills and network with professionals.</p>
            </ModalBody>
            <ModalFooter>
              {selectedWorkshop.registered ? (
                <Button disabled>Already Registered</Button>
              ) : (
                <Button onClick={() => handleWorkshopRegistration(selectedWorkshop.id)}>
                  Register Now
                </Button>
              )}
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}

      {/* Video Call Modal */}
      {incomingCall && (
        <ModalOverlay>
          <ModalContent small>
            <ModalHeader>
              <h3>📞 Incoming Call</h3>
            </ModalHeader>
            <ModalBody>
              <p><strong>From:</strong> {incomingCall.from}</p>
              <p>Would you like to accept this call?</p>
            </ModalBody>
            <ModalFooter>
              <Button 
                onClick={() => {
                  setCallActive(true);
                  setIncomingCall(null);
                }}
              >
                Accept Call
              </Button>
              <Button 
                secondary 
                onClick={() => {
                  setNotification('You rejected the call');
                  setIncomingCall(null);
                }}
              >
                Reject Call
              </Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}

      {/* Active Call Interface */}
      {callActive && (
        <ModalOverlay>
          <CallModalContent>
            <ModalHeader>
              <h3>🎥 Video Call In Progress</h3>
              <CloseButton onClick={() => {
                if (window.confirm('Are you sure you want to leave this call?')) {
                  setCallActive(false);
                }
              }}>×</CloseButton>
            </ModalHeader>
            <CallVideoArea>
              <MainVideoFeed>
                {videoEnabled ? (
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" alt="Video feed" />
                ) : (
                  <VideoPlaceholder>
                    <span>Camera Off</span>
                  </VideoPlaceholder>
                )}
              </MainVideoFeed>
              <SmallVideoFeed>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" alt="Your video" />
              </SmallVideoFeed>
            </CallVideoArea>
            <CallControls>
              <CallButton onClick={() => setVideoEnabled(prev => !prev)}>
                {videoEnabled ? "📷 Disable Video" : "📷 Enable Video"}
              </CallButton>
              <CallButton onClick={() => setMicMuted(prev => !prev)}>
                {micMuted ? "🔈 Unmute Mic" : "🔇 Mute Mic"}
              </CallButton>
              <CallButton onClick={() => setScreenShared(prev => !prev)}>
                {screenShared ? "🖥️ Stop Sharing" : "🖥️ Share Screen"}
              </CallButton>
              <CallButton danger onClick={() => {
                setCallActive(false);
                setNotification("Call ended");
              }}>
                📵 End Call
              </CallButton>
            </CallControls>
            <CallInfo>
              <p>Call duration: {Math.floor(Math.random() * 60)} minutes</p>
              {otherUserLeft && (
                <CallWarning>
                  ⚠️ The other participant has left the call.
                </CallWarning>
              )}
              <button 
                onClick={() => setOtherUserLeft(true)} 
                style={{ background: 'none', border: 'none', fontSize: '0.8rem', color: '#666', cursor: 'pointer' }}
              >
                Simulate other user leaving
              </button>
            </CallInfo>
          </CallModalContent>
        </ModalOverlay>
      )}
    </DashboardContainer>
  );
};

// Styled Components
const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
  font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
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

const ConfirmationMessagesContainer = styled.div`
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ConfirmationMessage = styled.div`
  padding: 10px 15px;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => props.type === 'accepted' ? '#d4edda' : '#f8d7da'};
  color: ${props => props.type === 'accepted' ? '#155724' : '#721c24'};
  border: 1px solid ${props => props.type === 'accepted' ? '#c3e6cb' : '#f5c6cb'};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 0 5px;
  line-height: 1;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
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
  cursor: pointer;
  position: relative;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f9f9f9;
  }
  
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

const RegisteredBadge = styled.span`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #4caf50;
  color: white;
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 12px;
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
  margin-bottom: 3px;
`;

const CounselorAvailability = styled.div`
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
`;

const SuggestedCompaniesCard = styled(DashboardCard)`
  overflow: hidden;
`;

const Button = styled.button`
  background-color: ${props => props.secondary ? '#f1f1f1' : '#2196f3'};
  color: ${props => props.secondary ? '#333' : 'white'};
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    background-color: ${props => props.secondary ? '#e0e0e0' : '#1976d2'};
  }
  
  &:disabled {
    background-color: #cccccc;
    color: #666666;
    cursor: not-allowed;
  }
`;

const ScheduleButton = styled(Button)`
  padding: 5px 10px;
`;

const VideoContainer = styled.div`
  border-radius: 8px;
  overflow: hidden;
  margin-top: 15px;
  
  video {
    display: block;
    border-radius: 8px;
  }
`;

const CompanyViewsList = styled.div`
  margin-top: 15px;
`;

const CompanyViewItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const CompanyViewIcon = styled.div`
  font-size: 24px;
  margin-right: 15px;
`;

const CompanyViewDetails = styled.div`
  flex: 1;
`;

const CompanyName = styled.div`
  font-weight: bold;
  margin-bottom: 3px;
`;

const ViewDate = styled.div`
  font-size: 14px;
  color: #666;
`;

const AppointmentRequestForm = styled.div`
  display: ${props => props.isVisible ? 'block' : 'none'};
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  
  h4 {
    margin-top: 0;
    margin-bottom: 15px;
  }
`;

const FormInputGroup = styled.div`
  margin-bottom: 15px;
  
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 500;
  }
  
  input {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
`;

const FormButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

const SectionDivider = styled.hr`
  border: 0;
  height: 1px;
  background-color: #eee;
  margin: 20px 0;
`;

const AppointmentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const AppointmentItem = styled.div`
  border: 1px solid #ddd;
  border-left: 4px solid ${props => {
    if (props.status === 'accepted') return '#4caf50';
    if (props.status === 'rejected') return '#f44336';
    return '#ff9800';
  }};
  border-radius: 8px;
  padding: 15px;
  background-color: #fafafa;
`;

const AppointmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-weight: 500;
`;

const AppointmentStatus = styled.span`
  font-size: 13px;
  font-weight: bold;
  color: ${props => {
    if (props.status === 'accepted') return '#4caf50';
    if (props.status === 'rejected') return '#f44336';
    return '#ff9800';
  }};
`;

const AppointmentDetails = styled.div`
  margin-bottom: 15px;
  
  p {
    margin: 5px 0;
    font-size: 14px;
  }
`;

const AppointmentActions = styled.div`
  display: flex;
  gap: 10px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 20px;
  color: #666;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin: 10px 0;
`;

const NotificationBar = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  padding: 12px 20px;
  background-color: ${props => props.type === 'error' ? '#f44336' : '#4caf50'};
  color: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out forwards;
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

const ModalOverlay = styled.div`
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
  border-radius: 10px;
  width: ${props => props.small ? '400px' : '600px'};
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

const CallModalContent = styled(ModalContent)`
  width: 800px;
`;

const ModalHeader = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h3 {
    margin: 0;
  }
`;

const ModalBody = styled.div`
  padding: 20px;
`;

const ModalFooter = styled.div`
  padding: 15px 20px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const CallVideoArea = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background-color: #111;
`;

const MainVideoFeed = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const VideoPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #333;
  color: white;
  font-size: 18px;
`;

const SmallVideoFeed = styled.div`
  position: absolute;
  width: 150px;
  height: 100px;
  bottom: 20px;
  right: 20px;
  border: 2px solid white;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const CallControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  padding: 15px;
  background-color: #f5f5f5;
`;

const CallButton = styled.button`
  background-color: ${props => props.danger ? '#f44336' : '#333'};
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 30px;
  cursor: pointer;
  
  &:hover {
    background-color: ${props => props.danger ? '#d32f2f' : '#555'};
  }
`;

const CallInfo = styled.div`
  padding: 10px 20px;
  text-align: center;
  font-size: 14px;
  color: #666;
`;

const CallWarning = styled.div`
  background-color: #fff3cd;
  color: #856404;
  padding: 8px 12px;
  border-radius: 4px;
  margin: 10px 0;
  font-weight: 500;
`;

export default ProStudentDashboard;