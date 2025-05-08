import React, { useState,useEffect } from 'react';
const initialAppointments = [];


const ScadOfficeDashboard = () => {
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(true); // hardcoded for now

  const [notification, setNotification] = useState('');
  const [appointments, setAppointments] = useState(initialAppointments);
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
      <p><strong>From:</strong> {req.from}</p>
      <p><strong>Status:</strong> {req.status}</p>
      {req.status === 'pending' && (
        <>
          <button onClick={() => respondToRequest(req.id, 'accepted')}>Accept</button>
          <button onClick={() => respondToRequest(req.id, 'rejected')} style={{ marginLeft: '10px' }}>Reject</button>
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

export default ScadOfficeDashboard;