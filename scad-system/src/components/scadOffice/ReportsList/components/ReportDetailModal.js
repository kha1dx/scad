import React from 'react';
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

const ReportDetailModal = ({ 
  report, 
  onClose, 
  onStatusChange,
  feedbackComment,
  setFeedbackComment,
  onSubmitFeedback
}) => {
  if (!report) return null;
  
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
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Report Content</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              This is a placeholder for the report content. In a real application, the actual report content would be displayed here.
            </p>
            
            <div style={{ marginTop: '1.5rem' }}>
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Change Status</h3>
              <StatusButtonGroup>
                <StatusButton 
                  variant={report.status === 'accepted' ? 'accent' : 'outline'}
                  onClick={() => onStatusChange('accepted')}
                >
                  Accept
                </StatusButton>
                <StatusButton 
                  variant={report.status === 'flagged' ? 'warning' : 'outline'}
                  onClick={() => onStatusChange('flagged')}
                >
                  Flag
                </StatusButton>
                <StatusButton 
                  variant={report.status === 'rejected' ? 'danger' : 'outline'}
                  onClick={() => onStatusChange('rejected')}
                >
                  Reject
                </StatusButton>
              </StatusButtonGroup>
            </div>
            
            <CommentSection>
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Feedback</h3>
              <CommentTextarea
                placeholder="Enter your feedback or comments here..."
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
              />
              <ActionButton onClick={onSubmitFeedback}>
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
