import React from 'react';

const ProStudentDashboard = () => {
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
    </div>
  );
};

export default ProStudentDashboard;