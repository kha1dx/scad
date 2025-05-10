import React from 'react';
import { PageHeader, PageTitle } from '../../../../../styles/components';
import './styles.css';

const ProfileHeader = ({ profile, isEditing, onEditToggle }) => {
  const completedInternships = profile.experience.filter(exp => {
    if (exp.type !== 'internship' || !exp.startDate || !exp.endDate) return false;
    const start = new Date(exp.startDate);
    const end = new Date(exp.endDate);
    const durationMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    return durationMonths >= 3;
  });

  return (
    <div className="profile-header">
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <PageHeader>
            <PageTitle>My Profile</PageTitle>
          </PageHeader>
          <button
            className="btn-primary"
            onClick={onEditToggle}
          >
            {isEditing ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="card profile-info">
        <div className="profile-info-content">
          <div className="profile-image-container">
            <img 
              src={profile.personalInfo.profileImage} 
              alt="Profile"
              className="profile-image"
            />
          </div>
          <div className="profile-details">
            <h2>{profile.personalInfo.name}</h2>
            {window.location.pathname.includes('/pro/') && completedInternships.length > 0 && (
              <span className="pro-badge">PRO</span>
            )}
            <p className="academic-info">
              {profile.academicInfo.major}
              {profile.academicInfo.minors?.length > 0 && ` (${profile.academicInfo.minors.join(', ')})`}
              {profile.academicInfo.concentrations?.length > 0 && ` (${profile.academicInfo.concentrations.join(', ')})`}
              {` • ${profile.academicInfo.university}`}
            </p>
            <p><strong>Email:</strong> {profile.personalInfo.email}</p>
            <p><strong>Phone:</strong> {profile.personalInfo.phoneNumber}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader; 