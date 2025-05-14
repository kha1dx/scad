import React from 'react';
import './styles.css';

const JobPreferences = ({ preferences, isEditing, onUpdate }) => {
  const handleAddPreference = (type, value) => {
    if (!value.trim()) return;

    const fieldMapping = {
      Interest: 'interests',
      Industry: 'preferredIndustries',
      Location: 'preferredLocations',
      WorkType: 'preferredWorkTypes',
      Skill: 'skillsInterests'
    };

    const fieldName = fieldMapping[type];
    const newValue = value.trim();

    // Only add if it doesn't already exist
    if (!preferences[fieldName].includes(newValue)) {
      onUpdate({
        ...preferences,
        [fieldName]: [...preferences[fieldName], newValue]
      });
    }
  };

  const handleRemovePreference = (type, value) => {
    const fieldMapping = {
      interests: 'interests',
      industries: 'preferredIndustries',
      locations: 'preferredLocations',
      workTypes: 'preferredWorkTypes',
      skills: 'skillsInterests'
    };

    const fieldName = fieldMapping[type];
    
    onUpdate({
      ...preferences,
      [fieldName]: preferences[fieldName].filter(item => item !== value)
    });
  };

  const handleCareerGoalsChange = (value) => {
    onUpdate({
      ...preferences,
      careerGoals: value
    });
  };

  const renderPreferenceSection = (title, type, items, placeholder) => (
    <div className="preference-section">
      <h4>{title}</h4>
      <div className="preference-tags">
        {items.map((item, index) => (
          <div key={index} className="preference-tag">
            <span>{item}</span>
            {isEditing && (
              <button 
                onClick={() => handleRemovePreference(type.toLowerCase(), item)}
                className="remove-tag"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      
      {isEditing && (
        <div className="add-preference">
          <input
            type="text"
            placeholder={placeholder}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddPreference(type, e.target.value);
                e.target.value = '';
              }
            }}
          />
          <button 
            onClick={(e) => {
              const input = e.target.previousSibling;
              handleAddPreference(type, input.value);
              input.value = '';
            }}
            className="btn-primary"
          >
            Add
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="job-preferences">
      <div className="card">
        {renderPreferenceSection(
          'Career Interests',
          'Interest',
          preferences.interests,
          'Add a new interest'
        )}
        
        {renderPreferenceSection(
          'Preferred Industries',
          'Industry',
          preferences.preferredIndustries,
          'Add a new industry'
        )}
        
        {renderPreferenceSection(
          'Preferred Locations',
          'Location',
          preferences.preferredLocations,
          'Add a new location'
        )}
        
        {renderPreferenceSection(
          'Preferred Work Types',
          'WorkType',
          preferences.preferredWorkTypes,
          'Add a new work type'
        )}
        
        {renderPreferenceSection(
          'Skills',
          'Skill',
          preferences.skillsInterests || [],
          'Add a new skill'
        )}
        
        <div className="preference-section">
          <h4>Career Goals</h4>
          {isEditing ? (
            <textarea
              value={preferences.careerGoals}
              onChange={(e) => handleCareerGoalsChange(e.target.value)}
              placeholder="Describe your career goals and aspirations"
              rows="4"
            />
          ) : (
            <p className="career-goals">
              {preferences.careerGoals || 'No career goals specified yet.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobPreferences; 