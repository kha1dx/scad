import React, { useState } from 'react';
import styled from 'styled-components';
import { Container } from '../../../styles/components/Layout';
import { Card, CardHeader, CardBody, CardTitle } from '../../../styles/components/ModernCard';
import { Link } from 'react-router-dom';
import InternshipApplication from '../../../components/student/InternshipApplication/InternshipApplication';
import { suggestedInternships, applicationStatus } from '../../../data/mock/studentInternships';
import Notification from '../../../components/common/NotificationSystem/Notification';
import { 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalTitle, 
  ModalSection, 
  SectionTitle, 
  CloseButton, 
  ModalFooter 
} from '../../../styles/components/Modal';

const StudentDashboard = () => {
  // State for notifications
  const [notification, setNotification] = useState(null);
  // State for application modal
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  // State for selected internship
  const [selectedInternship, setSelectedInternship] = useState(null);
  // State for details modal
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  
  // Function to handle opening the application modal
  const handleOpenApplicationModal = (internship, e) => {
    e.preventDefault(); // Prevent default link behavior
    setSelectedInternship(internship);
    setShowApplicationModal(true);
  };

  // Function to handle closing the application modal
  const handleCloseApplicationModal = () => {
    setShowApplicationModal(false);
    setSelectedInternship(null);
  };

  // Function to handle viewing internship details
  const handleViewDetails = (internship, e) => {
    e.preventDefault();
    setSelectedInternship(internship);
    setShowDetailsModal(true);
  };

  // Function to handle closing the details modal
  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedInternship(null);
  };

  return (
    <div className="container">
      <h1>Student Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Find internships that match your interests and skills.</p>
      </div>
      <div className="card">
        <h3>Suggested Internships</h3>
        <p>Based on your interests and major.</p>
        {/* Placeholder for internship list */}
      </div>
    </div>
  );
};

export default StudentDashboard;