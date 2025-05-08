import React from 'react';

const FacultyDashboard = () => {
  return (
    <div className="container">
      <h1>Faculty Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Review student reports and monitor internship activities.</p>
      </div>
      <div className="card">
        <h3>Student Reports</h3>
        <p>Review and evaluate student internship reports.</p>
        {/* Placeholder for reports list */}
      </div>
      <div className="card">
        <h3>Department Statistics</h3>
        <p>View statistics related to your department.</p>
        {/* Placeholder for statistics */}
      </div>
    </div>
  );
};

export default FacultyDashboard;