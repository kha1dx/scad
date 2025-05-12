import React, { useState } from 'react';
import { PageHeader, Grid, GridItem } from '../../../styles/components';
import { SpacePageContainer, GlassContainer, GlowingPageTitle } from '../../../styles/components/CompaniesList';
import { useNotifications } from '../../../contexts/NotificationContext';
import { scadOfficeReportsData } from '../../../data/mock/scadOffice/reportsData';
import styled from 'styled-components';

// Reuse the components from the ReportsList
import {
  ReportCardItem,
  ReportDetailModal,
  EmptyStateComponent,
  SearchFilters,
  PaginationControls,
  NotificationComponent
} from '../../../components/scadOffice/ReportsList/components';

// Faculty-specific styling
const FacultyActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ActionButton = styled.button`
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  border: none;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  &.accept {
    background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
    &:hover {
      background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    }
  }
  
  &.flag {
    background: linear-gradient(135deg, #facc15 0%, #eab308 100%);
    &:hover {
      background: linear-gradient(135deg, #eab308 0%, #ca8a04 100%);
    }
  }
  
  &.reject {
    background: linear-gradient(135deg, #f87171 0%, #ef4444 100%);
    &:hover {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    }
  }
`;

const ReportNotes = styled.textarea`
  width: 100%;
  padding: 1rem;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
  min-height: 120px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: rgba(99, 102, 241, 0.6);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const NoteLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
`;

