import React from 'react';

const ScadOfficeDashboard = () => {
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
    </div>
  );
};

export default ScadOfficeDashboard;