import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter, 
  CardTitle, 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  FormSelect, 
  FormGroup, 
  FormLabel, 
  FormInput, 
  Button, 
  StatusBadge, 
  Tag, 
  TagGroup,
  Grid,
  GridItem,
  Flex,
  Divider
} from '../../../styles/components';
import styled from 'styled-components';

// Styled components specific to this component
const SearchContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const TableContainer = styled.div`
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background-color: ${props => props.theme.colors.primaryLight};
  
  th {
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    color: ${props => props.theme.colors.primary};
    border-bottom: 1px solid ${props => props.theme.colors.divider};
  }
`;

const TableBody = styled.tbody`
  tr {
    &:hover {
      background-color: rgba(0, 0, 0, 0.02);
    }
    
    &:not(:last-child) {
      border-bottom: 1px solid ${props => props.theme.colors.divider};
    }
  }
  
  td {
    padding: 1rem;
    color: ${props => props.theme.colors.textPrimary};
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
`;

const PageButton = styled.button`
  padding: 0.5rem 0.8rem;
  background-color: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.primary};
  border: 1px solid ${props => props.theme.colors.primary};
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.active ? props.theme.colors.primaryDark : props.theme.colors.primaryLight};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ReportModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 12px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: transparent;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1.5rem;
  cursor: pointer;
  
  &:hover {
    color: ${props => props.theme.colors.textPrimary};
  }
`;

const StatusButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
`;

const StatusButton = styled(Button)`
  padding: 0.4rem 0.8rem;
  font-size: 0.8rem;
`;

const CommentSection = styled.div`
  margin-top: 1.5rem;
  border-top: 1px solid ${props => props.theme.colors.divider};
  padding-top: 1.5rem;
`;

const CommentTextarea = styled.textarea`
  width: 100%;
  background-color: white;
  border: 1px solid ${props => props.theme.colors.divider};
  border-radius: 8px;
  padding: 1rem;
  color: ${props => props.theme.colors.textPrimary};
  font-size: 0.9rem;
  min-height: 100px;
  margin-bottom: 1rem;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px ${props => props.theme.colors.primaryLight};
  }
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const DetailItem = styled.div`
  margin-bottom: 1rem;
  
  strong {
    display: inline-block;
    min-width: 150px;
    color: ${props => props.theme.colors.textSecondary};
  }
`;

