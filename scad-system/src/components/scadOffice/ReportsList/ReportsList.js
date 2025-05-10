import React, { useState } from 'react';
import { 
  Card, 
  CardBody, 
  Container, 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  FormSelect, 
  FormGroup, 
  FormInput, 
  Button, 
  StatusBadge, 
  Tag, 
  Grid,
  GridItem,
  Flex,
  Divider
} from '../../../styles/components';
import styled, { keyframes } from 'styled-components';

// Space-themed animation keyframes
const glowPulse = keyframes`
  0% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.3), inset 0 0 5px rgba(99, 102, 241, 0.1); }
  50% { box-shadow: 0 0 15px rgba(99, 102, 241, 0.5), inset 0 0 8px rgba(99, 102, 241, 0.2); }
  100% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.3), inset 0 0 5px rgba(99, 102, 241, 0.1); }
`;

const floatAnimation = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0); }
`;

// Enhanced Page Container with space background
const SpacePageContainer = styled(PageContainer)`
  background: transparent;
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    opacity: 0.15;
    background-image: 
      radial-gradient(2px 2px at 40px 60px, rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 100px 150px, rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 200px 80px, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 300px 250px, rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 400px 100px, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 500px 200px, rgba(255, 255, 255, 0.7), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 50px 300px, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 250px 350px, rgba(255, 255, 255, 0.7), rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 550px 350px, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0));
  }
`;

// Space-themed container
const GlassContainer = styled(Container)`
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  background: rgba(15, 23, 42, 0.25);
  border-radius: 16px;
  border: 1px solid rgba(99, 102, 241, 0.15);
  padding: 1.5rem;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
`;

// Glowing page title
const GlowingPageTitle = styled(PageTitle)`
  color: #fff;
  text-shadow: 0 0 10px rgba(99, 102, 241, 0.7);
  position: relative;
  margin-bottom: 1.5rem;
  font-weight: 700;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 100px;
    height: 3px;
    background: linear-gradient(90deg, rgba(99, 102, 241, 0.8), rgba(124, 58, 237, 0.8));
    border-radius: 3px;
    animation: ${glowPulse} 3s ease-in-out infinite;
  }
`;

// Styled components specific to this component
const TableContainer = styled.div`
  overflow-x: auto;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
`;

const TableHead = styled.thead`
  background: linear-gradient(90deg, rgba(79, 70, 229, 0.2) 0%, rgba(99, 102, 241, 0.1) 100%);
  
  th {
    padding: 1.2rem 1rem;
    text-align: left;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.95);
    border-bottom: 1px solid rgba(99, 102, 241, 0.2);
    position: relative;
    
    &:after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, 
        rgba(99, 102, 241, 0.5), 
        rgba(124, 58, 237, 0.5)
      );
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s ease;
    }
    
    &:hover:after {
      transform: scaleX(1);
    }
  }
`;

const TableBody = styled.tbody`
  tr {
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(99, 102, 241, 0.08);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    &:not(:last-child) {
      border-bottom: 1px solid rgba(99, 102, 241, 0.1);
    }
  }
  
  td {
    padding: 1.2rem 1rem;
    color: rgba(255, 255, 255, 0.9);
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding: 0.5rem;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 10px;
  border: 1px solid rgba(99, 102, 241, 0.15);
  display: inline-flex;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
`;

const PageButton = styled.button`
  padding: 0.6rem 1rem;
  background: ${props => props.active ? 'rgba(79, 70, 229, 0.8)' : 'rgba(15, 23, 42, 0.6)'};
  color: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.8)'};
  border: 1px solid ${props => props.active ? 'rgba(99, 102, 241, 0.5)' : 'rgba(99, 102, 241, 0.2)'};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  
  &:hover {
    background: ${props => props.active ? 'rgba(79, 70, 229, 0.9)' : 'rgba(99, 102, 241, 0.3)'};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ReportModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1100;
`;

const ModalCard = styled(Card)`
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), 
              0 0 20px rgba(99, 102, 241, 0.2);
  
  animation: ${floatAnimation} 4s infinite ease-in-out;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
  
  h2 {
    margin: 0;
    color: #fff;
    text-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
  }
`;

const CloseButton = styled.button`
  background: rgba(99, 102, 241, 0.2);
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(99, 102, 241, 0.3);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
    transform: translateY(-2px);
  }
`;

const SearchInput = styled(FormInput)`
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    background: rgba(15, 23, 42, 0.6);
    border: 1px solid rgba(99, 102, 241, 0.6);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
    outline: none;
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const StatusFilter = styled(FormSelect)`
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    background: rgba(15, 23, 42, 0.6);
    border: 1px solid rgba(99, 102, 241, 0.6);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
    outline: none;
  }
  
  option {
    background: rgba(15, 23, 42, 0.95);
    color: rgba(255, 255, 255, 0.9);
  }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1rem;
  border: 1px solid rgba(99, 102, 241, 0.15);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ActionButton = styled(Button)`
  background: rgba(79, 70, 229, 0.7);
  color: white;
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  padding: 0.6rem 1rem;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  
  &:hover {
    background: rgba(79, 70, 229, 0.9);
    transform: translateY(-2px);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
  }
  
  &:active {
    transform: translateY(0);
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

// Student Card component for empty state
const StudentCard = styled(Card)`
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

// Enhanced Status Badge for space theme
const SpaceStatusBadge = styled(StatusBadge)`
  padding: 0.35rem 0.8rem;
  border-radius: 6px;
  font-weight: 600;
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
`;

// Enhanced Tag component
const SpaceTag = styled(Tag)`
  background: rgba(99, 102, 241, 0.15);
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 6px;
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(99, 102, 241, 0.25);
    box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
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
    <SpacePageContainer>
      <GlassContainer>
        <PageHeader>
          <GlowingPageTitle>Submitted Reports</GlowingPageTitle>
        </PageHeader>
        
        <FilterBar>
          <FormGroup style={{ flex: 2 }}>
            <SearchInput 
              type="text" 
              placeholder="Search by title, student name, or company..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </FormGroup>
          
          <FormGroup style={{ flex: 1 }}>
            <StatusFilter
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="flagged">Flagged</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </StatusFilter>
          </FormGroup>
          
          <FormGroup style={{ flex: 1 }}>
            <StatusFilter
              value={majorFilter}
              onChange={(e) => setMajorFilter(e.target.value)}
            >
              <option value="all">All Majors</option>
              {uniqueMajors.map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </StatusFilter>
          </FormGroup>
        </FilterBar>
        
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
                          <div style={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.95)' }}>{report.studentName}</div>
                          <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.6)' }}>{report.studentId}</div>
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
                      <ActionButton 
                        size="small" 
                        onClick={() => openReportDetails(report)}
                      >
                        View
                      </ActionButton>
                    </td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <StudentCard>
            <CardBody>
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3 style={{ color: 'rgba(255, 255, 255, 0.9)', textShadow: '0 0 8px rgba(99, 102, 241, 0.4)' }}>No reports found</h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Try adjusting your search filters</p>
              </div>
            </CardBody>
          </StudentCard>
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
      </GlassContainer>
      
      {isModalOpen && selectedReport && (
        <ReportModal>
          <ModalCard>
            <ModalHeader>
              <h2>{selectedReport.title}</h2>
              <CloseButton onClick={closeModal}>Close</CloseButton>
            </ModalHeader>
            <CardBody>
              <Flex alignItems="center" gap="1rem" marginBottom="1.5rem">
                <StudentAvatar style={{ width: '60px', height: '60px' }}>
                  <img src={selectedReport.studentImage} alt={selectedReport.studentName} />
                </StudentAvatar>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>{selectedReport.studentName}</h3>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.7)' }}>{selectedReport.studentId} • {selectedReport.studentMajor}</p>
                </div>
              </Flex>
              
              <Grid columns={2} mobileColumns={1}>
                <GridItem>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Report ID:</strong> 
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{selectedReport.id}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Company:</strong> 
                    <Flex alignItems="center" gap="0.5rem" display="inline-flex">
                      <CompanyLogo>
                        <img src={selectedReport.companyLogo} alt={selectedReport.company} />
                      </CompanyLogo>
                      <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{selectedReport.company}</span>
                    </Flex>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Type:</strong> 
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{selectedReport.type.charAt(0).toUpperCase() + selectedReport.type.slice(1)} Report</span>
                  </div>
                </GridItem>
                <GridItem>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Submission:</strong> 
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{new Date(selectedReport.submissionDate).toLocaleDateString()}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Internship:</strong> 
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{new Date(selectedReport.internshipDates.startDate).toLocaleDateString()} to {new Date(selectedReport.internshipDates.endDate).toLocaleDateString()}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'inline-block', minWidth: '150px', color: 'rgba(255, 255, 255, 0.7)' }}>Status:</strong> 
                    <SpaceStatusBadge status={selectedReport.status}>
                      {selectedReport.status.charAt(0).toUpperCase() + selectedReport.status.slice(1)}
                    </SpaceStatusBadge>
                  </div>
                </GridItem>
              </Grid>
              
              <Divider style={{ margin: '1.5rem 0', background: 'rgba(99, 102, 241, 0.2)' }} />
              
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Company Supervisor</h3>
              <div style={{ 
                background: 'rgba(15, 23, 42, 0.5)',
                borderRadius: '12px',
                padding: '1.2rem',
                marginBottom: '1.5rem',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
              }}>
                <Flex alignItems="center" gap="1rem" marginBottom="1rem">
                  <StudentAvatar>
                    <img src={selectedReport.supervisor.image} alt={selectedReport.supervisor.name} />
                  </StudentAvatar>
                  <div>
                    <h4 style={{ margin: '0 0 0.25rem 0', color: '#fff' }}>{selectedReport.supervisor.name}</h4>
                    <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.7)' }}>{selectedReport.supervisor.position}</p>
                  </div>
                </Flex>
                <Grid columns={2} mobileColumns={1}>
                  <GridItem>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <strong style={{ display: 'inline-block', minWidth: '80px', color: 'rgba(255, 255, 255, 0.7)' }}>Email:</strong> 
                      <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{selectedReport.supervisor.email}</span>
                    </div>
                  </GridItem>
                  <GridItem>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <strong style={{ display: 'inline-block', minWidth: '80px', color: 'rgba(255, 255, 255, 0.7)' }}>Phone:</strong> 
                      <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{selectedReport.supervisor.phone}</span>
                    </div>
                  </GridItem>
                </Grid>
              </div>
              
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Evaluation Summary</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.2rem' }}>
                <strong style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Overall Score:</strong> {selectedReport.evaluationScore}/100
              </p>
              
              <h4 style={{ color: '#fff', marginBottom: '0.8rem' }}>Skills Demonstrated</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {selectedReport.skills.map((skill, index) => (
                  <SpaceTag key={index}>{skill}</SpaceTag>
                ))}
              </div>
              
              <Divider style={{ margin: '1.5rem 0', background: 'rgba(99, 102, 241, 0.2)' }} />
              
              <div style={{ marginTop: '1rem' }}>
                <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Report Content</h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                  This is a placeholder for the report content. In a real application, the actual report content would be displayed here.
                </p>
                
                <div style={{ marginTop: '1.5rem' }}>
                  <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Change Status</h3>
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
                  <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Feedback</h3>
                  <CommentTextarea
                    placeholder="Enter your feedback or comments here..."
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                  />
                  <ActionButton 
                    onClick={submitFeedback}
                  >
                    Submit Feedback
                  </ActionButton>
                </CommentSection>
              </div>
            </CardBody>
          </ModalCard>
        </ReportModal>
      )}
      
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '1rem',
          borderRadius: '8px',
          background: notification.type === 'success' 
            ? 'rgba(16, 185, 129, 0.9)' 
            : notification.type === 'error'
              ? 'rgba(239, 68, 68, 0.9)'
              : 'rgba(245, 158, 11, 0.9)',
          color: 'white',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${notification.type === 'success' 
            ? 'rgba(16, 185, 129, 0.5)' 
            : notification.type === 'error'
              ? 'rgba(239, 68, 68, 0.5)'
              : 'rgba(245, 158, 11, 0.5)'}`,
          zIndex: 1100,
          maxWidth: '350px',
        }}>
          {notification.message}
        </div>
      )}
    </SpacePageContainer>
  );
};

export default ReportsList;