import React, { useState, useEffect } from 'react';
import { mockStudentProfile } from '../../../data/mock/studentProfile';
import ProfileHeader from './components/ProfileHeader';
import JobPreferences from './components/JobPreferences';
import Experience from './components/Experience';
import Activities from './components/Activities';
import './styles.css';

const StudentProfile = ({ defaultTab = 'jobPreferences' }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    // Simulate API call to fetch profile data
    setTimeout(() => {
      setProfile(mockStudentProfile);
      setLoading(false);
    }, 1000);
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <button
          className="btn-primary"
          onClick={handleEditToggle}
        >
          {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>

      <ProfileHeader 
        profile={profile}
        isEditing={isEditing}
        onEditToggle={handleEditToggle}
      />

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button 
            onClick={() => handleTabChange('jobPreferences')}
            className={`tab ${activeTab === 'jobPreferences' ? 'active' : ''}`}
          >
            Job Interests
          </button>
          <button 
            onClick={() => handleTabChange('experience')}
            className={`tab ${activeTab === 'experience' ? 'active' : ''}`}
          >
            Experience
          </button>
          <button 
            onClick={() => handleTabChange('activities')}
            className={`tab ${activeTab === 'activities' ? 'active' : ''}`}
          >
            College Activities
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'jobPreferences' && (
          <JobPreferences 
            preferences={profile.jobPreferences}
            isEditing={isEditing}
            onUpdate={(updatedPreferences) => {
              setProfile({
                ...profile,
                jobPreferences: updatedPreferences
              });
            }}
          />
        )}
        
        {activeTab === 'experience' && (
          <Experience 
            experience={profile.experience}
            isEditing={isEditing}
            onUpdate={(updatedExperience) => {
              setProfile({
                ...profile,
                experience: updatedExperience
              });
            }}
          />
        )}
        
        {activeTab === 'activities' && (
          <Activities 
            activities={profile.activities}
            isEditing={isEditing}
            onUpdate={(updatedActivities) => {
              setProfile({
                ...profile,
                activities: updatedActivities
              });
            }}
          />
        )}
      </div>
    </div>
  );
};

export default StudentProfile; 