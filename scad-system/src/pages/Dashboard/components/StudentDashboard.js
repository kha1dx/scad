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
      <div className="card">
  <h3>What Internships Count?</h3>
  <p>This video explains what types of internships are approved for your major.</p>
  <video width="100%" controls>
    <source src="/videos/internship-guidelines.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>

    </div>
  );
};

export default StudentDashboard;