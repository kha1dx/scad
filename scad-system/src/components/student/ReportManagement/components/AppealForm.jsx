import React, { useState } from 'react';

const AppealForm = ({ report, onClose, onSubmit }) => {
  const [appealMessage, setAppealMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!appealMessage.trim()) {
      setError('Please provide an appeal message.');
      return;
    }
    
    if (appealMessage.length < 20) {
      setError('Your appeal message is too short. Please provide more details.');
      return;
    }
    
    onSubmit(appealMessage);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'flagged': return 'var(--warning-color)';
      case 'rejected': return 'var(--danger-color)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'flagged': return 'Flagged';
      case 'rejected': return 'Rejected';
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3>Appeal Report</h3>
        <button 
          onClick={onClose} 
          style={{ 
            backgroundColor: 'transparent', 
            border: 'none', 
            fontSize: '1.5rem', 
            cursor: 'pointer',
            color: 'var(--text-primary)'
          }}
        >
          &times;
        </button>
      </div>

      <div style={{ 
        padding: '1rem',
        backgroundColor: 'var(--light-color)',
        borderRadius: '8px',
        marginBottom: '1.5rem',
        borderLeft: `4px solid ${getStatusColor(report.status)}`
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <h4 style={{ margin: 0 }}>{report.title}</h4>
          <span style={{ 
            fontSize: '0.75rem',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            backgroundColor: `${getStatusColor(report.status)}20`,
            color: getStatusColor(report.status)
          }}>
            {getStatusLabel(report.status)}
          </span>
        </div>
        <p style={{ 
          fontSize: '0.875rem', 
          color: 'var(--text-secondary)',
          margin: '0 0 0.5rem 0'
        }}>
          Submitted on {new Date(report.submissionDate).toLocaleDateString()}
        </p>
      </div>

      {/* Show clarification comments if available */}
      {report.clarificationComments && report.clarificationComments.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4>Faculty Comments</h4>
          <div style={{ 
            padding: '1rem',
            backgroundColor: 'var(--light-color)',
            borderRadius: '8px',
            borderLeft: `4px solid ${getStatusColor(report.status)}`
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 'bold' }}>{report.clarificationComments[0].author}</span>
              <span style={{ 
                fontSize: '0.875rem', 
                color: 'var(--text-secondary)',
                marginLeft: '0.5rem'
              }}>
                {new Date(report.clarificationComments[0].date).toLocaleDateString()}
              </span>
            </div>
            <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{report.clarificationComments[0].comment}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="appealMessage" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Explain why you believe your report should be reconsidered:
          </label>
          <textarea
            id="appealMessage"
            value={appealMessage}
            onChange={(e) => {
              setAppealMessage(e.target.value);
              if (error) setError('');
            }}
            placeholder="Provide a detailed explanation of why you're appealing this decision. Include any relevant information that may not have been considered."
            rows={6}
            style={{ 
              width: '100%', 
              padding: '0.75rem',
              borderRadius: '4px',
              border: error ? '1px solid var(--danger-color)' : '1px solid var(--border-color)'
            }}
          />
          {error && (
            <p style={{ color: 'var(--danger-color)', margin: '0.5rem 0 0 0', fontSize: '0.875rem' }}>
              {error}
            </p>
          )}
          <p style={{ 
            fontSize: '0.875rem', 
            color: 'var(--text-secondary)',
            margin: '0.5rem 0 0 0'
          }}>
            {appealMessage.length} characters (minimum 20)
          </p>
        </div>

        <div style={{ 
          backgroundColor: 'rgba(13, 110, 253, 0.1)',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1.5rem',
          border: '1px solid rgba(13, 110, 253, 0.2)'
        }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Appeal Guidelines</h4>
          <ul style={{ 
            margin: 0,
            paddingLeft: '1.5rem',
            fontSize: '0.875rem'
          }}>
            <li>Be specific about why you believe the evaluation was incorrect.</li>
            <li>Focus on factual information rather than emotional appeals.</li>
            <li>Reference specific parts of your report that meet the requirements.</li>
            <li>Suggest specific improvements you've made or plan to make (if applicable).</li>
            <li>Keep your language professional and respectful.</li>
          </ul>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          <button 
            type="button" 
            onClick={onClose}
            style={{ 
              flex: '1',
              padding: '0.75rem',
              backgroundColor: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button 
            type="submit"
            style={{ 
              flex: '1',
              padding: '0.75rem',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Submit Appeal
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppealForm;