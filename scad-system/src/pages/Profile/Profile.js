import React from 'react';
import StudentProfile from '../../components/proStudent/StudentProfile';

const ProfilePage = () => {
  return (
    <div className="container">
     
     
      <StudentProfile defaultTab="experience" />
    </div>
  );
};

export default ProfilePage;