const FacultyReportsList = () => {
  // State for reports data
  const [reports, setReports] = useState(scadOfficeReportsData);
  const [notification, setNotification] = useState(null);
  const { addNotification } = useNotifications();

  // Get unique majors for filter dropdown
  const uniqueMajors = [...new Set(reports.map(report => report.studentMajor))];

  // State for filters and pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [majorFilter, setMajorFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [reportsPerPage] = useState(5);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbackComment, setFeedbackComment] = useState('');

  // Function to show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
    
    // Also use the global notification system
    addNotification({
      title: type.charAt(0).toUpperCase() + type.slice(1),
      message,
      type
    });
  };

  // Filter reports based on search query, status filter, and major filter
  const filteredReports = reports.filter(report => {
    const matchesSearch = 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesMajor = majorFilter === 'all' || report.studentMajor === majorFilter;
    
    return matchesSearch && matchesStatus && matchesMajor;
  });

  // Pagination
  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = filteredReports.slice(indexOfFirstReport, indexOfLastReport);
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);

  // Functions for pagination
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Functions for report details modal
  const openReportDetails = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
    setFeedbackComment(''); // Reset feedback comment when opening a new report
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
    setFeedbackComment('');
  };

  // Faculty-specific function to handle report status change
  const handleStatusChange = (status) => {
    // Check if feedback is provided for flagged or rejected reports
    if ((status === 'flagged' || status === 'rejected') && !feedbackComment.trim()) {
      showNotification(`Please provide clarification comments before changing the status to ${status}.`, 'error');
      return;
    }
    
    // Create the feedback history entry
    const newFeedback = {
      id: Date.now(),
      date: new Date().toISOString(),
      comment: feedbackComment,
      status: status,
      reviewer: "Faculty Member", // In a real application, this would be the current user's name
    };
    
    // Update the report status and feedback in our state
    const updatedReports = reports.map(report => {
      if (report.id === selectedReport.id) {
        // Prepare feedback history - either create a new array or add to existing one
        const feedbackHistory = report.feedbackHistory 
          ? [...report.feedbackHistory, newFeedback] 
          : [newFeedback];
        
        // Add clarification comments for flagged or rejected reports
        const clarificationComments = (status === 'flagged' || status === 'rejected')
          ? (report.clarificationComments || []).concat({
              id: Date.now(),
              author: "Faculty Reviewer",
              authorRole: "Faculty Member",
              date: new Date().toISOString(),
              comment: feedbackComment,
              status: status
            })
          : report.clarificationComments;
        
        // Return updated report with new status and feedback
        return { 
          ...report, 
          status, 
          feedbackHistory,
          clarificationComments,
          // If the report was under appeal and is now accepted, remove the appeal status
          ...(status === 'accepted' && report.status === 'under_appeal' ? { appealMessage: null, appealDate: null } : {})
        };
      }
      return report;
    });
    
    setReports(updatedReports);
    
    // Show notification based on status
    if (status === 'accepted') {
      showNotification(`Report "${selectedReport.title}" has been accepted.`, 'success');
    } else if (status === 'rejected') {
      showNotification(`Report "${selectedReport.title}" has been rejected with clarification comments.`, 'error');
    } else if (status === 'flagged') {
      showNotification(`Report "${selectedReport.title}" has been flagged for review with clarification comments.`, 'warning');
    }
    
    // In a real application, this would update the report status in the database
    console.log(`Changing status of report ${selectedReport.id} to ${status} with feedback: ${feedbackComment}`);
    
    // Close the modal
    closeModal();
  };

  // Function to submit feedback without changing status
  const submitFeedback = () => {
    if (!feedbackComment.trim()) {
      showNotification('Please enter feedback before submitting.', 'error');
      return;
    }
    
    // Create the feedback history entry
    const newFeedback = {
      id: Date.now(),
      date: new Date().toISOString(),
      comment: feedbackComment,
      status: selectedReport.status, // Keep the existing status
      reviewer: "Faculty Member" // In a real application, this would be the current user's name
    };
    
    // Update the report feedback in our state
    const updatedReports = reports.map(report => {
      if (report.id === selectedReport.id) {
        // Prepare feedback history - either create a new array or add to existing one
        const feedbackHistory = report.feedbackHistory 
          ? [...report.feedbackHistory, newFeedback] 
          : [newFeedback];
        
        return { ...report, feedbackHistory };
      }
      return report;
    });
    
    setReports(updatedReports);
    
    // In a real application, this would save the feedback to the database
    console.log(`Submitting feedback for report ${selectedReport.id}: ${feedbackComment}`);
    
    showNotification('Feedback submitted successfully.', 'success');
    
    // Close the modal
    closeModal();
  };

  // Custom modal content for faculty
  const renderFacultyModalContent = () => {
    if (!selectedReport) return null;
    
    return (
      <>
        <NoteLabel htmlFor="feedbackComment">Faculty Notes & Feedback</NoteLabel>
        <ReportNotes
          id="feedbackComment"
          placeholder="Enter your feedback, clarifications, or review notes here..."
          value={feedbackComment}
          onChange={(e) => setFeedbackComment(e.target.value)}
        />
        
        <FacultyActions>
          <ActionButton 
            className="accept"
            onClick={() => handleStatusChange('accepted')}
          >
            Accept Report
          </ActionButton>
          
          <ActionButton 
            className="flag"
            onClick={() => handleStatusChange('flagged')}
          >
            Flag for Review
          </ActionButton>
          
          <ActionButton 
            className="reject"
            onClick={() => handleStatusChange('rejected')}
          >
            Reject Report
          </ActionButton>
        </FacultyActions>
      </>
    );
  };

  return (
    <SpacePageContainer>
      <GlassContainer>
        <PageHeader>
          <GlowingPageTitle>Internship Reports</GlowingPageTitle>
        </PageHeader>
        
        <SearchFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          majorFilter={majorFilter}
          setMajorFilter={setMajorFilter}
          uniqueMajors={uniqueMajors}
        />
        
        <Grid columns={1}>
          {currentReports.length > 0 ? (
            currentReports.map(report => (
              <GridItem key={report.id}>
                <ReportCardItem 
                  report={report} 
                  onClick={() => openReportDetails(report)} 
                />
              </GridItem>
            ))
          ) : (
            <GridItem>
              <EmptyStateComponent />
            </GridItem>
          )}
        </Grid>
        
        <PaginationControls 
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
          nextPage={nextPage}
          prevPage={prevPage}
        />
      </GlassContainer>
      
      {isModalOpen && selectedReport && (
        <ReportDetailModal 
          report={selectedReport}
          onClose={closeModal}
          onStatusChange={handleStatusChange}
          feedbackComment={feedbackComment}
          setFeedbackComment={setFeedbackComment}
          onSubmitFeedback={submitFeedback}
          renderCustomContent={renderFacultyModalContent}
          // This flag indicates we're in faculty view to the modal
          isFacultyView={true}
        />
      )}
      
      <NotificationComponent notification={notification} />
    </SpacePageContainer>
  );
};

export default FacultyReportsList;
