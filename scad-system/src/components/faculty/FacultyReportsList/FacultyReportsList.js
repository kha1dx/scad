import React, { useState } from 'react';
import { PageHeader, Grid, GridItem } from '../../../styles/components';
import { SpacePageContainer, GlassContainer, GlowingPageTitle } from '../../../styles/components/CompaniesList';
import { useNotifications } from '../../../contexts/NotificationContext';
import { scadOfficeReportsData } from '../../../data/mock/scadOffice/reportsData';

// Reuse the components from the ReportsList
import {
  ReportCardItem,
  EmptyStateComponent,
  SearchFilters,
  PaginationControls,
  NotificationComponent
} from '../../../components/scadOffice/ReportsList/components';
import FacultyReportDetailModal from './components/FacultyReportDetailModal';

// Note: We've removed the unused styled components that were previously here.
// These components were used in the renderFacultyModalContent function
// but are no longer needed since we're using the FacultyReportDetailModal component

const FacultyReportsList = () => {
  // State for reports data
  const [reports, setReports] = useState(() => {
    // Enhance the mock data with additional fields needed for faculty view
    return scadOfficeReportsData.map(report => ({
      ...report,
      studentId: report.studentId || `STU-${Math.floor(Math.random() * 10000)}`,
      studentGPA: report.studentGPA || (Math.random() * 1.5 + 2.5).toFixed(2),
      supervisor: report.supervisor || 'Dr. ' + ['Ahmed', 'Sarah', 'Mohamed', 'Layla', 'Omar'][Math.floor(Math.random() * 5)] + ' ' + ['Hassan', 'Ibrahim', 'Ali', 'Mahmoud', 'Nour'][Math.floor(Math.random() * 5)],
      internshipStartDate: report.internshipStartDate || new Date(2025, 0, Math.floor(Math.random() * 30) + 1).toISOString(),
      internshipEndDate: report.internshipEndDate || new Date(2025, 5, Math.floor(Math.random() * 30) + 1).toISOString(),
      evaluation: report.evaluation || {
        technical: Math.floor(Math.random() * 30) + 70,
        communication: Math.floor(Math.random() * 30) + 70,
        problemSolving: Math.floor(Math.random() * 30) + 70,
        teamwork: Math.floor(Math.random() * 30) + 70,
        overall: Math.floor(Math.random() * 30) + 70,
        strengths: 'Strong analytical skills and quick learner.',
        improvements: 'Could improve on time management and documentation.',
      }
    }));
  });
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

  // Note: We previously had a renderFacultyModalContent function here,
  // but it's no longer needed since we're using the FacultyReportDetailModal component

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
        <FacultyReportDetailModal 
          report={selectedReport}
          onClose={closeModal}
          onStatusChange={handleStatusChange}
          feedbackComment={feedbackComment}
          setFeedbackComment={setFeedbackComment}
          onSubmitFeedback={submitFeedback}
        />
      )}
      
      <NotificationComponent notification={notification} />
    </SpacePageContainer>
  );
};

export default FacultyReportsList;
