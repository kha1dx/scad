import React, { useState, useEffect } from 'react';
import { useCompanyNotifications } from '../../../utils/notificationUtils';
import { PageHeader, PageTitle } from '../../../styles/components';
import { applicationStatus } from '../../../data/mock/studentInternships';

const ApplicationsManagement = () => {
  // Transform the applicationStatus data to match the expected structure
  const transformedApplications = applicationStatus.map(app => ({
    id: app.id,
    jobTitle: app.position,
    studentName: `Student ${app.id.split('-')[2]}`, // Generate a name based on ID
    studentEmail: `student${app.id.split('-')[2]}@example.com`,
    studentPhone: `555-${app.id.split('-')[2]}-${app.id.split('-')[2]}`,
    studentMajor: 'Computer Science', // Default value
    studentGPA: 3.5, // Default value
    appliedDate: app.appliedDate,
    status: app.status.toLowerCase(),
    resumeUrl: '#',
    coverLetterUrl: '#',
    interviewDate: app.interviewDate || null,
    companyLogo: app.companyLogo
  }));

  const [applications, setApplications] = useState(transformedApplications);
  const [filteredApplications, setFilteredApplications] = useState(transformedApplications);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const { notifyNewApplication, notifyApplicationStatusChange } = useCompanyNotifications();

  // Define unique job titles for filter
  const jobTitles = [...new Set(applications.map(app => app.jobTitle))];

  // Update filtered applications when filters change
  useEffect(() => {
    let filtered = applications;
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(app => 
        app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.studentEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.studentMajor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply status filter
    if (statusFilter) {
      filtered = filtered.filter(app => app.status === statusFilter);
    }
    
    // Apply job filter
    if (jobFilter) {
      filtered = filtered.filter(app => app.jobTitle === jobFilter);
    }
    
    setFilteredApplications(filtered);
  }, [applications, searchTerm, statusFilter, jobFilter]);

  // Simulate receiving a new application (this would normally come from API)
  const simulateNewApplication = () => {
    const newApplication = {
      id: `APP-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      jobTitle: "Frontend Developer Intern",
      studentName: "Alex Brown",
      studentEmail: "alex.brown@example.com",
      studentPhone: "555-111-2222",
      studentMajor: "Information Technology",
      studentGPA: 3.6,
      appliedDate: new Date().toISOString().split('T')[0],
      status: "pending",
      resumeUrl: "#",
      coverLetterUrl: "#",
      companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    };
    
    setApplications(prev => [newApplication, ...prev]);
    
    // Notify the company of the new application (both email and in-app notification)
    notifyNewApplication(newApplication);
  };

  // Handle status changes
  const handleStatusChange = (appId, newStatus) => {
    setApplications(prev => 
      prev.map(app => {
        if (app.id === appId) {
          // If status is changed to "current intern", add start date
          if (newStatus === "current intern" && app.status !== "current intern") {
            return { 
              ...app, 
              status: newStatus,
              startDate: new Date().toISOString().split('T')[0],
              endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0] // Default 3 months
            };
          }
          // If status is changed to "internship complete", ensure there's an end date
          else if (newStatus === "internship complete") {
            return { 
              ...app, 
              status: newStatus,
              endDate: app.endDate || new Date().toISOString().split('T')[0]
            };
          }
          return { ...app, status: newStatus };
        }
        return app;
      })
    );
    
    const application = applications.find(app => app.id === appId);
    
    // Notify about application status change if accepted or rejected
    if (newStatus === 'accepted' || newStatus === 'rejected') {
      notifyApplicationStatusChange(application, newStatus);
    }
  };

  // View application details
  const viewApplicationDetails = (application) => {
    setSelectedApplication(application);
  };

  // Get status display text and color based on status
  const getStatusDisplay = (status) => {
    switch(status) {
      case 'pending':
        return { text: 'Pending', color: 'var(--warning-color)' };
      case 'reviewing':
        return { text: 'Reviewing', color: 'var(--info-color)' };
      case 'interview':
        return { text: 'Interview', color: 'var(--success-light-color)' };
      case 'accepted':
        return { text: 'Accepted', color: 'var(--success-color)' };
      case 'rejected':
        return { text: 'Rejected', color: 'var(--danger-color)' };
      case 'current intern':
        return { text: 'Current Intern', color: '#2e7d32' };
      case 'internship complete':
        return { text: 'Internship Complete', color: '#9e9e9e' };
      default:
        return { text: status.charAt(0).toUpperCase() + status.slice(1), color: 'var(--primary-color)' };
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <PageHeader>
          <PageTitle>Applications Management</PageTitle>
        </PageHeader>
        <button onClick={simulateNewApplication} style={{ padding: '0.5rem 1rem' }}>
          Simulate New Application
        </button>
      </div>
      
      {/* Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div>
            <label htmlFor="search">Search</label>
            <input 
              type="text" 
              id="search" 
              placeholder="Search by name, email, or major" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div>
            <label htmlFor="status">Filter by Status</label>
            <select 
              id="status" 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewing">Reviewing</option>
              <option value="interview">Interview</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="current intern">Current Intern</option>
              <option value="internship complete">Internship Complete</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="job">Filter by Job</label>
            <select 
              id="job" 
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
            >
              <option value="">All Jobs</option>
              {jobTitles.map((title, index) => (
                <option key={index} value={title}>{title}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button onClick={() => {
            setSearchTerm('');
            setStatusFilter('');
            setJobFilter('');
          }}>
            Clear Filters
          </button>
        </div>
      </div>
      
      {/* Applications List */}
      <div style={{ marginBottom: '2rem' }}>
        {filteredApplications.length === 0 ? (
          <div className="card text-center">
            <p>No applications match your search criteria.</p>
          </div>
        ) : (
          filteredApplications.map(application => (
            <div key={application.id} className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ marginBottom: '0.5rem' }}>{application.studentName}</h3>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <span><strong>Applied for:</strong> {application.jobTitle}</span>
                    <span><strong>Date:</strong> {application.appliedDate}</span>
                    <span><strong>Major:</strong> {application.studentMajor}</span>
                    <span><strong>GPA:</strong> {application.studentGPA}</span>
                  </div>
                  {application.interviewDate && (
                    <div style={{ marginBottom: '0.5rem' }}>
                      <span><strong>Interview Date:</strong> {application.interviewDate}</span>
                    </div>
                  )}
                  {(application.status === 'current intern' || application.status === 'internship complete') && (
                    <div style={{ marginBottom: '0.5rem' }}>
                      <span><strong>Start Date:</strong> {application.startDate}</span>
                      {application.endDate && <span style={{ marginLeft: '1rem' }}><strong>End Date:</strong> {application.endDate}</span>}
                    </div>
                  )}
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span><strong>Email:</strong> {application.studentEmail}</span><br />
                    <span><strong>Phone:</strong> {application.studentPhone}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <a href={application.resumeUrl} className="btn-small">View Resume</a>
                    <a href={application.coverLetterUrl} className="btn-small">View Cover Letter</a>
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      backgroundColor: getStatusDisplay(application.status).color,
                      color: 'white'
                    }}>
                      {getStatusDisplay(application.status).text}
                    </span>
                    <select
                      value={application.status}
                      onChange={(e) => handleStatusChange(application.id, e.target.value)}
                      style={{ marginBottom: '0.5rem' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="interview">Interview</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                      <option value="current intern">Current Intern</option>
                      <option value="internship complete">Internship Complete</option>
                    </select>
                    <button 
                      onClick={() => viewApplicationDetails(application)}
                      style={{ 
                        backgroundColor: 'var(--primary-color)', 
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.875rem'
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      {/* Application Details Modal */}
      {selectedApplication && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '2rem',
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2>Application Details</h2>
              <button 
                onClick={() => setSelectedApplication(null)}
                style={{ 
                  backgroundColor: 'transparent', 
                  color: 'var(--text-primary)',
                  fontSize: '1.5rem',
                  padding: '0.25rem 0.5rem'
                }}
              >
                &times;
              </button>
            </div>
            
            <div className="card" style={{ marginBottom: '1rem' }}>
              <h3>Student Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <p><strong>Name:</strong> {selectedApplication.studentName}</p>
                  <p><strong>Email:</strong> {selectedApplication.studentEmail}</p>
                  <p><strong>Phone:</strong> {selectedApplication.studentPhone}</p>
                </div>
                <div>
                  <p><strong>Major:</strong> {selectedApplication.studentMajor}</p>
                  <p><strong>GPA:</strong> {selectedApplication.studentGPA}</p>
                  <p><strong>Applied on:</strong> {selectedApplication.appliedDate}</p>
                </div>
              </div>
              
              {selectedApplication.interviewDate && (
                <div style={{ marginTop: '1rem' }}>
                  <p><strong>Interview Date:</strong> {selectedApplication.interviewDate}</p>
                </div>
              )}
              
              {(selectedApplication.status === 'current intern' || selectedApplication.status === 'internship complete') && (
                <div style={{ marginTop: '1rem' }}>
                  <p><strong>Start Date:</strong> {selectedApplication.startDate || 'Not set'}</p>
                  <p><strong>End Date:</strong> {selectedApplication.endDate || 'Not set'}</p>
                </div>
              )}
            </div>
            
            <div className="card" style={{ marginBottom: '1rem' }}>
              <h3>Application Status</h3>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="applicationStatus">Current Status:</label>
                <select
                  id="applicationStatus"
                  value={selectedApplication.status}
                  onChange={(e) => handleStatusChange(selectedApplication.id, e.target.value)}
                  style={{ marginBottom: '0.5rem' }}
                >
                  <option value="pending">Pending</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="interview">Interview</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                  <option value="current intern">Current Intern</option>
                  <option value="internship complete">Internship Complete</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={selectedApplication.resumeUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">View Resume</a>
                <a href={selectedApplication.coverLetterUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">View Cover Letter</a>
              </div>
            </div>
            
            {selectedApplication.status !== 'internship complete' && (
              <div className="card">
                <h3>Appointment Scheduling</h3>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="interviewDate">Interview Date:</label>
                  <input type="date" id="interviewDate" />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="interviewTime">Interview Time:</label>
                  <input type="time" id="interviewTime" />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="interviewNotes">Notes:</label>
                  <textarea id="interviewNotes" rows="3" placeholder="Add notes about this interview"></textarea>
                </div>
                <button className="btn-primary">Schedule Interview</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationsManagement;