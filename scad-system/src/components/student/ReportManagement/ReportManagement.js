import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { PageHeader, PageTitle } from '../../../styles/components';
import CompanyEvaluation from '../CompanyEvaluation/CompanyEvaluation';
import InternshipReport from '../InternshipReport/InternshipReport';
import MajorCoursesSelection from '../MajorCoursesSelection/MajorCoursesSelection';
import AppealForm from './components/AppealForm';
import ClarificationComments from './components/ClarificationComments';
import { completedInternshipsData } from '../../../data/mock/internshipReports';
import { mockMajorCourses } from '../../../data/mock/majorCourses';

const ReportManagement = () => {
  const { addNotification } = useNotifications();
  const [completedInternships, setCompletedInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEvaluationForm, setShowEvaluationForm] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [showCoursesForm, setShowCoursesForm] = useState(false);
  const [showAppealForm, setShowAppealForm] = useState(false);
  const [activeTab, setActiveTab] = useState('reports');

  // Dummy current user for demonstration
  const currentUser = {
    id: "S12345",
    name: "Ahmed Khaled",
    major: "Computer Science and Engineering"
  };

  useEffect(() => {
    // Simulate API call to fetch completed internships
    const fetchCompletedInternships = async () => {
      try {
        // In a real application, this would be an API call
        setCompletedInternships(completedInternshipsData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching completed internships:', error);
        setLoading(false);
      }
    };

    fetchCompletedInternships();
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

  const handleShowAppealForm = () => {
    if (selectedInternship && selectedInternship.report && 
        (selectedInternship.report.status === 'flagged' || selectedInternship.report.status === 'rejected')) {
      setShowAppealForm(true);
    } else {
      addNotification({
        title: "Error",
        message: "You can only appeal flagged or rejected reports.",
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

  const handleSubmitAppeal = (appealMessage) => {
    if (!appealMessage.trim()) {
      addNotification({
        title: "Error",
        message: "Please provide an appeal message.",
        type: "error",
      });
      return;
    }

    const updatedReport = {
      ...selectedInternship.report,
      appealMessage,
      appealDate: new Date().toISOString(),
      status: 'under_appeal'
    };

    setCompletedInternships(internships => 
      internships.map(internship => 
        internship.id === selectedInternship.id
          ? { ...internship, report: updatedReport }
          : internship
      )
    );
    
    setSelectedInternship(prev => ({ 
      ...prev, 
      report: updatedReport
    }));
    
    setShowAppealForm(false);
    
    addNotification({
      title: "Appeal Submitted",
      message: "Your appeal has been submitted successfully and is under review.",
      type: "success",
    });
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

  const getStatusLabel = (status) => {
    switch(status) {
      case 'accepted': return 'Accepted';
      case 'flagged': return 'Flagged';
      case 'rejected': return 'Rejected';
      case 'under_appeal': return 'Under Appeal';
      case 'pending': default: return 'Pending Review';
    }
  };
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'accepted': return 'var(--success-color)';
      case 'flagged': return 'var(--warning-color)';
      case 'rejected': return 'var(--danger-color)';
      case 'under_appeal': return 'var(--info-color)';
      case 'pending': default: return 'var(--text-secondary)';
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

      {/* Internship Selection */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '300px 1fr',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        {/* Internship List */}
        <div style={{ 
          backgroundColor: 'var(--card-bg)',
          borderRadius: '8px',
          padding: '1rem',
          height: 'fit-content'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Your Internships</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {completedInternships.map(internship => (
              <div
                key={internship.id}
                onClick={() => handleSelectInternship(internship)}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  backgroundColor: selectedInternship?.id === internship.id ? 'var(--primary-light-color)' : 'var(--light-color)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: '1px solid var(--border-color)',
                  ':hover': {
                    backgroundColor: 'var(--primary-light-color)'
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img 
                    src={internship.companyLogo} 
                    alt={internship.company}
                    style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '4px',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{internship.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {internship.company}
                    </p>
                  </div>
                </div>
                <div style={{ 
                  display: 'flex', 
                  gap: '0.5rem', 
                  marginTop: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  {internship.report && (
                    <span style={{ 
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: (() => {
                        const status = internship.report.status;
                        if (status === 'accepted') return 'var(--success-light-color)';
                        if (status === 'flagged') return 'var(--warning-light-color)';
                        if (status === 'rejected') return 'var(--danger-light-color)';
                        if (status === 'under_appeal') return 'var(--info-light-color)';
                        return 'var(--light-color)';
                      })(),
                      color: (() => {
                        const status = internship.report.status;
                        if (status === 'accepted') return 'var(--success-color)';
                        if (status === 'flagged') return 'var(--warning-color)';
                        if (status === 'rejected') return 'var(--danger-color)';
                        if (status === 'under_appeal') return 'var(--info-color)';
                        return 'var(--text-secondary)';
                      })()
                    }}>
                      {internship.report.isFinalized ? getStatusLabel(internship.report.status) : 'Draft'}
                    </span>
                  )}
                  {internship.evaluation && (
                    <span style={{ 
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
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div>
          {selectedInternship ? (
            <>
              {/* Tabs */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ 
                  display: 'flex', 
                  borderBottom: '1px solid var(--border-color)',
                  gap: '1rem'
                }}>
                  <button 
                    onClick={() => handleTabChange('reports')}
                    style={{ 
                      padding: '0.75rem 1.5rem',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: activeTab === 'reports' ? '3px solid var(--primary-color)' : 'none',
                      fontWeight: activeTab === 'reports' ? 'bold' : 'normal',
                      cursor: 'pointer',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease'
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
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease'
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
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    Helpful Courses
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div style={{ 
                backgroundColor: 'var(--card-bg)',
                borderRadius: '8px',
                padding: '2rem',
                border: '1px solid var(--border-color)'
              }}>
                {/* Reports Tab */}
                {activeTab === 'reports' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3>Internship Report</h3>
                      {selectedInternship.report && (selectedInternship.report.status === 'flagged' || selectedInternship.report.status === 'rejected') && (
                        <button 
                          className="btn-warning"
                          onClick={handleShowAppealForm}
                          disabled={selectedInternship.report.status === 'under_appeal'}
                        >
                          {selectedInternship.report.status === 'under_appeal' ? 'Appeal Submitted' : 'Appeal Report'}
                        </button>
                      )}
                    </div>

                    {!selectedInternship.report ? (
                      <div style={{ 
                        textAlign: 'center', 
                        padding: '3rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px'
                      }}>
                        <p style={{ marginBottom: '1rem' }}>You haven't submitted a report for this internship yet.</p>
                        <button 
                          className="btn-primary"
                          onClick={handleShowReportForm}
                        >
                          Create Report
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div style={{ 
                          display: 'flex',
                          gap: '1rem',
                          marginBottom: '1.5rem',
                          flexWrap: 'wrap'
                        }}>
                          <div style={{ 
                            flex: '1 1 200px',
                            padding: '1rem',
                            backgroundColor: 'var(--light-color)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <h4 style={{ margin: '0 0 0.5rem 0' }}>Status</h4>
                            <div style={{ 
                              fontSize: '1.25rem',
                              fontWeight: 'bold',
                              color: getStatusColor(selectedInternship.report.status)
                            }}>
                              {getStatusLabel(selectedInternship.report.status)}
                            </div>
                          </div>
                          <div style={{ 
                            flex: '1 1 200px',
                            padding: '1rem',
                            backgroundColor: 'var(--light-color)',
                            borderRadius: '8px',
                            textAlign: 'center'
                          }}>
                            <h4 style={{ margin: '0 0 0.5rem 0' }}>Submission Date</h4>
                            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                              {new Date(selectedInternship.report.submissionDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        {/* Show clarification comments if the report is flagged or rejected */}
                        {selectedInternship.report.clarificationComments && 
                         selectedInternship.report.clarificationComments.length > 0 && 
                         (selectedInternship.report.status === 'flagged' || 
                          selectedInternship.report.status === 'rejected' || 
                          selectedInternship.report.status === 'under_appeal') && (
                          <ClarificationComments 
                            comments={selectedInternship.report.clarificationComments} 
                            status={selectedInternship.report.status}
                          />
                        )}

                        {/* Show appeal message if applicable */}
                        {selectedInternship.report.appealMessage && selectedInternship.report.status === 'under_appeal' && (
                          <div style={{ 
                            padding: '1rem',
                            backgroundColor: 'var(--info-light-color)',
                            borderRadius: '8px',
                            marginBottom: '1.5rem',
                            border: '1px solid var(--info-color)'
                          }}>
                            <h4 style={{ marginBottom: '0.5rem', color: 'var(--info-color)' }}>Your Appeal</h4>
                            <p style={{ marginBottom: '0.5rem' }}>{selectedInternship.report.appealMessage}</p>
                            <p style={{ 
                              fontSize: '0.875rem', 
                              color: 'var(--text-secondary)',
                              margin: 0 
                            }}>
                              Submitted on {new Date(selectedInternship.report.appealDate).toLocaleDateString()}
                            </p>
                          </div>
                        )}

                        <div style={{ marginBottom: '1.5rem' }}>
                          <h4>Introduction</h4>
                          <p style={{ whiteSpace: 'pre-line' }}>{selectedInternship.report.introduction}</p>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                          <h4>Body</h4>
                          <p style={{ whiteSpace: 'pre-line' }}>{selectedInternship.report.body}</p>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                          <h4>Conclusion</h4>
                          <p>{selectedInternship.report.conclusion}</p>
                        </div>

                        {/* Action buttons */}
                        <div style={{ 
                          display: 'flex', 
                          gap: '1rem', 
                          justifyContent: 'flex-end',
                          marginTop: '2rem' 
                        }}>
                          {selectedInternship.report.status !== 'accepted' && (
                            <button 
                              className="btn-primary"
                              onClick={handleShowReportForm}
                            >
                              Edit Report
                            </button>
                          )}
                          <button 
                            className="btn-danger"
                            onClick={handleDeleteReport}
                          >
                            Delete Report
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Evaluations Tab */}
                {activeTab === 'evaluations' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3>Company Evaluation</h3>
                    </div>

                    {!selectedInternship.evaluation ? (
                      <div style={{ 
                        textAlign: 'center', 
                        padding: '3rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px'
                      }}>
                        <p style={{ marginBottom: '1rem' }}>You haven't submitted an evaluation for this internship yet.</p>
                        <button 
                          className="btn-primary"
                          onClick={handleShowEvaluationForm}
                        >
                          Create Evaluation
                        </button>
                      </div>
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

                        <div style={{ marginBottom: '1.5rem' }}>
                          <h4>Company Strengths</h4>
                          <p>{selectedInternship.evaluation.strengths}</p>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                          <h4>Areas for Improvement</h4>
                          <p>{selectedInternship.evaluation.improvements}</p>
                        </div>

                        {selectedInternship.evaluation.otherComments && (
                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4>Additional Comments</h4>
                            <p>{selectedInternship.evaluation.otherComments}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Courses Tab */}
                {activeTab === 'courses' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3>Helpful Courses</h3>
                    </div>

                    {!selectedInternship.helpfulCourses || selectedInternship.helpfulCourses.length === 0 ? (
                      <div style={{ 
                        textAlign: 'center', 
                        padding: '3rem',
                        backgroundColor: 'var(--light-color)',
                        borderRadius: '8px'
                      }}>
                        <p style={{ marginBottom: '1rem' }}>You haven't selected any courses that helped during this internship.</p>
                        <button 
                          className="btn-primary"
                          onClick={handleShowCoursesForm}
                        >
                          Select Courses
                        </button>
                      </div>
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
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '3rem',
              backgroundColor: 'var(--card-bg)',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              <p>Select an internship to view or manage its reports, evaluations, and helpful courses.</p>
            </div>
          )}
        </div>
      </div>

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
            backgroundColor: 'var(--card-bg)',
            borderRadius: '8px',
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: '2rem',
            position: 'relative'
          }}>
            <CompanyEvaluation 
              internship={selectedInternship}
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
            backgroundColor: 'var(--card-bg)',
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
            backgroundColor: 'var(--card-bg)',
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

      {showAppealForm && selectedInternship && selectedInternship.report && (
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
            backgroundColor: 'var(--card-bg)',
            borderRadius: '8px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: '2rem',
            position: 'relative'
          }}>
            <AppealForm 
              report={selectedInternship.report}
              onClose={() => setShowAppealForm(false)}
              onSubmit={handleSubmitAppeal}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportManagement;