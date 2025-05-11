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
import { useNotifications } from '../../../../contexts/NotificationContext';

const ReportDetailModal = ({ 
  report, 
  onClose, 
  onStatusChange,
  feedbackComment,
  setFeedbackComment,
  onSubmitFeedback
}) => {
  const { addNotification } = useNotifications();
  const [showFullReport, setShowFullReport] = useState(false);
  
  if (!report) return null;
  
  const getStatusLabel = (status) => {
    switch(status) {
      case 'accepted': return 'Accepted';
      case 'flagged': return 'Flagged';
      case 'rejected': return 'Rejected';
      case 'pending': default: return 'Pending Review';
    }
  };
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'accepted': return 'var(--success-color)';
      case 'flagged': return 'var(--warning-color)';
      case 'rejected': return 'var(--danger-color)';
      case 'pending': default: return 'var(--info-color)';
    }
  };
  
  const handleStatusChange = (newStatus) => {
    if (newStatus === 'flagged' || newStatus === 'rejected') {
      if (!feedbackComment.trim()) {
        addNotification({
          title: "Comment Required",
          message: `Please provide a clarification comment before marking the report as ${newStatus}.`,
          type: "warning"
        });
        return;
      }
    }
    
    onStatusChange(newStatus);
    
    addNotification({
      title: "Status Updated",
      message: `Report status has been updated to "${getStatusLabel(newStatus)}".`,
      type: "success"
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
    
    onSubmitFeedback();
    
    addNotification({
      title: "Feedback Submitted",
      message: "Your feedback has been submitted successfully.",
      type: "success"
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
          }}>Report Details</h2>
          <CloseButton onClick={onClose}>Close</CloseButton>
        </div>
        <CardBody>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>{report.title}</h3>
            
            <Grid columns={2} mobileColumns={1} gap="1rem">
              <GridItem>
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <StudentAvatar style={{ width: '70px', height: '70px', marginRight: '1rem' }}>
                      <img src={report.studentImage} alt={report.studentName} />
                    </StudentAvatar>
                    <div>
                      <h4 style={{ color: '#fff', margin: '0 0 0.3rem 0' }}>{report.studentName}</h4>
                      <p style={{ color: 'rgba(255, 255, 255, 0.7)', margin: 0, fontSize: '0.9rem' }}>
                        {report.studentId} • {report.studentMajor}
                      </p>
                    </div>
                  </div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Submission Date:</strong> {new Date(report.submissionDate).toLocaleDateString()}
                  </p>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Report Type:</strong> {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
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
              </GridItem>
              <GridItem>
                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <CompanyLogo style={{ width: '50px', height: '50px', marginRight: '1rem' }}>
                      <img src={report.companyLogo} alt={report.company} />
                    </CompanyLogo>
                    <div>
                      <h4 style={{ color: '#fff', margin: '0 0 0.3rem 0' }}>{report.company}</h4>
                      <p style={{ color: 'rgba(255, 255, 255, 0.7)', margin: 0, fontSize: '0.9rem' }}>
                        {report.internshipDates.startDate} - {report.internshipDates.endDate}
                      </p>
                    </div>
                  </div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Supervisor:</strong> {report.supervisor.name}
                  </p>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Position:</strong> {report.supervisor.position}
                  </p>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '0.5rem 0', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Contact:</strong> {report.supervisor.email}
                  </p>
                </div>
              </GridItem>
            </Grid>
          </div>
          
          <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Evaluation Summary</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.2rem' }}>
            <strong style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Overall Score:</strong> {report.evaluationScore}/100
          </p>
          
          <h4 style={{ color: '#fff', marginBottom: '0.8rem' }}>Skills Demonstrated</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {report.skills.map((skill, index) => (
              <SpaceTag key={index}>{skill}</SpaceTag>
            ))}
          </div>
          
          <Divider style={{ margin: '1.5rem 0', background: 'rgba(99, 102, 241, 0.2)' }} />
          
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ color: '#fff', margin: 0 }}>Report Content</h3>
              <ActionButton 
                variant="outline"
                onClick={() => setShowFullReport(!showFullReport)}
                style={{ marginLeft: 'auto' }}
              >
                {showFullReport ? 'Show Summary' : 'Show Full Report'}
              </ActionButton>
            </div>
            
            {!showFullReport ? (
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {report.content || "This is a placeholder for the report content summary. Click 'Show Full Report' to view the complete report."}
              </p>
            ) : (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Introduction</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.9)', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                    {report.introduction || report.content || "No introduction provided."}
                  </p>
                </div>
                
                {report.sections && report.sections.length > 0 && report.sections.map((section, index) => (
                  <div key={index} style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>{section.title}</h4>
                    <p style={{ color: 'rgba(255, 255, 255, 0.9)', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                      {section.content}
                    </p>
                  </div>
                ))}
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Conclusion</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.9)', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                    {report.conclusion || "No conclusion provided."}
                  </p>
                </div>
                
                {report.attachments && report.attachments.length > 0 && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Attachments</h4>
                    <ul style={{ color: 'rgba(255, 255, 255, 0.9)', paddingLeft: '1.5rem' }}>
                      {report.attachments.map((attachment, index) => (
                        <li key={index} style={{ marginBottom: '0.5rem' }}>
                          <a 
                            href={attachment.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            style={{ color: 'var(--primary-color)' }}
                          >
                            {attachment.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            
            {report.appealMessage && (
              <div style={{ 
                padding: '1rem', 
                marginBottom: '1.5rem',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderLeft: '4px solid var(--danger-color)',
                borderRadius: '4px'
              }}>
                <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Appeal Message</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: 0 }}>
                  {report.appealMessage}
                </p>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  <strong>Appealed on:</strong> {new Date(report.appealDate).toLocaleDateString()}
                </p>
              </div>
            )}
            
            <div style={{ marginTop: '1.5rem' }}>
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Change Status</h3>
              <StatusButtonGroup>
                <StatusButton 
                  variant={report.status === 'accepted' ? 'accent' : 'outline'}
                  onClick={() => handleStatusChange('accepted')}
                >
                  Accept
                </StatusButton>
                <StatusButton 
                  variant={report.status === 'flagged' ? 'warning' : 'outline'}
                  onClick={() => handleStatusChange('flagged')}
                >
                  Flag
                </StatusButton>
                <StatusButton 
                  variant={report.status === 'rejected' ? 'danger' : 'outline'}
                  onClick={() => handleStatusChange('rejected')}
                >
                  Reject
                </StatusButton>
              </StatusButtonGroup>
            </div>
            
            <CommentSection>
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>
                {report.status === 'flagged' || report.status === 'rejected' 
                  ? 'Clarification Comments' 
                  : 'Feedback'}
              </h3>
              {report.feedbackHistory && report.feedbackHistory.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.8rem' }}>Previous Comments</h4>
                  {report.feedbackHistory.map((feedback, index) => (
                    <div key={index} style={{ 
                      padding: '0.8rem', 
                      marginBottom: '0.8rem',
                      backgroundColor: 'rgba(15, 23, 42, 0.3)',
                      borderRadius: '4px',
                      borderLeft: `4px solid ${
                        feedback.status === 'accepted' ? 'var(--success-color)' : 
                        feedback.status === 'flagged' ? 'var(--warning-color)' : 
                        feedback.status === 'rejected' ? 'var(--danger-color)' : 
                        'var(--primary-color)'
                      }`
                    }}>
                      <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: 0, whiteSpace: 'pre-line' }}>
                        {feedback.comment}
                      </p>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        marginTop: '0.5rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '0.8rem'
                      }}>
                        <span>{new Date(feedback.date).toLocaleDateString()} {new Date(feedback.date).toLocaleTimeString()}</span>
                        <span>Status: <strong style={{
                          color: getStatusColor(feedback.status)
                        }}>{getStatusLabel(feedback.status)}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <CommentTextarea
                placeholder={report.status === 'flagged' || report.status === 'rejected' 
                  ? "Provide detailed clarification on why the report is flagged or rejected, and what improvements are needed..." 
                  : "Enter your feedback or comments here..."}
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
              />
              <ActionButton onClick={handleSubmitFeedback}>
                Submit Feedback
              </ActionButton>
            </CommentSection>
          </div>
        </CardBody>
      </ModalCard>
    </ReportModal>
  );
};

export default ReportDetailModal;
