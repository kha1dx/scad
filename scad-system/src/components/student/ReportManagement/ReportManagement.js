import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { PageHeader, PageTitle } from '../../../styles/components';
import CompanyEvaluation from '../CompanyEvaluation/CompanyEvaluation';
import InternshipReport from '../InternshipReport/InternshipReport';
import MajorCoursesSelection from '../MajorCoursesSelection/MajorCoursesSelection';

// Mock data for completed internships
const mockCompletedInternships = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "Tech Solutions Inc.",
    companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2024-05-15",
    endDate: "2024-08-15",
    location: "Cairo, Egypt",
    duration: "3 months",
    description: "Worked on developing responsive user interfaces using React and implemented API integrations.",
    report: null,
    evaluation: null,
    helpfulCourses: []
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "Data Insights Co.",
    companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2023-06-01",
    endDate: "2023-09-01",
    location: "Alexandria, Egypt",
    duration: "3 months",
    description: "Worked with the data science team to analyze customer data and create visualizations.",
    report: {
      id: "R123",
      title: "My Experience as a Data Analyst Intern",
      introduction: "This report summarizes my internship experience at Data Insights Co.",
      body: "During my internship, I worked on several data analysis projects...",
      conclusion: "This internship has greatly enhanced my data analysis skills.",
      isFinalized: true,
      submissionDate: "2023-09-10",
      status: "accepted"
    },
    evaluation: {
      overallRating: 4.2,
      workEnvironment: 4.5,
      learningOpportunities: 4.5,
      mentorship: 3.5,
      workLifeBalance: 4.0,
      recommend: true,
      strengths: "Great learning environment, supportive team, interesting projects",
      improvements: "More structured mentorship program, better documentation",
      otherComments: "Overall a great experience for aspiring data analysts"
    },
    helpfulCourses: [
      { id: "CS301", name: "Database Systems", description: "Database design, SQL, and database management systems" },
      { id: "DS402", name: "Predictive Analytics", description: "Forecasting future outcomes using statistical models" }
    ]
  }
];

