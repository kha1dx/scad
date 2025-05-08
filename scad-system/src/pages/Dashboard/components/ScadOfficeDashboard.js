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

    </div>
  );
};

export default ScadOfficeDashboard;