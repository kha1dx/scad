import React, { useState } from 'react';
import { PageHeader, PageTitle } from '../../../styles/components';

// Mock data for company job posts
const mockJobPosts = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    duration: "3 months",
    paid: true,
    salary: "$1200/month",
    location: "New York, NY",
    skills: ["JavaScript", "React", "HTML", "CSS"],
    description: "Join our development team to create responsive web applications using modern JavaScript frameworks.",
    applications: 12,
    status: "active",
    createdAt: "2025-04-01"
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    duration: "4 months",
    paid: true,
    salary: "$1300/month",
    location: "San Francisco, CA",
    skills: ["Node.js", "Express", "MongoDB", "API Development"],
    description: "Work with our backend team to develop and maintain APIs and server-side applications.",
    applications: 8,
    status: "active",
    createdAt: "2025-04-05"
  },
  {
    id: 3,
    title: "UI/UX Design Intern",
    duration: "6 months",
    paid: true,
    salary: "$1100/month",
    location: "Remote",
    skills: ["Figma", "Adobe XD", "UI Design", "User Research"],
    description: "Help design intuitive user interfaces and experiences for our products.",
    applications: 15,
    status: "active",
    createdAt: "2025-04-10"
  }
];

// Function to generate dummy applications data based on a count
const generateDummyApplications = (jobId, jobTitle, count) => {
  const universities = ["Stanford University", "MIT", "Harvard University", "UC Berkeley", "Princeton", "Cornell", "Georgia Tech", "UCLA", "University of Michigan", "Columbia University"];
  const majors = ["Computer Science", "Computer Engineering", "Information Technology", "Software Engineering", "Data Science", "Information Systems", "Electrical Engineering", "Mechanical Engineering", "Industrial Engineering", "Design"];
  const skills = ["JavaScript", "React", "HTML", "CSS", "Node.js", "Python", "Java", "C++", "SQL", "UI/UX Design", "Figma", "Adobe XD", "MongoDB", "AWS", "Docker", "Git", "TypeScript", "PHP", "Ruby", "Swift"];
  const statuses = ["pending", "reviewing", "interview", "accepted", "rejected"];
  const firstNames = ["John", "Sarah", "Michael", "Emma", "David", "Jennifer", "James", "Mary", "Robert", "Emily", "Andrew", "Jessica", "Daniel", "Catherine", "Christopher", "Kate"];
  const lastNames = ["Smith", "Johnson", "Brown", "Wilson", "Jones", "Taylor", "Davis", "Miller", "Williams", "Anderson", "Thomas", "Jackson", "White", "Harris", "Martin", "Thompson"];
  
  const applications = [];
  
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    const randSkills = [];
    const numSkills = Math.floor(Math.random() * 5) + 2; // 2-6 skills
    for (let j = 0; j < numSkills; j++) {
      const skill = skills[Math.floor(Math.random() * skills.length)];
      if (!randSkills.includes(skill)) {
        randSkills.push(skill);
      }
    }
    
    // Randomly assign some applications as current interns or completed interns
    let appStatus = statuses[Math.floor(Math.random() * statuses.length)];
    let startDate, endDate;
    
    // Give about 15% of applications "current intern" status and 10% "internship complete" status
    const randomStatus = Math.random();
    if (randomStatus < 0.15) {
      appStatus = "current intern";
      startDate = new Date(new Date().getTime() - Math.floor(Math.random() * 60) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // Random start date up to 60 days ago
      endDate = new Date(new Date().getTime() + Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // Random end date up to 90 days in future
    } else if (randomStatus < 0.25) {
      appStatus = "internship complete";
      startDate = new Date(new Date().getTime() - Math.floor(Math.random() * 180) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // Random start date up to 180 days ago
      endDate = new Date(new Date().getTime() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // Random end date up to 30 days ago
    }
    
    applications.push({
      id: `${jobId}-${i + 1}`,
      jobId: jobId,
      jobTitle: jobTitle,
      studentName: `${firstName} ${lastName}`,
      studentEmail: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      studentPhone: `555-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
      studentMajor: majors[Math.floor(Math.random() * majors.length)],
      studentUniversity: universities[Math.floor(Math.random() * universities.length)],
      studentGPA: (Math.random() * (4.0 - 3.0) + 3.0).toFixed(2),
      studentSkills: randSkills,
      appliedDate: new Date(new Date().getTime() - Math.floor(Math.random() * 20) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: appStatus,
      startDate: startDate,
      endDate: endDate,
      resumeUrl: "#",
      coverLetterUrl: "#"
    });
  }
  
  return applications;
};

const JobPostManagement = () => {
  const [jobPosts, setJobPosts] = useState(mockJobPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('');
  const [showJobPostForm, setShowJobPostForm] = useState(false);
  const [selectedJobPost, setSelectedJobPost] = useState(null);
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [selectedJobApplications, setSelectedJobApplications] = useState([]);
  
  // Form state for creating/editing job posts
  const [formData, setFormData] = useState({
    title: '',
    duration: '',
    paid: true,
    salary: '',
    location: '',
    skills: '',
    description: ''
  });

  // Handle search and filters
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter job posts
  const filteredJobPosts = jobPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDuration = 
      durationFilter === '' || 
      (durationFilter === '3 months or less' && parseInt(post.duration) <= 3) ||
      (durationFilter === '3-6 months' && parseInt(post.duration) > 3 && parseInt(post.duration) <= 6) ||
      (durationFilter === 'Over 6 months' && parseInt(post.duration) > 6);
    
    const matchesPaid = 
      paidFilter === '' || 
      (paidFilter === 'Paid' && post.paid) ||
      (paidFilter === 'Unpaid' && !post.paid);
    
    return matchesSearch && matchesDuration && matchesPaid;
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Open job post form for creating a new post
  const handleCreateJobPost = () => {
    setFormData({
      title: '',
      duration: '',
      paid: true,
      salary: '',
      location: '',
      skills: '',
      description: ''
    });
    setSelectedJobPost(null);
    setShowJobPostForm(true);
  };

  // Open job post form for editing an existing post
  const handleEditJobPost = (post) => {
    setFormData({
      title: post.title,
      duration: post.duration.split(' ')[0], // Extract the number from "3 months"
      paid: post.paid,
      salary: post.salary || '',
      location: post.location,
      skills: post.skills.join(', '),
      description: post.description
    });
    setSelectedJobPost(post);
    setShowJobPostForm(true);
  };

  // Submit job post form (create or update)
  const handleSubmitJobPost = (e) => {
    e.preventDefault();
    
    const skillsArray = formData.skills.split(',').map(skill => skill.trim());
    
    if (selectedJobPost) {
      // Update existing job post
      setJobPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === selectedJobPost.id
            ? {
                ...post,
                title: formData.title,
                duration: `${formData.duration} months`,
                paid: formData.paid,
                salary: formData.paid ? formData.salary : null,
                location: formData.location,
                skills: skillsArray,
                description: formData.description
              }
            : post
        )
      );
    } else {
      // Create new job post
      const newJobPost = {
        id: Date.now(),
        title: formData.title,
        duration: `${formData.duration} months`,
        paid: formData.paid,
        salary: formData.paid ? formData.salary : null,
        location: formData.location,
        skills: skillsArray,
        description: formData.description,
        applications: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setJobPosts(prevPosts => [...prevPosts, newJobPost]);
    }
    
    // Close the form
    setShowJobPostForm(false);
  };

  // Delete a job post
  const handleDeleteJobPost = (postId) => {
    if (window.confirm('Are you sure you want to delete this job post?')) {
      setJobPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
    }
  };

  // Handle viewing applications for a job
  const handleViewApplications = (post) => {
    const applications = generateDummyApplications(post.id, post.title, post.applications);
    setSelectedJobPost(post);
    setSelectedJobApplications(applications);
    setShowApplicationsModal(true);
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
          <PageTitle>Manage Job Posts</PageTitle>
        </PageHeader>
        <button onClick={handleCreateJobPost} className="btn-primary">Create New Job Post</button>
      </div>
      
      {/* Search and Filter Section */}
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div>
            <label htmlFor="search">Search by job title</label>
            <input 
              type="text" 
              id="search" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          
          <div>
            <label htmlFor="duration">Filter by Duration</label>
            <select 
              id="duration" 
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
            >
              <option value="">All Durations</option>
              <option value="3 months or less">3 months or less</option>
              <option value="3-6 months">3-6 months</option>
              <option value="Over 6 months">Over 6 months</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="paid">Filter by Compensation</label>
            <select 
              id="paid" 
              value={paidFilter}
              onChange={(e) => setPaidFilter(e.target.value)}
            >
              <option value="">All</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button onClick={() => {
            setSearchTerm('');
            setDurationFilter('');
            setPaidFilter('');
          }}>
            Clear Filters
          </button>
        </div>
      </div>
      
      {/* Job Posts List */}
      <div style={{ marginTop: '2rem' }}>
        {filteredJobPosts.length === 0 ? (
          <div className="card text-center">
            <p>No job posts match your search criteria.</p>
          </div>
        ) : (
          filteredJobPosts.map(post => (
            <div key={post.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ marginBottom: '0.5rem' }}>{post.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <span><strong>Duration:</strong> {post.duration}</span>
                    <span><strong>Compensation:</strong> {post.paid ? 'Paid' : 'Unpaid'}</span>
                    {post.paid && <span><strong>Salary:</strong> {post.salary}</span>}
                    <span><strong>Location:</strong> {post.location}</span>
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>Skills:</strong>{' '}
                    {post.skills.map((skill, index) => (
                      <span 
                        key={index}
                        style={{
                          backgroundColor: 'var(--light-color)',
                          padding: '0.1rem 0.5rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          marginRight: '0.25rem'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <p><strong>Description:</strong> {post.description}</p>
                  </div>
                  <div>
                    <span><strong>Applications:</strong> {post.applications}</span>
                    <span style={{ marginLeft: '1rem' }}><strong>Posted On:</strong> {post.createdAt}</span>
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleEditJobPost(post)}
                      style={{ 
                        backgroundColor: 'var(--info-color)', 
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.875rem'
                      }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteJobPost(post.id)}
                      style={{ 
                        backgroundColor: 'var(--danger-color)', 
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.875rem'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                  <button 
                    onClick={() => handleViewApplications(post)}
                    style={{ 
                      marginTop: '0.5rem',
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: 'var(--primary-color)',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      padding: 0,
                      fontSize: '1rem',
                      textAlign: 'left'
                    }}
                  >
                    View Applications ({post.applications})
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      {/* Job Post Form Modal */}
      {showJobPostForm && (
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
              <h2>{selectedJobPost ? 'Edit Job Post' : 'Create New Job Post'}</h2>
              <button 
                onClick={() => setShowJobPostForm(false)}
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
            
            <form onSubmit={handleSubmitJobPost}>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="title">Job Title</label>
                <input 
                  type="text" 
                  id="title" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="duration">Duration (months)</label>
                <input 
                  type="number" 
                  id="duration" 
                  name="duration" 
                  min="1" 
                  max="12" 
                  value={formData.duration} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="checkbox" 
                    name="paid" 
                    checked={formData.paid} 
                    onChange={handleInputChange} 
                    style={{ width: 'auto' }}
                  />
                  Paid Internship
                </label>
              </div>
              
              {formData.paid && (
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="salary">Salary</label>
                  <input 
                    type="text" 
                    id="salary" 
                    name="salary" 
                    placeholder="e.g. $1200/month" 
                    value={formData.salary} 
                    onChange={handleInputChange} 
                    required={formData.paid} 
                  />
                </div>
              )}
              
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="location">Location</label>
                <input 
                  type="text" 
                  id="location" 
                  name="location" 
                  placeholder="e.g. New York, NY or Remote" 
                  value={formData.location} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="skills">Required Skills (comma separated)</label>
                <input 
                  type="text" 
                  id="skills" 
                  name="skills" 
                  placeholder="e.g. JavaScript, React, HTML, CSS" 
                  value={formData.skills} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="description">Job Description</label>
                <textarea 
                  id="description" 
                  name="description" 
                  rows="5" 
                  value={formData.description} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <button type="submit" className="btn-primary">
                  {selectedJobPost ? 'Update Job Post' : 'Create Job Post'}
                </button>
                <button 
                  type="button" 
                  className="btn-secondary" 
                  onClick={() => setShowJobPostForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Applications Modal */}
      {showApplicationsModal && (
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
            maxWidth: '900px',
            width: '95%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2>Applications for {selectedJobPost.title}</h2>
              <button 
                onClick={() => setShowApplicationsModal(false)}
                style={{ 
                  backgroundColor: 'transparent', 
                  color: 'var(--text-primary)',
                  fontSize: '1.5rem',
                  padding: '0.25rem 0.5rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                &times;
              </button>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <p><strong>Total Applications:</strong> {selectedJobApplications.length}</p>
            </div>
            
            {selectedJobApplications.length === 0 ? (
              <div className="card text-center">
                <p>No applications for this position yet.</p>
              </div>
            ) : (
              <div>
                {selectedJobApplications.map(application => (
                  <div key={application.id} className="card" style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ marginBottom: '0.5rem' }}>{application.studentName}</h3>
                        <div style={{ marginBottom: '0.25rem' }}>
                          <p><strong>University:</strong> {application.studentUniversity}</p>
                          <p><strong>Major:</strong> {application.studentMajor}</p>
                          <p><strong>GPA:</strong> {application.studentGPA}</p>
                          <p><strong>Applied On:</strong> {application.appliedDate}</p>
                          {(application.status === 'current intern' || application.status === 'internship complete') && (
                            <>
                              <p><strong>Start Date:</strong> {application.startDate}</p>
                              <p><strong>End Date:</strong> {application.endDate}</p>
                            </>
                          )}
                        </div>
                        <div style={{ marginBottom: '0.5rem' }}>
                          <strong>Skills:</strong>{' '}
                          {application.studentSkills.map((skill, index) => (
                            <span 
                              key={index}
                              style={{
                                backgroundColor: 'var(--light-color)',
                                padding: '0.1rem 0.5rem',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                marginRight: '0.25rem'
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div style={{ marginBottom: '0.5rem' }}>
                          <p><strong>Email:</strong> {application.studentEmail}</p>
                          <p><strong>Phone:</strong> {application.studentPhone}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <a href={application.resumeUrl} className="btn-small">View Resume</a>
                          <a href={application.coverLetterUrl} className="btn-small">View Cover Letter</a>
                        </div>
                      </div>
                      <div>
                        <span style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          backgroundColor: getStatusDisplay(application.status).color,
                          color: 'white'
                        }}>
                          {getStatusDisplay(application.status).text}
                        </span>
                        <div style={{ marginTop: '0.5rem' }}>
                          <select
                            value={application.status}
                            onChange={(e) => {
                              // In a real app, this would update the status
                              console.log(`Changing status for ${application.studentName} to ${e.target.value}`);
                            }}
                            style={{ 
                              width: '100%',
                              padding: '0.25rem',
                              marginBottom: '0.5rem'
                            }}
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
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobPostManagement;