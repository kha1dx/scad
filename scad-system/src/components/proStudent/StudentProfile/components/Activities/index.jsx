import React, { useState } from 'react';
import './styles.css';

const Activities = ({ activities, isEditing, onUpdate }) => {
  const [newActivity, setNewActivity] = useState({
    type: 'academic',
    title: '',
    description: '',
    date: '',
    role: '',
    organization: ''
  });

  const handleAddActivity = () => {
    if (!newActivity.title || !newActivity.description) return;

    const updatedActivities = {
      ...activities,
      [newActivity.type]: [
        ...activities[newActivity.type],
        {
          id: Date.now(),
          ...newActivity
        }
      ]
    };

    onUpdate(updatedActivities);
    setNewActivity({
      type: 'academic',
      title: '',
      description: '',
      date: '',
      role: '',
      organization: ''
    });
  };

  const handleRemoveActivity = (type, id) => {
    const updatedActivities = {
      ...activities,
      [type]: activities[type].filter(activity => activity.id !== id)
    };
    onUpdate(updatedActivities);
  };

  const renderActivityForm = () => (
    <div className="activity-form card">
      <h4>Add New Activity</h4>
      <div className="form-group">
        <label>Type</label>
        <select
          value={newActivity.type}
          onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value })}
        >
          <option value="academic">Academic</option>
          <option value="extracurricular">Extracurricular</option>
        </select>
      </div>
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={newActivity.title}
          onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
          placeholder="Activity title"
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea
          value={newActivity.description}
          onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
          placeholder="Describe the activity"
        />
      </div>
      <div className="form-group">
        <label>Date</label>
        <input
          type="date"
          value={newActivity.date}
          onChange={(e) => setNewActivity({ ...newActivity, date: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Role (Optional)</label>
        <input
          type="text"
          value={newActivity.role}
          onChange={(e) => setNewActivity({ ...newActivity, role: e.target.value })}
          placeholder="Your role in the activity"
        />
      </div>
      <div className="form-group">
        <label>Organization (Optional)</label>
        <input
          type="text"
          value={newActivity.organization}
          onChange={(e) => setNewActivity({ ...newActivity, organization: e.target.value })}
          placeholder="Organization name"
        />
      </div>
      <button className="btn-primary" onClick={handleAddActivity}>
        Add Activity
      </button>
    </div>
  );

  const renderActivityList = (type, activities) => (
    <div className="activity-list">
      {activities.map(activity => (
        <div key={activity.id} className="activity-item card">
          <div className="activity-header">
            <h4>{activity.title}</h4>
            {isEditing && (
              <button
                className="remove-activity"
                onClick={() => handleRemoveActivity(type, activity.id)}
              >
                ×
              </button>
            )}
          </div>
          <p className="activity-description">{activity.description}</p>
          <div className="activity-details">
            {activity.date && (
              <span className="activity-date">
                {new Date(activity.date).toLocaleDateString()}
              </span>
            )}
            {activity.role && (
              <span className="activity-role">{activity.role}</span>
            )}
            {activity.organization && (
              <span className="activity-organization">{activity.organization}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="activities-section">
      <div className="activities-container">
        <div className="activities-column">
          <h3>Academic Activities</h3>
          {renderActivityList('academic', activities.academic)}
        </div>
        <div className="activities-column">
          <h3>Extracurricular Activities</h3>
          {renderActivityList('extracurricular', activities.extracurricular)}
        </div>
      </div>
      {isEditing && renderActivityForm()}
    </div>
  );
};

export default Activities; 