import React, { useState,useEffect } from 'react';
const initialAppointments = []; 



const ProStudentDashboard = () => {
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(true); // hardcoded for now
  const [notification, setNotification] = useState('');
  const [appointments, setAppointments] = useState(initialAppointments);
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
      <p><strong>From:</strong> {app.from}</p>
      <p><strong>Status:</strong> {app.status}</p>
      {app.status === 'pending' && (
        <>
          <button onClick={() => respondToRequest(app.id, 'accepted')}>Accept</button>
          <button onClick={() => respondToRequest(app.id, 'rejected')} style={{ marginLeft: '10px' }}>Reject</button>
        </>
      )}
    </div>
  ))}
</div>

{notification && (
  <div className="notification-banner">
    <p>{notification}</p>
  </div>
)}
{incomingRequests.map((req) => (
  <div key={req.id}>
    <p>Appointment with: {req.from}</p>
    <p>Status: {req.status}</p>
    <p>{isOtherUserOnline ? "🟢 Online" : "⚪ Offline"}</p>
  </div>
))}



    </div>
  );
};

export default ProStudentDashboard;