import React, { useState } from 'react';
import { formatDate, calculateDuration, isCurrent } from '../../../../../utils/dateUtils';
import InternshipDetails from './InternshipDetails/index';
import ExperienceForm from './ExperienceForm/index';
import './styles.css';

const Experience = ({ experience = [], isEditing, onUpdate }) => {
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);

  const handleExperienceClick = (exp) => {
    setSelectedExperience(exp);
  };

  const handleCloseDetails = () => {
    setSelectedExperience(null);
  };

  const handleAddNew = () => {
    setEditingExperience(null);
    setShowForm(true);
  };

  const handleEdit = (exp) => {
    setEditingExperience(exp);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingExperience) {
      // Update existing experience
      const updatedExperience = experience.map(exp => 
        exp.id === editingExperience.id ? { ...formData, id: exp.id } : exp
      );
      onUpdate(updatedExperience);
    } else {
      // Add new experience
      const newExperience = {
        ...formData,
        id: Date.now().toString() // Generate a temporary ID
      };
      onUpdate([...experience, newExperience]);
    }
    setShowForm(false);
    setEditingExperience(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingExperience(null);
  };

  const handleDelete = (expId) => {
    const updatedExperience = experience.filter(exp => exp.id !== expId);
    onUpdate(updatedExperience);
  };

  const renderExperienceList = () => {
    if (experience.length === 0) {
      return (
        <div className="empty-state">
          <p>No experience added yet.</p>
          {isEditing && (
            <button className="btn-primary" onClick={handleAddNew}>
              Add Experience
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="experience-list">
        {experience.map((exp) => (
          <div 
            key={exp.id} 
            className="experience-item"
            onClick={() => handleExperienceClick(exp)}
          >
            <div className="experience-header">
              <h4>{exp.title}</h4>
              {isEditing && (
                <div className="experience-actions">
                  <button 
                    className="btn-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(exp);
                    }}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn-icon delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(exp.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
            
            <div className="experience-company">
              {exp.company}
              {exp.location && ` • ${exp.location}`}
            </div>
            
            <div className="experience-duration">
              {formatDate(exp.startDate)} - {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
              {!exp.isCurrent && ` (${calculateDuration(exp.startDate, exp.endDate)})`}
            </div>
            
            {exp.type === 'internship' && (
              <div className="experience-status">
                <span className={`status-badge ${isCurrent(exp.startDate, exp.endDate) ? 'current' : 'completed'}`}>
                  {isCurrent(exp.startDate, exp.endDate) ? 'Current' : 'Completed'}
                </span>
              </div>
            )}
          </div>
        ))}
        
        {isEditing && (
          <button className="btn-secondary add-experience" onClick={handleAddNew}>
            Add Experience
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="experience-section">
      {showForm ? (
        <ExperienceForm
          experience={editingExperience}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      ) : (
        renderExperienceList()
      )}
      
      {selectedExperience && (
        <InternshipDetails
          internship={selectedExperience}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
};

export default Experience; 