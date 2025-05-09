import React, { useState,useEffect } from 'react';
const initialAppointments = [];


const ScadOfficeDashboard = () => {
const [acceptedMessage, setAcceptedMessage] = useState('');
const [confirmationMessages, setConfirmationMessages] = useState([
  { text: "Your appointment was accepted by Ahmed (Pro Student)", type: "accepted" },
  { text: "Your appointment was rejected by Noura (Pro Student)", type: "rejected" }
]);


  const [callActive, setCallActive] = useState(false);
const [videoEnabled, setVideoEnabled] = useState(true);
const [micMuted, setMicMuted] = useState(false);
const [screenShared, setScreenShared] = useState(false);
const [otherUserLeft, setOtherUserLeft] = useState(false);

  const [callStatus, setCallStatus] = useState('idle'); // idle, accepted, rejected
  
    const [isCalling, setIsCalling] = useState(false);
const [incomingCall, setIncomingCall] = useState({ from: 'Ahmed (Pro Student)', status: 'ringing' }); // simulate call
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(true); // hardcoded for now

  const [notification, setNotification] = useState('');
const [appointments, setAppointments] = useState([
  { id: 301, from: 'SCAD Office', to: 'Ahmed (Pro Student)', status: 'accepted' }
]);
const [appointmentDetails, setAppointmentDetails] = useState({ date: '', reason: '' });
const [showForm, setShowForm] = useState(false);
const [incomingRequests, setIncomingRequests] = useState([
  { id: 101, from: 'Ahmed (Pro Student)', to: 'SCAD Office', status: 'pending' },
  { id: 102, from: 'Noura (Pro Student)', to: 'SCAD Office', status: 'pending' }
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
      <h1>SCAD Office Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Manage the SCAD system and monitor activities.</p>
      </div>
      <div className="card">
        <h3>Pending Company Applications</h3>
        <p>Review and approve company registrations.</p>
        {/* Placeholder for company applications list */}
      </div>
      <div className="card">
        <h3>Internship Reports</h3>
        <p>Review student internship reports.</p>
        {/* Placeholder for reports list */}
      </div>
      <div className="card">
        <h3>System Statistics</h3>
        <p>View system statistics and analytics.</p>
        {/* Placeholder for statistics */}
      </div>
      <div className="card">
  <h3>Generate Internship Report</h3>
  <p>Click the button below to generate a summary report based on current stats.</p>
  <button
    onClick={() => alert('Report Generated!\n\n- Total Reports: 74\n- Avg Review Time: 1.3 days\n- Top Companies: Google, Amazon\n- Most Popular Courses: CS101, IT204')}
    className="btn"
  >
    Generate Report
  </button>
</div>
<div className="card">
  <h3>Report Overview (Current Cycle)</h3>
  <ul>
    <li>✔ Accepted Reports: 42</li>
    <li>❌ Rejected Reports: 7</li>
    <li>⚠️ Flagged Reports: 3</li>
    <li>⏱ Avg Review Time: 1.3 days</li>
  </ul>
</div>

<div className="card">
  <h3>Top Trends</h3>
  <ul>
    <li>🎓 Most Used Courses: CS101, MKT210, ENG303</li>
    <li>🏢 Top Rated Companies: Google, IBM, Nestlé</li>
    <li>📈 Most Frequent Companies: Amazon, Vodafone, Microsoft</li>
  </ul>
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
<div className="appointment-requests">
  <h3>Appointment Requests from Pro Students</h3>
  {incomingRequests.length === 0 && <p>No appointment requests.</p>}
  {incomingRequests.map(req => (
    <div key={req.id} style={{ border: '1px solid gray', padding: '10px', marginBottom: '10px' }}>
      <p><strong>From:</strong> {req.from} {isOtherUserOnline ? "🟢 Online" : "⚪ Offline"}</p>
      <p><strong>Status:</strong> {req.status}</p>
      {req.status === 'pending' && (
        <>
     
          <button onClick={() => respondToRequest(req.id, 'accepted')}>Accept</button>
          <button onClick={() => respondToRequest(req.id, 'rejected')} style={{ marginLeft: '10px' }}>Reject</button>
        </>
      )}
         {req.status === 'accepted' && (
  <button onClick={() => setIncomingCall(req)}>Start Call</button>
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
      from: 'Ahmed (Pro Student)',
      time: new Date().toLocaleTimeString(),
      status: 'ringing' 
    })
  }
>
  Simulate Incoming Call
</button>


     </div>
  );
};

export default ScadOfficeDashboard;