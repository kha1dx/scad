import React from 'react';
import { formatDate } from '../../../../../../utils/dateUtils';
import './styles.css';

const InternshipDetails = ({ internship, onClose }) => {
  return (
    <div className="internship-details-modal">
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-content">
        <div className="modal-header">
          <h3>{internship.title}</h3>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="details-section">
            <h4>Company</h4>
            <p>{internship.company}</p>
            {internship.location && (
              <>
                <h4>Location</h4>
                <p>{internship.location}</p>
              </>
            )}
          </div>

          <div className="details-section">
            <h4>Duration</h4>
            <p>
              {formatDate(internship.startDate)} - {internship.isCurrent ? 'Present' : formatDate(internship.endDate)}
            </p>
          </div>

          <div className="details-section">
            <h4>Responsibilities</h4>
            <p>{internship.responsibilities}</p>
          </div>

          {internship.achievements && (
            <div className="details-section">
              <h4>Achievements</h4>
              <p>{internship.achievements}</p>
            </div>
          )}

          <div className="details-section">
            <h4>Skills</h4>
            <div className="skills-list">
              {internship.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipDetails; 