const ReportManagement = () => {
  const { addNotification } = useNotifications();
  const [completedInternships, setCompletedInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEvaluationForm, setShowEvaluationForm] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [showCoursesForm, setShowCoursesForm] = useState(false);
  const [activeTab, setActiveTab] = useState('reports');

  // Dummy current user for demonstration
  const currentUser = {
    id: "S12345",
    name: "Ahmed Khaled",
    major: "Computer Science and Engineering"
  };

  useEffect(() => {
    // Simulate API call to fetch completed internships
    setTimeout(() => {
      setCompletedInternships(mockCompletedInternships);
      setLoading(false);
    }, 1000);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleSelectInternship = (internship) => {
    setSelectedInternship(internship);
  };

  const handleShowEvaluationForm = () => {
    if (selectedInternship) {
      setShowEvaluationForm(true);
    } else {
      addNotification({
        title: "Error",
        message: "Please select an internship first.",
        type: "error",
      });
    }
  };

  const handleShowReportForm = () => {
    if (selectedInternship) {
      setShowReportForm(true);
    } else {
      addNotification({
        title: "Error",
        message: "Please select an internship first.",
        type: "error",
      });
    }
  };

  const handleShowCoursesForm = () => {
    if (selectedInternship) {
      setShowCoursesForm(true);
    } else {
      addNotification({
        title: "Error",
        message: "Please select an internship first.",
        type: "error",
      });
    }
  };

  const handleSaveEvaluation = (evaluation) => {
    setCompletedInternships(internships => 
      internships.map(internship => 
        internship.id === selectedInternship.id
          ? { ...internship, evaluation }
          : internship
      )
    );
    
    setSelectedInternship(prev => ({ ...prev, evaluation }));
    setShowEvaluationForm(false);
  };

  const handleSaveReport = (report) => {
    const updatedReport = {
      ...report,
      id: report.id || `R${Date.now()}`,
      submissionDate: report.isFinalized ? new Date().toISOString() : null,
      status: report.isFinalized ? "pending" : null
    };
    
    setCompletedInternships(internships => 
      internships.map(internship => 
        internship.id === selectedInternship.id
          ? { ...internship, report: updatedReport }
          : internship
      )
    );
    
    setSelectedInternship(prev => ({ ...prev, report: updatedReport }));
    if (!report.isFinalized) {
      setShowReportForm(false);
    }
  };

  const handleSaveCourses = (courses) => {
    setCompletedInternships(internships => 
      internships.map(internship => 
        internship.id === selectedInternship.id
          ? { ...internship, helpfulCourses: courses }
          : internship
      )
    );
    
    setSelectedInternship(prev => ({ ...prev, helpfulCourses: courses }));
    setShowCoursesForm(false);
  };

  const handleDeleteEvaluation = () => {
    if (window.confirm('Are you sure you want to delete this evaluation?')) {
      setCompletedInternships(internships => 
        internships.map(internship => 
          internship.id === selectedInternship.id
            ? { ...internship, evaluation: null }
            : internship
        )
      );
      
      setSelectedInternship(prev => ({ ...prev, evaluation: null }));
      
      addNotification({
        title: "Evaluation Deleted",
        message: "Your company evaluation has been successfully deleted.",
        type: "success",
      });
    }
  };

  const handleDeleteReport = () => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setCompletedInternships(internships => 
        internships.map(internship => 
          internship.id === selectedInternship.id
            ? { ...internship, report: null }
            : internship
        )
      );
      
      setSelectedInternship(prev => ({ ...prev, report: null }));
      
      addNotification({
        title: "Report Deleted",
        message: "Your internship report has been successfully deleted.",
        type: "success",
      });
    }
  };

  const handleClearCourses = () => {
    if (window.confirm('Are you sure you want to clear your course selections?')) {
      setCompletedInternships(internships => 
        internships.map(internship => 
          internship.id === selectedInternship.id
            ? { ...internship, helpfulCourses: [] }
            : internship
        )
      );
      
      setSelectedInternship(prev => ({ ...prev, helpfulCourses: [] }));
      
      addNotification({
        title: "Courses Cleared",
        message: "Your helpful courses selection has been cleared.",
        type: "success",
      });
    }
  };

  if (loading) {
    return (
      <div className="container">
        <PageHeader>
          <PageTitle>Internship Reports & Evaluations</PageTitle>
        </PageHeader>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Loading your internships...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <PageHeader>
        <PageTitle>Internship Reports & Evaluations</PageTitle>
      </PageHeader>

      {/* Tabs */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div 
          style={{ 
            display: 'flex', 
            borderBottom: '1px solid var(--border-color)'
          }}
        >
          <button 
            onClick={() => handleTabChange('reports')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'reports' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'reports' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            Internship Reports
          </button>
          <button 
            onClick={() => handleTabChange('evaluations')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'evaluations' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'evaluations' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            Company Evaluations
          </button>
          <button 
            onClick={() => handleTabChange('courses')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'courses' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'courses' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            Helpful Courses
          </button>
        </div>
      </div>

      {/* Completed Internships List */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3>Your Completed Internships</h3>
        {completedInternships.length === 0 ? (
          <p>You don't have any completed internships yet.</p>
        ) : (
          <div>
            {completedInternships.map(internship => (
              <div 
                key={internship.id}
                className="card"
                style={{ 
                  margin: '1rem 0',
                  padding: '1rem',
                  cursor: 'pointer',
                  border: selectedInternship?.id === internship.id ? '2px solid var(--primary-color)' : '1px solid var(--border-color)'
                }}
                onClick={() => handleSelectInternship(internship)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img 
                    src={internship.companyLogo} 
                    alt={`${internship.company} logo`}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{internship.title}</h4>
                    <p style={{ margin: '0 0 0.25rem 0' }}>{internship.company}</p>
                    <p style={{ margin: '0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {new Date(internship.startDate).toLocaleDateString()} - {new Date(internship.endDate).toLocaleDateString()} • {internship.duration}
                    </p>
                  </div>
                  <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {internship.report && (
                      <span style={{ 
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        backgroundColor: internship.report.isFinalized ? 'var(--success-light-color)' : 'var(--warning-light-color)',
                        color: internship.report.isFinalized ? 'var(--success-color)' : 'var(--warning-color)'
                      }}>
                        {internship.report.isFinalized ? 'Report Submitted' : 'Report Draft'}
                      </span>
                    )}
                    {internship.evaluation && (
                      <span style={{ 
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        backgroundColor: 'var(--info-light-color)',
                        color: 'var(--info-color)'
                      }}>
                        Evaluation Submitted
                      </span>
                    )}
                    {internship.helpfulCourses && internship.helpfulCourses.length > 0 && (
                      <span style={{ 
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        backgroundColor: 'var(--primary-light-color)',
                        color: 'var(--primary-color)'
                      }}>
                        {internship.helpfulCourses.length} Course{internship.helpfulCourses.length !== 1 ? 's' : ''} Selected
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tab Content */}
      {selectedInternship && (
        <div className="tab-content">
          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div className="reports-tab">
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3>Internship Report: {selectedInternship.company}</h3>
                  {!selectedInternship.report?.isFinalized && (
                    <button 
                      className="btn-primary"
                      onClick={handleShowReportForm}
                    >
                      {selectedInternship.report ? 'Edit Report' : 'Create Report'}
                    </button>
                  )}
                </div>
                
                {!selectedInternship.report ? (
                  <p>You haven't created a report for this internship yet.</p>
                ) : (
                  <div>
                    <h4>{selectedInternship.report.title}</h4>
                    
                    {selectedInternship.report.isFinalized && (
                      <div style={{ 
                        display: 'flex', 
                        gap: '0.5rem', 
                        marginBottom: '1rem',
                        alignItems: 'center'
                      }}>
                        <span style={{ 
                          display: 'inline-block',
                          fontSize: '0.875rem',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: 'var(--success-light-color)',
                          color: 'var(--success-color)'
                        }}>
                          Report Submitted
                        </span>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                          Submitted on {new Date(selectedInternship.report.submissionDate).toLocaleDateString()}
                        </span>
                        <span style={{ 
                          display: 'inline-block',
                          fontSize: '0.875rem',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: (() => {
                            switch(selectedInternship.report.status) {
                              case 'accepted': return 'var(--success-light-color)';
                              case 'rejected': return 'var(--danger-light-color)';
                              case 'flagged': return 'var(--warning-light-color)';
                              default: return 'var(--info-light-color)';
                            }
                          })(),
                          color: (() => {
                            switch(selectedInternship.report.status) {
                              case 'accepted': return 'var(--success-color)';
                              case 'rejected': return 'var(--danger-color)';
                              case 'flagged': return 'var(--warning-color)';
                              default: return 'var(--info-color)';
                            }
                          })()
                        }}>
                          {selectedInternship.report.status 
                            ? selectedInternship.report.status.charAt(0).toUpperCase() + selectedInternship.report.status.slice(1)
                            : 'Pending Review'
                          }
                        </span>
                      </div>
                    )}
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <h5>Introduction</h5>
                      <p>{selectedInternship.report.introduction}</p>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <h5>Body</h5>
                      <p style={{ whiteSpace: 'pre-line' }}>{selectedInternship.report.body}</p>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <h5>Conclusion</h5>
                      <p>{selectedInternship.report.conclusion}</p>
                    </div>
                    
                    {!selectedInternship.report.isFinalized && (
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button 
                          className="btn-danger"
                          onClick={handleDeleteReport}
                        >
                          Delete Report
                        </button>
                        <button 
                          className="btn-primary"
                          onClick={handleShowReportForm}
                        >
                          Edit Report
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Evaluations Tab */}
          {activeTab === 'evaluations' && (
            <div className="evaluations-tab">
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3>Company Evaluation: {selectedInternship.company}</h3>
                  {!selectedInternship.evaluation && (
                    <button 
                      className="btn-primary"
                      onClick={handleShowEvaluationForm}
                    >
                      Create Evaluation
                    </button>
                  )}
                </div>
                
                {!selectedInternship.evaluation ? (
                  <p>You haven't evaluated this company yet.</p>
                ) : (
                  <div>
                    <div style={{ 
                      display: 'flex', 
                      flexWrap: 'wrap', 
                      gap: '1rem', 
                      marginBottom: '1.5rem' 
                    }}>
                      <div style={{ 
                        flex: '1 1 200px',
                        padding: '1rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>Overall Rating</h4>
                        <div style={{ 
                          fontSize: '2rem', 
                          fontWeight: 'bold',
                          color: (() => {
                            const rating = selectedInternship.evaluation.overallRating;
                            if (rating >= 4.5) return 'var(--success-color)';
                            if (rating >= 3.5) return 'var(--primary-color)';
                            if (rating >= 2.5) return 'var(--warning-color)';
                            return 'var(--danger-color)';
                          })()
                        }}>
                          {selectedInternship.evaluation.overallRating}/5
                        </div>
                      </div>
                      
                      <div style={{ 
                        flex: '1 1 200px',
                        padding: '1rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>Work Environment</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                          {selectedInternship.evaluation.workEnvironment}/5
                        </div>
                      </div>
                      
                      <div style={{ 
                        flex: '1 1 200px',
                        padding: '1rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>Learning Opportunities</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                          {selectedInternship.evaluation.learningOpportunities}/5
                        </div>
                      </div>
                      
                      <div style={{ 
                        flex: '1 1 200px',
                        padding: '1rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>Mentorship</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                          {selectedInternship.evaluation.mentorship}/5
                        </div>
                      </div>
                      
                      <div style={{ 
                        flex: '1 1 200px',
                        padding: '1rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px',
                        textAlign: 'center'
                      }}>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>Work-Life Balance</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                          {selectedInternship.evaluation.workLifeBalance}/5
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: '1rem',
                      backgroundColor: selectedInternship.evaluation.recommend ? 'var(--success-light-color)' : 'var(--warning-light-color)',
                      borderRadius: '8px',
                      marginBottom: '1.5rem',
                      textAlign: 'center'
                    }}>
                      <h4 style={{ 
                        margin: '0 0 0.5rem 0',
                        color: selectedInternship.evaluation.recommend ? 'var(--success-color)' : 'var(--warning-color)'
                      }}>
                        {selectedInternship.evaluation.recommend 
                          ? 'You recommend this company to other students' 
                          : 'You do not recommend this company to other students'
                        }
                      </h4>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <h4>Company Strengths</h4>
                      <p>{selectedInternship.evaluation.strengths}</p>
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <h4>Areas for Improvement</h4>
                      <p>{selectedInternship.evaluation.improvements}</p>
                    </div>
                    
                    {selectedInternship.evaluation.otherComments && (
                      <div style={{ marginBottom: '1rem' }}>
                        <h4>Additional Comments</h4>
                        <p>{selectedInternship.evaluation.otherComments}</p>
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                      <button 
                        className="btn-danger"
                        onClick={handleDeleteEvaluation}
                      >
                        Delete Evaluation
                      </button>
                      <button 
                        className="btn-primary"
                        onClick={handleShowEvaluationForm}
                      >
                        Edit Evaluation
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div className="courses-tab">
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3>Helpful Courses: {selectedInternship.company}</h3>
                  <button 
                    className="btn-primary"
                    onClick={handleShowCoursesForm}
                  >
                    {selectedInternship.helpfulCourses && selectedInternship.helpfulCourses.length > 0 
                      ? 'Edit Courses' 
                      : 'Select Courses'
                    }
                  </button>
                </div>
                
                {!selectedInternship.helpfulCourses || selectedInternship.helpfulCourses.length === 0 ? (
                  <p>You haven't selected any courses that helped during this internship.</p>
                ) : (
                  <div>
                    <p>You've selected {selectedInternship.helpfulCourses.length} course(s) that were helpful during your internship:</p>
                    
                    <div style={{ 
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                      gap: '1rem',
                      marginTop: '1rem'
                    }}>
                      {selectedInternship.helpfulCourses.map(course => (
                        <div 
                          key={course.id}
                          style={{ 
                            padding: '1rem',
                            backgroundColor: 'var(--light-color)',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)'
                          }}
                        >
                          <h4 style={{ margin: '0 0 0.5rem 0' }}>{course.id}: {course.name}</h4>
                          <p style={{ margin: '0', fontSize: '0.875rem' }}>{course.description}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                      <button 
                        className="btn-danger"
                        onClick={handleClearCourses}
                      >
                        Clear Selections
                      </button>
                      <button 
                        className="btn-primary"
                        onClick={handleShowCoursesForm}
                      >
                        Edit Selections
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Form Modals */}
      {showEvaluationForm && selectedInternship && (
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
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: '2rem',
            position: 'relative'
          }}>
            <CompanyEvaluation 
              company={{ name: selectedInternship.company }}
              onClose={() => setShowEvaluationForm(false)}
              onSave={handleSaveEvaluation}
              existingEvaluation={selectedInternship.evaluation}
            />
          </div>
        </div>
      )}

      {showReportForm && selectedInternship && (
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
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: '2rem',
            position: 'relative'
          }}>
            <InternshipReport 
              internship={selectedInternship}
              onClose={() => setShowReportForm(false)}
              onSave={handleSaveReport}
              existingReport={selectedInternship.report}
            />
          </div>
        </div>
      )}

      {showCoursesForm && selectedInternship && (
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
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: '2rem',
            position: 'relative'
          }}>
            <MajorCoursesSelection 
              internship={selectedInternship}
              studentMajor={currentUser.major}
              onClose={() => setShowCoursesForm(false)}
              onSave={handleSaveCourses}
              selectedCourses={selectedInternship.helpfulCourses || []}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportManagement;