import React, { useState,useEffect } from 'react';
const initialAppointments = []; 



const ProStudentDashboard = () => {
const [confirmationMessages, setConfirmationMessages] = useState([
  { text: "Your appointment was accepted by SCAD Office", type: "accepted" },
  { text: "Your appointment was rejected by SCAD Office", type: "rejected" }
]);

  const [acceptedMessage, setAcceptedMessage] = useState('');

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

const [callStatus, setCallStatus] = useState('idle'); // idle, accepted, rejected

  const [isCalling, setIsCalling] = useState(false);
const [incomingCall, setIncomingCall] = useState({ from: 'SCAD Office', status: 'ringing' }); // simulate call
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(true); // hardcoded for now
  const [notification, setNotification] = useState('');
const [appointments, setAppointments] = useState([
  { id: 201, from: 'Pro Student', to: 'SCAD Office', status: 'accepted' }
]);
const [appointmentDetails, setAppointmentDetails] = useState({ date: '', reason: '' });
const [showForm, setShowForm] = useState(false);
const [incomingRequests, setIncomingRequests] = useState([
  { id: 1, from: 'SCAD Office', to: 'Pro Student', status: 'pending' },
  { id: 2, from: 'SCAD Office', to: 'Pro Student', status: 'pending' }
]);

const respondToRequest = (id, decision) => {
  setIncomingRequests(prev =>
    prev.map(req =>
      req.id === id ? { ...req, status: decision } : req
    )
  );
  setNotification(`You ${decision} the appointment for ID ${id}`);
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
    
    <div className="container">
      <h1>PRO Student Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Enhance your career with additional resources as a PRO Student.</p>
      </div>
      <div className="card">
        <h3>Upcoming Workshops</h3>
        <p>Build skills for your career journey.</p>
        {/* Placeholder for workshops list */}
      </div>
      <div className="card">
        <h3>Career Guidance</h3>
        <p>Schedule appointments with career counselors.</p>
        {/* Placeholder for appointment scheduling */}
      </div>
      <div className="card">
  <h3>What Internships Count?</h3>
  <p>This video explains what types of internships are approved for your major.</p>
  <video width="100%" controls>
    <source src="/videos/internship-guidelines.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>

<div className="card" style={{ marginTop: '30px' }}>
  <h3>Companies That Viewed Your Profile</h3>
  {viewingCompanies.length === 0 ? (
    <p>No companies have viewed your profile yet.</p>
  ) : (
    <ul>
      {viewingCompanies.map((company, index) => (
        <li key={index}>
          🏢 <strong>{company.name}</strong> – Viewed on: {company.viewedAt}
        </li>
      ))}
    </ul>
  )}
</div>
<div style={{ marginBottom: '20px' }}>
  {confirmationMessages.map((msg, index) => (
    <div
      key={index}
      style={{
        backgroundColor: msg.type === 'accepted' ? '#d4edda' : '#f8d7da',
        color: msg.type === 'accepted' ? '#155724' : '#721c24',
        border: '1px solid',
        borderColor: msg.type === 'accepted' ? '#c3e6cb' : '#f5c6cb',
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '10px'
      }}
    >
      {msg.text}
    </div>
  ))}
</div>


<div style={{ marginTop: '30px' }}>
  <h3>Request a Video Call Appointment</h3>

  {!showForm ? (
    <button onClick={() => setShowForm(true)}>Request Appointment</button>
  ) : (
    <div style={{ marginTop: '10px' }}>
      <input
        type="datetime-local"
        value={appointmentDetails.date}
        onChange={(e) => setAppointmentDetails({ ...appointmentDetails, date: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Reason"
        value={appointmentDetails.reason}
        onChange={(e) => setAppointmentDetails({ ...appointmentDetails, reason: e.target.value })}
        required
        style={{ marginLeft: '10px' }}
      />
      <button
        style={{ marginLeft: '10px' }}
        onClick={() => {
          if (appointmentDetails.date && appointmentDetails.reason) {
            setAppointments([...appointments, appointmentDetails]);
            setAppointmentDetails({ date: '', reason: '' });
            setShowForm(false);
            alert('Appointment requested successfully!');
          } else {
            alert('Please fill all fields.');
          }
        }}
      >
        Submit
      </button>
    </div>
  )}
  {notification && (
  <div style={{ backgroundColor: '#dff0d8', padding: '10px', marginBottom: '15px', borderRadius: '5px' }}>
    {notification}
  </div>
)}

</div>
<div className="appointments-section">
  <h3>Incoming Appointment Requests</h3>
  {incomingRequests.length === 0 && <p>No pending requests.</p>}
  {incomingRequests.map(app => (
    <div key={app.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <p><strong>From:</strong> {app.from} {isOtherUserOnline ? "🟢 Online" : "⚪ Offline"}</p>
      <p><strong>Status:</strong> {app.status}</p>
      {app.status === 'pending' && (
        <>

          <button onClick={() => respondToRequest(app.id, 'accepted')}>Accept</button>
          <button onClick={() => respondToRequest(app.id, 'rejected')} style={{ marginLeft: '10px' }}>Reject</button>
        </>
      )}
      {app.status === 'accepted' && (
  <button onClick={() => setIncomingCall(app)}>Start Call</button>
)}
    </div>
  ))}
</div>



{incomingCall && (
  <div style={{ backgroundColor: '#f0f8ff', padding: '15px', marginTop: '20px', border: '2px solid #007bff' }}>
    <h4>📞 Incoming Call</h4>
    <p>From: {incomingCall.from}</p>
    <button onClick={() => {
  setCallActive(true);
  setIncomingCall(null);
}}>Accept</button>

    <button onClick={() => {
      alert('Call rejected.');
      setIncomingCall(null);
    }} style={{ marginLeft: '10px' }}>Reject</button>
  </div>
)}

{callActive && (
  <div style={{ marginTop: '20px', padding: '15px', border: '2px solid green' }}>
    <h4>🎥 Video Call In Progress</h4>
    <p>Status: {videoEnabled ? "📹 Video On" : "📵 Video Off"}, {micMuted ? "🔇 Muted" : "🎤 Mic On"}, {screenShared ? "🖥 Sharing Screen" : "🛑 Not Sharing"}</p>
    
    <button onClick={() => setVideoEnabled(prev => !prev)}>
      {videoEnabled ? "Disable Video" : "Enable Video"}
    </button>

    <button onClick={() => setMicMuted(prev => !prev)} style={{ marginLeft: '10px' }}>
      {micMuted ? "Unmute Mic" : "Mute Mic"}
    </button>

    <button onClick={() => setScreenShared(prev => !prev)} style={{ marginLeft: '10px' }}>
      {screenShared ? "Stop Screen Share" : "Share Screen"}
    </button>

    <button onClick={() => setCallActive(false)} style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
      Leave Call
    </button>

    <button onClick={() => setOtherUserLeft(true)} style={{ marginLeft: '10px' }}>
      Simulate Other User Leaving
    </button>

    {otherUserLeft && (
      <div style={{ marginTop: '10px', color: 'orange' }}>
        ⚠️ The other participant has left the call.
      </div>
    )}
  </div>
)}


<button
  onClick={() =>
    setIncomingCall({
      from: 'Scad Office',
      time: new Date().toLocaleTimeString(),
      status: 'ringing' // ✅ This is required for the conditional render to work
    })
  }
>
  Simulate Incoming Call
</button>


    </div>
  );
};

export default ProStudentDashboard;