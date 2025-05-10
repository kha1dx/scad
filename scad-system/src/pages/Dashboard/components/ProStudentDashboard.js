import React, { useState, useEffect } from 'react';
import SuggestedCompanies from '../../../components/proStudent/SuggestedCompanies/SuggestedCompanies';
import { useAuth } from '../../../contexts/AuthContext';
import { initialAppointments, mockWorkshops, counselors } from '../../../data/mock/proStudent/dashboardData';
import * as S from '../../../styles/components/ProStudentDashboard/styles';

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
    <S.DashboardContainer>
      {notification && (
        <S.NotificationBar type={notification.includes('rejected') ? 'error' : 'success'}>
          {notification}
        </S.NotificationBar>
      )}

      <S.WelcomeSection>
        <h1>PRO Student Dashboard</h1>
        <S.WelcomeCard>
          <h2>Welcome to SCAD System, {user.name || 'Pro Student'}</h2>
          <p>Enhance your career with additional resources as a PRO Student. Today is {currentDateTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          
          {confirmationMessages.length > 0 && (
            <S.ConfirmationMessagesContainer>
              {confirmationMessages.map((msg, index) => (
                <S.ConfirmationMessage key={index} type={msg.type}>
                  {msg.type === 'accepted' ? '✅ ' : '❌ '}{msg.text}
                  <S.CloseButton onClick={() => setConfirmationMessages(prev => prev.filter((_, i) => i !== index))}>×</S.CloseButton>
                </S.ConfirmationMessage>
              ))}
            </S.ConfirmationMessagesContainer>
          )}
        </S.WelcomeCard>
      </S.WelcomeSection>
      
      <S.DashboardGrid>
        <S.GridColumn>
          <S.DashboardCard>
            <h3>Upcoming Workshops</h3>
            <p>Build skills for your career journey.</p>
            <S.WorkshopsList>
              {activeWorkshops.map(workshop => (
                <S.WorkshopItem key={workshop.id} onClick={() => setSelectedWorkshop(workshop)}>
                  <S.WorkshopDate>{workshop.date}</S.WorkshopDate>
                  <S.WorkshopTitle>{workshop.title}</S.WorkshopTitle>
                  <S.WorkshopLocation>{workshop.location}</S.WorkshopLocation>
                  {workshop.registered && <S.RegisteredBadge>Registered</S.RegisteredBadge>}
                </S.WorkshopItem>
              ))}
            </S.WorkshopsList>
            <S.ViewAllButton>View All Workshops</S.ViewAllButton>
          </S.DashboardCard>
          
          <S.DashboardCard>
            <h3>Career Guidance</h3>
            <p>Schedule appointments with career counselors.</p>
            <S.CounselorsList>
              {activeCounselors.map(counselor => (
                <S.CounselorItem key={counselor.id}>
                  <S.CounselorImage src={counselor.image} alt={counselor.name} />
                  <S.CounselorInfo>
                    <S.CounselorName>{counselor.name}</S.CounselorName>
                    <S.CounselorSpecialty>{counselor.specialty}</S.CounselorSpecialty>
                    <S.CounselorAvailability>Available: {counselor.availability}</S.CounselorAvailability>
                    <S.ScheduleButton onClick={() => handleScheduleMeeting(counselor.id)}>
                      Schedule Meeting
                    </S.ScheduleButton>
                  </S.CounselorInfo>
                </S.CounselorItem>
              ))}
            </S.CounselorsList>
          </S.DashboardCard>

          <S.DashboardCard>
            <h3>What Internships Count?</h3>
            <p>This video explains what types of internships are approved for your major.</p>
            <S.VideoContainer>
              <video width="100%" controls poster="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg">
                <source src="/assets/videos/internship-guidelines.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </S.VideoContainer>
          </S.DashboardCard>
        </S.GridColumn>
        
        <S.GridColumn>
          <S.DashboardCard>
            <h3>Companies That Viewed Your Profile</h3>
            <p>These companies have viewed your profile recently.</p>
            {viewingCompanies.length === 0 ? (
              <S.EmptyState>
                <p>No companies have viewed your profile yet.</p>
              </S.EmptyState>
            ) : (
              <S.CompanyViewsList>
                {viewingCompanies.map((company, index) => (
                  <S.CompanyViewItem key={index}>
                    <S.CompanyViewIcon>🏢</S.CompanyViewIcon>
                    <S.CompanyViewDetails>
                      <S.CompanyName>{company.name}</S.CompanyName>
                      <S.ViewDate>Viewed on: {company.viewedAt}</S.ViewDate>
                    </S.CompanyViewDetails>
                  </S.CompanyViewItem>
                ))}
              </S.CompanyViewsList>
            )}
          </S.DashboardCard>

          <S.DashboardCard>
            <h3>Video Call Appointments</h3>

            <S.AppointmentRequestForm isVisible={showForm}>
              <h4>Request a New Appointment</h4>
              <S.FormInputGroup>
                <label>Date & Time:</label>
                <input
                  type="datetime-local"
                  value={appointmentDetails.date}
                  onChange={(e) => setAppointmentDetails({ ...appointmentDetails, date: e.target.value })}
                  min={new Date().toISOString().slice(0, 16)}
                  required
                />
              </S.FormInputGroup>
              <S.FormInputGroup>
                <label>Reason:</label>
                <input
                  type="text"
                  placeholder="Briefly describe the purpose of this meeting"
                  value={appointmentDetails.reason}
                  onChange={(e) => setAppointmentDetails({ ...appointmentDetails, reason: e.target.value })}
                  required
                />
              </S.FormInputGroup>
              <S.FormButtons>
                <S.Button onClick={() => setShowForm(false)} secondary>Cancel</S.Button>
                <S.Button onClick={submitAppointmentRequest}>Submit Request</S.Button>
              </S.FormButtons>
            </S.AppointmentRequestForm>

            {!showForm && (
              <S.Button onClick={() => setShowForm(true)}>Request New Appointment</S.Button>
            )}

            <S.SectionDivider />

            <h4>Your Appointments</h4>
            {appointments.length === 0 ? (
              <S.EmptyState>
                <p>You have no scheduled appointments.</p>
              </S.EmptyState>
            ) : (
              <S.AppointmentsList>
                {appointments.map(app => (
                  <S.AppointmentItem key={app.id} status={app.status}>
                    <S.AppointmentHeader>
                      <span>With: {app.to}</span>
                      <S.AppointmentStatus status={app.status}>
                        {app.status === 'accepted' ? '✅ Accepted' : 
                         app.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                      </S.AppointmentStatus>
                    </S.AppointmentHeader>
                    <S.AppointmentDetails>
                      <p><strong>Date:</strong> {new Date(app.date).toLocaleString()}</p>
                      <p><strong>Reason:</strong> {app.reason}</p>
                    </S.AppointmentDetails>
                    {app.status === 'accepted' && (
                      <S.Button onClick={() => setCallActive(true)}>
                        Start Call
                      </S.Button>
                    )}
                  </S.AppointmentItem>
                ))}
              </S.AppointmentsList>
            )}

            <S.SectionDivider />

            <h4>Incoming Appointment Requests</h4>
            {incomingRequests.length === 0 ? (
              <S.EmptyState>
                <p>No pending requests.</p>
              </S.EmptyState>
            ) : (
              <S.AppointmentsList>
                {incomingRequests.map(req => (
                  <S.AppointmentItem key={req.id} status={req.status}>
                    <S.AppointmentHeader>
                      <span>From: {req.from}</span>
                      <S.AppointmentStatus status={req.status}>
                        {req.status === 'accepted' ? '✅ Accepted' : 
                         req.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                      </S.AppointmentStatus>
                    </S.AppointmentHeader>
                    <S.AppointmentDetails>
                      <p><strong>Date:</strong> {new Date(req.date).toLocaleString()}</p>
                      <p><strong>Reason:</strong> {req.reason}</p>
                    </S.AppointmentDetails>
                    {req.status === 'pending' && (
                      <S.AppointmentActions>
                        <S.Button onClick={() => respondToRequest(req.id, 'accepted')}>
                          Accept
                        </S.Button>
                        <S.Button onClick={() => respondToRequest(req.id, 'rejected')} secondary>
                          Reject
                        </S.Button>
                      </S.AppointmentActions>
                    )}
                    {req.status === 'accepted' && (
                      <S.Button onClick={() => setIncomingCall(req)}>
                        Start Call
                      </S.Button>
                    )}
                  </S.AppointmentItem>
                ))}
              </S.AppointmentsList>
            )}

            <S.SectionDivider />

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <S.Button onClick={() => setIncomingCall({
                from: 'SCAD Office',
                time: new Date().toLocaleTimeString(),
                status: 'ringing'
              })}>
                Simulate Incoming Call
              </S.Button>
            </div>
          </S.DashboardCard>

          <S.SuggestedCompaniesCard>
            <h3>Suggested Companies for You</h3>
            <p>Based on your major and interests.</p>
            <SuggestedCompanies />
          </S.SuggestedCompaniesCard>
        </S.GridColumn>
      </S.DashboardGrid>

      {/* Workshop Details Modal */}
      {selectedWorkshop && (
        <S.ModalOverlay onClick={() => setSelectedWorkshop(null)}>
          <S.ModalContent onClick={e => e.stopPropagation()}>
            <S.ModalHeader>
              <h3>{selectedWorkshop.title}</h3>
              <S.CloseButton onClick={() => setSelectedWorkshop(null)}>×</S.CloseButton>
            </S.ModalHeader>
            <S.ModalBody>
              <p><strong>Date:</strong> {selectedWorkshop.date}</p>
              <p><strong>Location:</strong> {selectedWorkshop.location}</p>
              <p><strong>Description:</strong> {selectedWorkshop.description}</p>
              <p>Join this workshop to enhance your skills and network with professionals.</p>
            </S.ModalBody>
            <S.ModalFooter>
              {selectedWorkshop.registered ? (
                <S.Button disabled>Already Registered</S.Button>
              ) : (
                <S.Button onClick={() => handleWorkshopRegistration(selectedWorkshop.id)}>
                  Register Now
                </S.Button>
              )}
            </S.ModalFooter>
          </S.ModalContent>
        </S.ModalOverlay>
      )}

      {/* Video Call Modal */}
      {incomingCall && (
        <S.ModalOverlay>
          <S.ModalContent small>
            <S.ModalHeader>
              <h3>📞 Incoming Call</h3>
            </S.ModalHeader>
            <S.ModalBody>
              <p><strong>From:</strong> {incomingCall.from}</p>
              <p>Would you like to accept this call?</p>
            </S.ModalBody>
            <S.ModalFooter>
              <S.Button 
                onClick={() => {
                  setCallActive(true);
                  setIncomingCall(null);
                }}
              >
                Accept Call
              </S.Button>
              <S.Button 
                secondary 
                onClick={() => {
                  setNotification('You rejected the call');
                  setIncomingCall(null);
                }}
              >
                Reject Call
              </S.Button>
            </S.ModalFooter>
          </S.ModalContent>
        </S.ModalOverlay>
      )}

      {/* Active Call Interface */}
      {callActive && (
        <S.ModalOverlay>
          <S.CallModalContent>
            <S.ModalHeader>
              <h3>🎥 Video Call In Progress</h3>
              <S.CloseButton onClick={() => {
                if (window.confirm('Are you sure you want to leave this call?')) {
                  setCallActive(false);
                }
              }}>×</S.CloseButton>
            </S.ModalHeader>
            <S.CallVideoArea>
              <S.MainVideoFeed>
                {videoEnabled ? (
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" alt="Video feed" />
                ) : (
                  <S.VideoPlaceholder>
                    <span>Camera Off</span>
                  </S.VideoPlaceholder>
                )}
              </S.MainVideoFeed>
              <S.SmallVideoFeed>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" alt="Your video" />
              </S.SmallVideoFeed>
            </S.CallVideoArea>
            <S.CallControls>
              <S.CallButton onClick={() => setVideoEnabled(prev => !prev)}>
                {videoEnabled ? "📷 Disable Video" : "📷 Enable Video"}
              </S.CallButton>
              <S.CallButton onClick={() => setMicMuted(prev => !prev)}>
                {micMuted ? "🔈 Unmute Mic" : "🔇 Mute Mic"}
              </S.CallButton>
              <S.CallButton onClick={() => setScreenShared(prev => !prev)}>
                {screenShared ? "🖥️ Stop Sharing" : "🖥️ Share Screen"}
              </S.CallButton>
              <S.CallButton danger onClick={() => {
                setCallActive(false);
                setNotification("Call ended");
              }}>
                📵 End Call
              </S.CallButton>
            </S.CallControls>
            <S.CallInfo>
              <p>Call duration: {Math.floor(Math.random() * 60)} minutes</p>
              {otherUserLeft && (
                <S.CallWarning>
                  ⚠️ The other participant has left the call.
                </S.CallWarning>
              )}
              <button 
                onClick={() => setOtherUserLeft(true)} 
                style={{ background: 'none', border: 'none', fontSize: '0.8rem', color: '#666', cursor: 'pointer' }}
              >
                Simulate other user leaving
              </button>
            </S.CallInfo>
          </S.CallModalContent>
        </S.ModalOverlay>
      )}
    </S.DashboardContainer>
  );
};

export default ProStudentDashboard;