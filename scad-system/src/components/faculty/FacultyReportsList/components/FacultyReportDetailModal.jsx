import React, { useState } from 'react';
import { CardBody, Grid, GridItem, Divider } from '../../../../styles/components';
import { 
  ReportModal, 
  ModalCard, 
  CloseButton,
  StudentAvatar,
  CompanyLogo,
  SpaceTag,
  StatusButtonGroup,
  StatusButton,
  CommentSection,
  CommentTextarea,
  ActionButton
} from '../../../../styles/components/ReportsList';
import { useNotifications } from '../../../../contexts/notification';
import styled from 'styled-components';

// Faculty-specific styled components
const DetailSection = styled.div`
  background: rgba(15, 23, 42, 0.4);
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(99, 102, 241, 0.2);
`;

const DetailTitle = styled.h4`
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: rgba(99, 102, 241, 0.9);
  }
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled.div`
  margin-bottom: 0.75rem;
`;

const DetailLabel = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
  margin-bottom: 0.25rem;
`;

const DetailValue = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
`;

const FacultyReportDetailModal = ({ 
  report, 
  onClose, 
  onStatusChange,
  feedbackComment,
  setFeedbackComment,
  onSubmitFeedback
}) => {
  const { addNotification } = useNotifications();
  const [showFullReport, setShowFullReport] = useState(false);
  const [pendingStatus, setPendingStatus] = useState(null);
  const [showClarificationSection, setShowClarificationSection] = useState(false);
  
  if (!report) return null;
  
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
      case 'pending': default: return 'var(--info-color)';
    }
  };
  
  // This function is used to handle status button clicks
  const handleStatusButtonClick = (newStatus) => {
    if (newStatus === 'accepted') {
      onStatusChange(newStatus);
      return;
    }
    
    setPendingStatus(newStatus);
    setShowClarificationSection(true);
    
    setTimeout(() => {
      const commentSection = document.getElementById('clarification-section');
      if (commentSection) {
        commentSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
    
    addNotification({
      title: "Clarification Required",
      message: `Please provide clarification comments before marking the report as ${newStatus}.`,
      type: "info"
    });
  };
  
  const handleSubmitFeedback = () => {
    if (!feedbackComment.trim()) {
      addNotification({
        title: "Empty Comment",
        message: "Please provide feedback before submitting.",
        type: "warning"
      });
      return;
    }
    
    if (pendingStatus) {
      onStatusChange(pendingStatus);
      setPendingStatus(null);
      setShowClarificationSection(false);
    } else {
      onSubmitFeedback();
    }
  };
  
  const handleCancelStatusChange = () => {
    setPendingStatus(null);
    setShowClarificationSection(false);
    setFeedbackComment('');
  };
  
  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  return (
    <ReportModal>
      <ModalCard>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1rem 1.5rem',
          borderBottom: '1px solid rgba(99, 102, 241, 0.2)'
        }}>
          <h2 style={{ 
            color: '#fff', 
            margin: 0, 
            fontSize: '1.5rem',
            fontWeight: 700,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>Evaluation Report Details</h2>
          <CloseButton onClick={onClose}>Close</CloseButton>
        </div>
        <CardBody>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>{report.title}</h3>
            
            {/* Student and Company Information Section */}
            <DetailSection>
              <DetailTitle>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
                </svg>
                Student & Internship Details
              </DetailTitle>
              
              <DetailGrid>
                <div>
                  <DetailItem>
                    <DetailLabel>Student Name</DetailLabel>
                    <DetailValue>{report.studentName}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Student ID</DetailLabel>
                    <DetailValue>{report.studentId || 'N/A'}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Major</DetailLabel>
                    <DetailValue>{report.studentMajor}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>GPA</DetailLabel>
                    <DetailValue>{report.studentGPA || 'N/A'}</DetailValue>
                  </DetailItem>
                </div>
                
                <div>
                  <DetailItem>
                    <DetailLabel>Company</DetailLabel>
                    <DetailValue>{report.company}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Main Supervisor</DetailLabel>
                    <DetailValue>{report.supervisor?.name || report.supervisor || 'Not specified'}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Internship Start Date</DetailLabel>
                    <DetailValue>{formatDate(report.internshipStartDate)}</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Internship End Date</DetailLabel>
                    <DetailValue>{formatDate(report.internshipEndDate)}</DetailValue>
                  </DetailItem>
                </div>
              </DetailGrid>
            </DetailSection>
            
            {/* Report Status Section */}
            <Grid columns={2} mobileColumns={1} gap="1rem">
              <GridItem>
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <StudentAvatar style={{ width: '70px', height: '70px', marginRight: '1rem' }}>
                      <img src={report.studentImage} alt={report.studentName} />
                    </StudentAvatar>
                    <div>
                      <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>
                        <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Student:</strong> {report.studentName}
                      </p>
                      <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>
                        <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Major:</strong> {report.studentMajor}
                      </p>
                      <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                        <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Status:</strong> 
                        <span style={{ 
                          color: getStatusColor(report.status),
                          fontWeight: 'bold',
                          marginLeft: '0.5rem'
                        }}>
                          {getStatusLabel(report.status)}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </GridItem>
              
              <GridItem>
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <CompanyLogo>
                      <img src={report.companyLogo} alt={report.company} />
                    </CompanyLogo>
                    <div style={{ marginLeft: '1rem' }}>
                      <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>
                        <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Company:</strong> {report.company}
                      </p>
                      <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>
                        <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Submitted:</strong> {new Date(report.submissionDate).toLocaleDateString()}
                      </p>
                      {report.appealDate && (
                        <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                          <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Appeal Date:</strong> {new Date(report.appealDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </GridItem>
            </Grid>
            
            <Divider style={{ margin: '1.5rem 0' }} />
            
            {/* Report Content Section */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Report Content</h4>
              
              <div style={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.4)', 
                padding: '1.25rem',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <div style={{ 
                  color: 'rgba(255, 255, 255, 0.9)',
                  maxHeight: showFullReport ? 'none' : '200px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <p><strong>Summary:</strong> {report.summary}</p>
                  
                  {!showFullReport && (
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '80px',
                      background: 'linear-gradient(to bottom, transparent, rgba(15, 23, 42, 0.9))'
                    }}></div>
                  )}
                  
                  {showFullReport && (
                    <>
                      <p><strong>Learning Outcomes:</strong> {report.learningOutcomes}</p>
                      <p><strong>Challenges:</strong> {report.challenges}</p>
                      <p><strong>Solutions:</strong> {report.solutions}</p>
                      <p><strong>Skills Gained:</strong> {report.skillsGained?.join(', ')}</p>
                      <p><strong>Future Applications:</strong> {report.futureApplications}</p>
                      {report.advisorFeedback && (
                        <p><strong>Advisor Feedback:</strong> {report.advisorFeedback}</p>
                      )}
                    </>
                  )}
                </div>
                
                <button 
                  onClick={() => setShowFullReport(!showFullReport)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(99, 102, 241, 0.9)',
                    cursor: 'pointer',
                    padding: '0.5rem 0',
                    fontWeight: 500,
                    fontSize: '0.9rem'
                  }}
                >
                  {showFullReport ? 'Show Less' : 'Show Full Report'}
                </button>
              </div>
              
              {report.attachments && report.attachments.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Attachments</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {report.attachments.map((attachment, index) => (
                      <SpaceTag key={index}>{attachment.name}</SpaceTag>
                    ))}
                  </div>
                </div>
              )}
              
              {report.appealMessage && (
                <div style={{ 
                  padding: '1rem', 
                  backgroundColor: 'rgba(15, 23, 42, 0.3)',
                  borderRadius: '8px',
                  marginBottom: '1.5rem',
                  borderLeft: '4px solid var(--info-color)'
                }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Appeal Message</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: 0 }}>{report.appealMessage}</p>
                </div>
              )}
              
              {/* Status Change Section */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Change Report Status</h4>
                
                {report.status === 'under_appeal' && (
                  <div style={{ 
                    padding: '0.75rem', 
                    backgroundColor: 'rgba(13, 110, 253, 0.1)', 
                    borderRadius: '4px',
                    marginBottom: '1rem',
                    color: 'var(--info-color)',
                    border: '1px solid rgba(13, 110, 253, 0.2)'
                  }}>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>
                      <strong>Note:</strong> This report is currently under appeal. Please review the appeal message above before making a decision.
                    </p>
                  </div>
                )}
                
                {/* Status Buttons */}
                <StatusButtonGroup>
                  <StatusButton 
                    variant={report.status === 'accepted' || pendingStatus === 'accepted' ? 'accent' : 'outline'}
                    onClick={() => handleStatusButtonClick('accepted')}
                    disabled={showClarificationSection}
                  >
                    Accept
                  </StatusButton>
                  <StatusButton 
                    variant={report.status === 'flagged' || pendingStatus === 'flagged' ? 'warning' : 'outline'}
                    onClick={() => handleStatusButtonClick('flagged')}
                    disabled={showClarificationSection}
                  >
                    Flag
                  </StatusButton>
                  <StatusButton 
                    variant={report.status === 'rejected' || pendingStatus === 'rejected' ? 'danger' : 'outline'}
                    onClick={() => handleStatusButtonClick('rejected')}
                    disabled={showClarificationSection}
                  >
                    Reject
                  </StatusButton>
                </StatusButtonGroup>
              </div>
            </div>
            
            <Divider style={{ margin: '1.5rem 0' }} />
            
            {/* Evaluation Section */}
            <DetailSection>
              <DetailTitle>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                </svg>
                Performance Evaluation
              </DetailTitle>
              
              <DetailGrid>
                <div>
                  <DetailItem>
                    <DetailLabel>Technical Skills</DetailLabel>
                    <DetailValue>{report.evaluation?.technical || 'N/A'}/100</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Communication</DetailLabel>
                    <DetailValue>{report.evaluation?.communication || 'N/A'}/100</DetailValue>
                  </DetailItem>
                </div>
                
                <div>
                  <DetailItem>
                    <DetailLabel>Problem Solving</DetailLabel>
                    <DetailValue>{report.evaluation?.problemSolving || 'N/A'}/100</DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Teamwork</DetailLabel>
                    <DetailValue>{report.evaluation?.teamwork || 'N/A'}/100</DetailValue>
                  </DetailItem>
                </div>
              </DetailGrid>
              
              <DetailItem style={{ marginTop: '1rem' }}>
                <DetailLabel>Overall Rating</DetailLabel>
                <DetailValue style={{ 
                  fontSize: '1.25rem', 
                  color: 'rgba(99, 102, 241, 0.9)'
                }}>
                  {report.evaluation?.overall || 'N/A'}/100
                </DetailValue>
              </DetailItem>
              
              {report.evaluation?.strengths && (
                <DetailItem>
                  <DetailLabel>Strengths</DetailLabel>
                  <DetailValue style={{ fontSize: '0.95rem' }}>{report.evaluation.strengths}</DetailValue>
                </DetailItem>
              )}
              
              {report.evaluation?.improvements && (
                <DetailItem>
                  <DetailLabel>Areas for Improvement</DetailLabel>
                  <DetailValue style={{ fontSize: '0.95rem' }}>{report.evaluation.improvements}</DetailValue>
                </DetailItem>
              )}
            </DetailSection>
            
            {/* Feedback History Section */}
            <CommentSection id="clarification-section">
              <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Feedback History</h4>
              
              {report.feedbackHistory && report.feedbackHistory.length > 0 ? (
                <div style={{ marginBottom: '1.5rem' }}>
                  {report.feedbackHistory.map((feedback, index) => (
                    <div key={index} style={{ 
                      padding: '1rem', 
                      backgroundColor: 'rgba(15, 23, 42, 0.3)',
                      borderRadius: '8px',
                      marginBottom: '1rem',
                      borderLeft: `4px solid ${getStatusColor(feedback.status)}`
                    }}>
                      <p style={{ 
                        color: 'rgba(255, 255, 255, 0.9)', 
                        margin: '0 0 0.75rem 0',
                        fontSize: '0.95rem'
                      }}>
                        <strong>{feedback.reviewer}</strong>: {feedback.comment}
                      </p>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '0.85rem'
                      }}>
                        <span>{new Date(feedback.date).toLocaleDateString()} {new Date(feedback.date).toLocaleTimeString()}</span>
                        <span>Status: <strong style={{
                          color: getStatusColor(feedback.status)
                        }}>{getStatusLabel(feedback.status)}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                  No feedback history available.
                </p>
              )}
              
              {showClarificationSection && pendingStatus && (
                <div style={{ 
                  padding: '1rem', 
                  backgroundColor: 'rgba(15, 23, 42, 0.3)',
                  borderRadius: '8px',
                  marginBottom: '1.5rem',
                  borderLeft: `4px solid ${getStatusColor(pendingStatus)}`
                }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Requirements for {getStatusLabel(pendingStatus)} Reports</h4>
                  <ul style={{ 
                    color: 'rgba(255, 255, 255, 0.9)', 
                    paddingLeft: '1.25rem',
                    margin: '0 0 0.5rem 0'
                  }}>
                    {pendingStatus === 'flagged' && (
                      <>
                        <li>Explain specific issues that need to be addressed</li>
                        <li>Provide clear guidance on what needs to be improved</li>
                        <li>Be specific about formatting or content problems</li>
                        <li>Suggest resources that might help the student</li>
                      </>
                    )}
                    {pendingStatus === 'rejected' && (
                      <>
                        <li>Explain critical issues that warrant rejection</li>
                        <li>Detail significant content or formatting problems</li>
                        <li>Specify if the report doesn't meet minimum requirements</li>
                        <li>Provide clear direction for resubmission</li>
                      </>
                    )}
                  </ul>
                </div>
              )}
              
              <CommentTextarea
                placeholder={
                  pendingStatus === 'flagged' ? 
                    "Provide detailed clarification on why the report is being flagged, and what improvements are needed..." : 
                  pendingStatus === 'rejected' ? 
                    "Provide detailed explanation on why the report is being rejected, and what significant changes are required..." :
                  report.status === 'flagged' || report.status === 'rejected' ? 
                    "Provide detailed clarification on why the report is flagged or rejected, and what improvements are needed..." : 
                  report.status === 'under_appeal' ?
                    "Respond to the student's appeal with your decision and reasoning..." :
                    "Enter your feedback or comments here..."
                }
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
              />
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                {showClarificationSection && (
                  <ActionButton 
                    onClick={handleCancelStatusChange}
                    style={{ 
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    Cancel
                  </ActionButton>
                )}
                <ActionButton onClick={handleSubmitFeedback}>
                  {pendingStatus ? 
                    `Submit and ${getStatusLabel(pendingStatus)} Report` : 
                    "Submit Feedback"}
                </ActionButton>
              </div>
            </CommentSection>
          </div>
        </CardBody>
      </ModalCard>
    </ReportModal>
  );
};

export default FacultyReportDetailModal;
