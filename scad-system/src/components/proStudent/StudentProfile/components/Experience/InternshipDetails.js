import React from 'react';
import { formatDate, calculateDuration } from '../../../../../utils/dateUtils';
import './styles.css';

const InternshipDetails = ({ internship, onClose }) => {
  if (!internship) return null;

  return (
    <div className="internship-details-modal">
      <div className="internship-details-content">
        <button 
          onClick={onClose}
          className="close-button"
        >
          ×
        </button>
        
        <div className="internship-header">
          <h2>Internship Details</h2>
          <div className="status-badge">
            Internship Complete
          </div>
        </div>
        
        <div className="internship-info">
          <h3>{internship.title}</h3>
          <div className="info-grid">
            <div className="info-section">
              <p><strong>Company:</strong> {internship.company}</p>
              {internship.location && (
                <p><strong>Location:</strong> {internship.location}</p>
              )}
              <p>
                <strong>Duration:</strong> {
                  `${formatDate(internship.startDate, 'long')} - ${formatDate(internship.endDate, 'long')}`
                }
              </p>
              <p>
                <strong>Total Duration:</strong> {calculateDuration(internship.startDate, internship.endDate)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="internship-section">
          <h4>Responsibilities</h4>
          <p>{internship.responsibilities}</p>
        </div>
        
        {internship.achievements && (
          <div className="internship-section">
            <h4>Achievements</h4>
            <p>{internship.achievements}</p>
          </div>
        )}
        
        {internship.skills && internship.skills.length > 0 && (
          <div className="internship-section">
            <h4>Skills Acquired</h4>
            <div className="skills-grid">
              {internship.skills.map((skill, index) => (
                <span key={index} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        
        <div className="modal-footer">
          <button
            onClick={onClose}
            className="btn-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default InternshipDetails; 