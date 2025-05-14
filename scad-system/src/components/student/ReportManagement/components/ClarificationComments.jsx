import React from 'react';

const ClarificationComments = ({ comments, status }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'accepted': return 'var(--success-color)';
      case 'flagged': return 'var(--warning-color)';
      case 'rejected': return 'var(--danger-color)';
      case 'under_appeal': return 'var(--info-color)';
      case 'pending': default: return 'var(--text-secondary)';
    }
  };

  const getCommentBorderColor = (commentStatus) => {
    switch(commentStatus) {
      case 'accepted': return 'var(--success-color)';
      case 'flagged': return 'var(--warning-color)';
      case 'rejected': return 'var(--danger-color)';
      default: return 'var(--border-color)';
    }
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h4 style={{ 
        marginBottom: '1rem',
        color: getStatusColor(status),
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        {status === 'flagged' && (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        )}
        {status === 'rejected' && (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
        )}
        {status === 'under_appeal' && (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        )}
        Faculty Comments
      </h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {comments.map((comment, index) => (
          <div 
            key={index}
            style={{
              padding: '1rem',
              backgroundColor: 'var(--light-color)',
              borderRadius: '8px',
              borderLeft: `4px solid ${getCommentBorderColor(comment.status)}`,
            }}
          >
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'bold' }}>{comment.author}</span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {new Date(comment.date).toLocaleDateString()}
              </span>
            </div>
            <p style={{ margin: '0 0 0.5rem 0', whiteSpace: 'pre-line' }}>{comment.comment}</p>
            <span style={{ 
              fontSize: '0.75rem', 
              padding: '0.25rem 0.5rem', 
              borderRadius: '4px',
              backgroundColor: `${getStatusColor(comment.status)}20`,
              color: getStatusColor(comment.status),
              display: 'inline-block'
            }}>
              {comment.status.charAt(0).toUpperCase() + comment.status.slice(1)}
            </span>
          </div>
        ))}
      </div>
      {status === 'flagged' && (
        <p style={{ 
          marginTop: '1rem', 
          fontSize: '0.875rem', 
          color: 'var(--warning-color)',
          backgroundColor: 'var(--warning-light-color)',
          padding: '0.75rem',
          borderRadius: '4px'
        }}>
          <strong>Note:</strong> Your report has been flagged. Please review the comments above and make the necessary revisions. You can edit your report or submit an appeal.
        </p>
      )}
      {status === 'rejected' && (
        <p style={{ 
          marginTop: '1rem', 
          fontSize: '0.875rem', 
          color: 'var(--danger-color)',
          backgroundColor: 'var(--danger-light-color)',
          padding: '0.75rem',
          borderRadius: '4px'
        }}>
          <strong>Note:</strong> Your report has been rejected. Please review the comments above and make substantial revisions before resubmitting. You can edit your report or submit an appeal if you believe this decision was made in error.
        </p>
      )}
      {status === 'under_appeal' && (
        <p style={{ 
          marginTop: '1rem', 
          fontSize: '0.875rem', 
          color: 'var(--info-color)',
          backgroundColor: 'var(--info-light-color)',
          padding: '0.75rem',
          borderRadius: '4px'
        }}>
          <strong>Note:</strong> Your appeal is currently under review. You will be notified when a decision has been made.
        </p>
      )}
    </div>
  );
};

export default ClarificationComments;