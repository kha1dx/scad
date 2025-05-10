import React from 'react';
import { PageHeader, PageTitle } from '../../../styles/components';

const CompanyDashboard = () => {
  // Mock data for recent applications
  const recentApplications = [
    {
      id: 1,
      studentName: "John Smith",
      jobTitle: "Frontend Developer Intern",
      university: "Stanford University",
      appliedDate: "2025-05-06",
      status: "pending"
    },
    {
      id: 2,
      studentName: "Emily Johnson",
      jobTitle: "UI/UX Design Intern",
      university: "MIT",
      appliedDate: "2025-05-05",
      status: "reviewing"
    },
    {
      id: 3,
      studentName: "Michael Brown",
      jobTitle: "Backend Developer Intern",
      university: "Harvard University",
      appliedDate: "2025-05-04",
      status: "interview"
    }
  ];

  // Mock data for current interns
  const currentInterns = [
    {
      id: 101,
      studentName: "Sarah Wilson",
      jobTitle: "Frontend Developer Intern",
      university: "UC Berkeley",
      startDate: "2025-03-15",
      endDate: "2025-06-15",
      supervisor: "Alex Thompson",
      status: "current intern"
    },
    {
      id: 102,
      studentName: "David Lee",
      jobTitle: "Data Science Intern",
      university: "Columbia University",
      startDate: "2025-02-01",
      endDate: "2025-07-31",
      supervisor: "Jennifer Garcia",
      status: "current intern"
    },
    {
      id: 103,
      studentName: "Jessica Martinez",
      jobTitle: "Marketing Intern",
      university: "UCLA",
      startDate: "2025-01-10",
      endDate: "2025-05-10",
      supervisor: "Robert Chen",
      status: "internship complete"
    }
  ];

  return (
    <div className="container">
      <PageHeader>
        <PageTitle>Company Dashboard</PageTitle>
      </PageHeader>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Manage your internship postings and applications.</p>
      </div>
      
      {/* Recent Applications */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Recent Applications</h3>
          <a href="/applications" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            View All Applications →
          </a>
        </div>
        
        {recentApplications.length === 0 ? (
          <p>No recent applications.</p>
        ) : (
          <div>
            {recentApplications.map(application => (
              <div key={application.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{application.studentName}</h4>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>Position:</strong> {application.jobTitle}
                  </p>
                  <p style={{ margin: '0', fontSize: '0.9rem' }}>
                    <strong>University:</strong> {application.university} | <strong>Applied:</strong> {application.appliedDate}
                  </p>
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    backgroundColor: 
                      application.status === 'pending' ? 'var(--warning-color)' :
                      application.status === 'reviewing' ? 'var(--info-color)' :
                      application.status === 'interview' ? 'var(--success-light-color)' :
                      application.status === 'accepted' ? 'var(--success-color)' :
                      'var(--danger-color)',
                    color: 'white'
                  }}>
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Current Interns */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Current Interns</h3>
          <a href="/applications?status=current_intern" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            View All Interns →
          </a>
        </div>
        
        {currentInterns.length === 0 ? (
          <p>No current interns.</p>
        ) : (
          <div>
            {currentInterns.map(intern => (
              <div key={intern.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{intern.studentName}</h4>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>Position:</strong> {intern.jobTitle}
                  </p>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>University:</strong> {intern.university}
                  </p>
                  <p style={{ margin: '0', fontSize: '0.9rem' }}>
                    <strong>Period:</strong> {intern.startDate} to {intern.endDate}
                  </p>
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    backgroundColor: intern.status === 'current intern' ? '#2e7d32' : '#9e9e9e',
                    color: 'white'
                  }}>
                    {intern.status === 'current intern' ? 'Active' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;