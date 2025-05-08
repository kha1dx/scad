import React from 'react';

const StudentDashboard = () => {
  return (
    <div className="container">
      <h1>Student Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Find internships that match your interests and skills.</p>
      </div>
      <div className="card">
        <h3>Suggested Internships</h3>
        <p>Based on your interests and major.</p>
        {/* Placeholder for internship list */}
      </div>
    </div>
  );
};

export default StudentDashboard;