const SupervisorCard = styled.div`
  background-color: ${props => props.theme.colors.primaryLight};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

const NotificationToast = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 1rem;
  border-radius: 8px;
  background-color: ${props => props.type === 'success' 
    ? props.theme.colors.success 
    : props.type === 'error' 
      ? props.theme.colors.error 
      : props.theme.colors.primary};
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1100;
  max-width: 350px;
  animation: slideIn 0.3s ease-out forwards;
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

const StudentAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background-color: ${props => props.theme.colors.primaryLight};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const CompanyLogo = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
  background-color: ${props => props.theme.colors.primaryLight};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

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

  // Function to get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <StatusBadge status="pending">Pending</StatusBadge>;
      case 'flagged':
        return <StatusBadge status="warning">Flagged</StatusBadge>;
      case 'accepted':
        return <StatusBadge status="accepted">Accepted</StatusBadge>;
      case 'rejected':
        return <StatusBadge status="rejected">Rejected</StatusBadge>;
      default:
        return <StatusBadge>Unknown</StatusBadge>;
    }
  };

  return (
    <PageContainer>
      <Container>
        <PageHeader>
          <PageTitle>Submitted Reports</PageTitle>
        </PageHeader>
        
        <Card>
          <CardBody>
            <FilterGroup>
              <FormGroup style={{ flex: 2 }}>
                <FormLabel>Search</FormLabel>
                <FormInput 
                  type="text" 
                  placeholder="Search by title, student name, or company..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </FormGroup>
              
              <FormGroup style={{ flex: 1 }}>
                <FormLabel>Status</FormLabel>
                <FormSelect
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="flagged">Flagged</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </FormSelect>
              </FormGroup>
              
              <FormGroup style={{ flex: 1 }}>
                <FormLabel>Major</FormLabel>
                <FormSelect
                  value={majorFilter}
                  onChange={(e) => setMajorFilter(e.target.value)}
                >
                  <option value="all">All Majors</option>
                  {uniqueMajors.map(major => (
                    <option key={major} value={major}>{major}</option>
                  ))}
                </FormSelect>
              </FormGroup>
            </FilterGroup>
            
            {currentReports.length > 0 ? (
              <TableContainer>
                <Table>
                  <TableHead>
                    <tr>
                      <th>Student</th>
                      <th>Title</th>
                      <th>Company</th>
                      <th>Major</th>
                      <th>Submission Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </TableHead>
                  <TableBody>
                    {currentReports.map(report => (
                      <tr key={report.id}>
                        <td>
                          <Flex alignItems="center" gap="0.5rem">
                            <StudentAvatar>
                              <img src={report.studentImage} alt={report.studentName} />
                            </StudentAvatar>
                            <div>
                              <div style={{ fontWeight: 500 }}>{report.studentName}</div>
                              <div style={{ fontSize: '0.8rem', color: '#666' }}>{report.studentId}</div>
                            </div>
                          </Flex>
                        </td>
                        <td>{report.title}</td>
                        <td>
                          <Flex alignItems="center" gap="0.5rem">
                            <CompanyLogo>
                              <img src={report.companyLogo} alt={report.company} />
                            </CompanyLogo>
                            <span>{report.company}</span>
                          </Flex>
                        </td>
                        <td>{report.studentMajor}</td>
                        <td>{new Date(report.submissionDate).toLocaleDateString()}</td>
                        <td>{getStatusBadge(report.status)}</td>
                        <td>
                          <Button 
                            variant="primary" 
                            size="small" 
                            onClick={() => openReportDetails(report)}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3>No reports found</h3>
                <p>Try adjusting your search filters</p>
              </div>
            )}
            
            {totalPages > 1 && (
              <Pagination>
                <PageButton 
                  onClick={prevPage} 
                  disabled={currentPage === 1}
                >
                  &laquo;
                </PageButton>
                
                {[...Array(totalPages).keys()].map(number => (
                  <PageButton
                    key={number + 1}
                    active={currentPage === number + 1}
                    onClick={() => paginate(number + 1)}
                  >
                    {number + 1}
                  </PageButton>
                ))}
                
                <PageButton 
                  onClick={nextPage} 
                  disabled={currentPage === totalPages}
                >
                  &raquo;
                </PageButton>
              </Pagination>
            )}
          </CardBody>
        </Card>
      </Container>
      
      {isModalOpen && selectedReport && (
        <ReportModal>
          <ModalContent>
            <CloseButton onClick={closeModal}>&times;</CloseButton>
            
            <h2 style={{ marginBottom: '1rem' }}>{selectedReport.title}</h2>
            
            <Flex alignItems="center" gap="1rem" marginBottom="1.5rem">
              <StudentAvatar style={{ width: '60px', height: '60px' }}>
                <img src={selectedReport.studentImage} alt={selectedReport.studentName} />
              </StudentAvatar>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{selectedReport.studentName}</h3>
                <p style={{ margin: 0, color: '#666' }}>{selectedReport.studentId} • {selectedReport.studentMajor}</p>
              </div>
            </Flex>
            
            <Grid columns={2} mobileColumns={1}>
              <GridItem>
                <DetailItem>
                  <strong>Report ID:</strong> {selectedReport.id}
                </DetailItem>
                <DetailItem>
                  <Flex alignItems="center" gap="0.5rem">
                    <strong>Company:</strong> 
                    <CompanyLogo>
                      <img src={selectedReport.companyLogo} alt={selectedReport.company} />
                    </CompanyLogo>
                    {selectedReport.company}
                  </Flex>
                </DetailItem>
                <DetailItem>
                  <strong>Type:</strong> {selectedReport.type.charAt(0).toUpperCase() + selectedReport.type.slice(1)} Report
                </DetailItem>
              </GridItem>
              <GridItem>
                <DetailItem>
                  <strong>Submission Date:</strong> {new Date(selectedReport.submissionDate).toLocaleDateString()}
                </DetailItem>
                <DetailItem>
                  <strong>Internship Period:</strong> {new Date(selectedReport.internshipDates.startDate).toLocaleDateString()} to {new Date(selectedReport.internshipDates.endDate).toLocaleDateString()}
                </DetailItem>
                <DetailItem>
                  <strong>Current Status:</strong> {getStatusBadge(selectedReport.status)}
                </DetailItem>
              </GridItem>
            </Grid>
            
            <Divider margin="1.5rem 0" />
            
            <h3>Company Supervisor</h3>
            <SupervisorCard>
              <Flex alignItems="center" gap="1rem" marginBottom="1rem">
                <StudentAvatar>
                  <img src={selectedReport.supervisor.image} alt={selectedReport.supervisor.name} />
                </StudentAvatar>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{selectedReport.supervisor.name}</h4>
                  <p style={{ margin: 0, color: '#666' }}>{selectedReport.supervisor.position}</p>
                </div>
              </Flex>
              <Grid columns={2} mobileColumns={1}>
                <GridItem>
                  <DetailItem>
                    <strong>Email:</strong> {selectedReport.supervisor.email}
                  </DetailItem>
                </GridItem>
                <GridItem>
                  <DetailItem>
                    <strong>Phone:</strong> {selectedReport.supervisor.phone}
                  </DetailItem>
                </GridItem>
              </Grid>
            </SupervisorCard>
            
            <h3>Evaluation Summary</h3>
            <p>
              <strong>Overall Score:</strong> {selectedReport.evaluationScore}/100
            </p>
            
            <h4>Skills Demonstrated</h4>
            <TagGroup>
              {selectedReport.skills.map((skill, index) => (
                <Tag key={index}>{skill}</Tag>
              ))}
            </TagGroup>
            
            <Divider margin="1.5rem 0" />
            
            <div style={{ marginTop: '1rem' }}>
              <h3>Report Content</h3>
              <p style={{ marginTop: '0.5rem' }}>
                This is a placeholder for the report content. In a real application, the actual report content would be displayed here.
              </p>
              
              <div style={{ marginTop: '1.5rem' }}>
                <h3>Change Status</h3>
                <StatusButtonGroup>
                  <StatusButton 
                    variant={selectedReport.status === 'accepted' ? 'accent' : 'outline'}
                    onClick={() => handleStatusChange('accepted')}
                  >
                    Accept
                  </StatusButton>
                  <StatusButton 
                    variant={selectedReport.status === 'flagged' ? 'warning' : 'outline'}
                    onClick={() => handleStatusChange('flagged')}
                  >
                    Flag
                  </StatusButton>
                  <StatusButton 
                    variant={selectedReport.status === 'rejected' ? 'danger' : 'outline'}
                    onClick={() => handleStatusChange('rejected')}
                  >
                    Reject
                  </StatusButton>
                </StatusButtonGroup>
              </div>
              
              <CommentSection>
                <h3>Feedback</h3>
                <CommentTextarea
                  placeholder="Enter your feedback or comments here..."
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                />
                <Button 
                  variant="primary"
                  onClick={submitFeedback}
                >
                  Submit Feedback
                </Button>
              </CommentSection>
            </div>
          </ModalContent>
        </ReportModal>
      )}
      
      {notification && (
        <NotificationToast type={notification.type}>
          {notification.message}
        </NotificationToast>
      )}
    </PageContainer>
  );
};

export default ReportsList;