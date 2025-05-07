import React from 'react';
import StudentProfile from '../../components/proStudent/StudentProfile/StudentProfile';

const ProfilePage = () => {
  return (
    <div className="container">
      <h1>My Profile</h1>
      <p className="text-secondary" style={{ marginBottom: '2rem' }}>
        View and update your profile information, including previous internships, part-time jobs, and college activities.
      </p>
      <StudentProfile defaultTab="experience" />
    </div>
  );
};

export default ProfilePage;