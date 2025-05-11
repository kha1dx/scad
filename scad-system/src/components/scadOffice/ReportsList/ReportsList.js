import React, { useState } from 'react';
import { PageHeader, Grid, GridItem } from '../../../styles/components';
import { SpacePageContainer, GlassContainer, GlowingPageTitle } from '../../../styles/components/CompaniesList';
import {
  ReportCardItem,
  ReportDetailModal,
  EmptyStateComponent,
  SearchFilters,
  PaginationControls,
  NotificationComponent
} from './components';

const ReportsList = () => {
  // Dummy data for reports with real images
  const initialReports = [
    {
      id: 'R-2025-001',
      title: 'Frontend Development Internship Report',
      studentName: 'Ahmed Mohamed',
      studentId: 'S-2025-001',
      studentMajor: 'Computer Science',
      company: 'Tech Solutions Inc.',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-04-15',
      status: 'pending',
      type: 'internship',
      supervisor: {
        name: 'Sarah Johnson',
        position: 'Senior Frontend Developer',
        email: 'sarah.j@techsolutions.com',
        phone: '+20 123 456 7890',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2025-01-15',
        endDate: '2025-04-15'
      },
      evaluationScore: 85,
      skills: ['React', 'JavaScript', 'CSS', 'UI/UX Design']
    },
    {
      id: 'R-2025-002',
      title: 'Data Analysis Project Report',
      studentName: 'Sara Ahmed',
      studentId: 'S-2025-002',
      studentMajor: 'Data Science',
      company: 'Data Insights Co.',
      companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-04-10',
      status: 'accepted',
      type: 'internship',
      supervisor: {
        name: 'Michael Chen',
        position: 'Lead Data Scientist',
        email: 'm.chen@datainsights.com',
        phone: '+20 123 456 7891',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2025-01-10',
        endDate: '2025-04-10'
      },
      evaluationScore: 92,
      skills: ['Python', 'SQL', 'Data Visualization', 'Machine Learning']
    },
    {
      id: 'R-2025-003',
      title: 'Mobile App Development Experience',
      studentName: 'Omar Ibrahim',
      studentId: 'S-2025-003',
      studentMajor: 'Computer Science',
      company: 'App Innovators',
      companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-04-05',
      status: 'flagged',
      type: 'internship',
      supervisor: {
        name: 'Alex Rodriguez',
        position: 'Mobile Development Manager',
        email: 'alex@appinnovators.com',
        phone: '+20 123 456 7892',
        image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2025-01-05',
        endDate: '2025-04-05'
      },
      evaluationScore: 75,
      skills: ['Flutter', 'Dart', 'Firebase', 'Git']
    },
    {
      id: 'R-2025-004',
      title: 'Marketing Internship Final Report',
      studentName: 'Nour Mahmoud',
      studentId: 'S-2025-004',
      studentMajor: 'Business Administration',
      company: 'Global Marketing',
      companyLogo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-04-01',
      status: 'rejected',
      type: 'internship',
      supervisor: {
        name: 'Emily Watson',
        position: 'Marketing Director',
        email: 'emily@globalmarketing.com',
        phone: '+20 123 456 7893',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2025-01-01',
        endDate: '2025-04-01'
      },
      evaluationScore: 65,
      skills: ['Digital Marketing', 'Social Media', 'Content Creation', 'SEO']
    },
    {
      id: 'R-2025-005',
      title: 'Software Engineering Practices',
      studentName: 'Youssef Ali',
      studentId: 'S-2025-005',
      studentMajor: 'Software Engineering',
      company: 'Software Solutions',
      companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-03-28',
      status: 'pending',
      type: 'internship',
      supervisor: {
        name: 'David Miller',
        position: 'CTO',
        email: 'david@softwaresolutions.com',
        phone: '+20 123 456 7894',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2024-12-28',
        endDate: '2025-03-28'
      },
      evaluationScore: 88,
      skills: ['Java', 'Spring Boot', 'Microservices', 'DevOps']
    },
    {
      id: 'R-2025-006',
      title: 'UX/UI Design Internship Report',
      studentName: 'Mariam Hassan',
      studentId: 'S-2025-006',
      studentMajor: 'Design',
      company: 'Design Studio',
      companyLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      studentImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      submissionDate: '2025-03-25',
      status: 'accepted',
      type: 'internship',
      supervisor: {
        name: 'Sophia Lee',
        position: 'Lead UX Designer',
        email: 'sophia@designstudio.com',
        phone: '+20 123 456 7895',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      internshipDates: {
        startDate: '2024-12-25',
        endDate: '2025-03-25'
      },
      evaluationScore: 95,
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research']
    }
  ];

  // State for reports data
  const [reports, setReports] = useState(initialReports);
  const [notification, setNotification] = useState(null);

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
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
    setFeedbackComment('');
  };

  // Function to handle report status change
  const handleStatusChange = (status) => {
    // Update the report status in our state
    const updatedReports = reports.map(report => {
      if (report.id === selectedReport.id) {
        return { ...report, status };
      }
      return report;
    });
    
    setReports(updatedReports);
    
    // Show notification based on status
    if (status === 'accepted') {
      showNotification(`Report "${selectedReport.title}" has been accepted.`, 'success');
    } else if (status === 'rejected') {
      showNotification(`Report "${selectedReport.title}" has been rejected.`, 'error');
    } else if (status === 'flagged') {
      showNotification(`Report "${selectedReport.title}" has been flagged for review.`, 'warning');
    }
    
    // In a real application, this would update the report status in the database
    console.log(`Changing status of report ${selectedReport.id} to ${status}`);
    
    // Close the modal
    closeModal();
  };

  // Function to submit feedback
  const submitFeedback = () => {
    if (!feedbackComment.trim()) {
      showNotification('Please enter feedback before submitting.', 'error');
      return;
    }
    
    // In a real application, this would save the feedback to the database
    console.log(`Submitting feedback for report ${selectedReport.id}: ${feedbackComment}`);
    
    showNotification('Feedback submitted successfully.', 'success');
    
    // Close the modal
    closeModal();
  };

  return (
    <SpacePageContainer>
      <GlassContainer>
        <PageHeader>
          <GlowingPageTitle>Submitted Reports</GlowingPageTitle>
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
        />
      )}
      
      <NotificationComponent notification={notification} />
    </SpacePageContainer>
  );
};

export default ReportsList;
