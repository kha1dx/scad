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

const CompanyModal = styled.div`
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
  z-index: 1200;
`;

const ModalCard = styled(Card)`
  width: 90%;
  max-width: 800px;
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

const CompanyLogo = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(99, 102, 241, 0.3);
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
  }
`;

const DetailItem = styled.div`
  margin-bottom: 1rem;
  
  strong {
    display: inline-block;
    min-width: 150px;
    color: rgba(255, 255, 255, 0.7);
  }
  
  span {
    color: rgba(255, 255, 255, 0.9);
  }
`;

const DocumentCard = styled.div`
  background: rgba(15, 23, 42, 0.5);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    background: rgba(15, 23, 42, 0.6);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    border-color: rgba(99, 102, 241, 0.4);
  }
`;

const DocumentIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.8), rgba(79, 70, 229, 0.8));
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
  animation: ${glowPulse} 3s infinite ease-in-out;
`;

const Notification = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 1rem;
  border-radius: 8px;
  background: ${props => props.type === 'success' 
    ? 'rgba(16, 185, 129, 0.9)' 
    : props.type === 'error'
      ? 'rgba(239, 68, 68, 0.9)'
      : 'rgba(79, 70, 229, 0.9)'};
  color: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid ${props => props.type === 'success' 
    ? 'rgba(16, 185, 129, 0.5)' 
    : props.type === 'error'
      ? 'rgba(239, 68, 68, 0.5)'
      : 'rgba(79, 70, 229, 0.5)'};
  z-index: 1300;
  max-width: 350px;
  animation: ${floatAnimation} 3s infinite ease-in-out;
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

const CompanyCard = styled(Card)`
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  
  &:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow: 0 8px 25px rgba(99, 102, 241, 0.25);
  }
`;

const CompaniesList = ({ onViewCompany }) => {
  // Dummy data for companies
  const initialCompanies = [
    {
      id: 'C-2025-001',
      name: 'Tech Solutions Inc.',
      industry: 'Information Technology',
      size: 'Medium',
      email: 'hr@techsolutions.com',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'pending',
      applicationDate: '2025-04-15',
      documents: [
        { name: 'Business License', type: 'PDF', size: '2.4 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.8 MB' }
      ],
      description: 'Tech Solutions Inc. is a leading IT services provider specializing in custom software development, cloud solutions, and digital transformation.'
    },
    {
      id: 'C-2025-002',
      name: 'Data Insights Co.',
      industry: 'Data Analytics',
      size: 'Small',
      email: 'contact@datainsights.com',
      logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'approved',
      applicationDate: '2025-04-10',
      documents: [
        { name: 'Business License', type: 'PDF', size: '1.9 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.5 MB' }
      ],
      description: 'Data Insights Co. helps businesses leverage their data through advanced analytics, machine learning, and data visualization solutions.'
    },
    {
      id: 'C-2025-003',
      name: 'App Innovators',
      industry: 'Mobile Development',
      size: 'Small',
      email: 'info@appinnovators.com',
      logo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'rejected',
      applicationDate: '2025-04-05',
      documents: [
        { name: 'Business License', type: 'PDF', size: '2.1 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.7 MB' }
      ],
      description: 'App Innovators specializes in developing cutting-edge mobile applications for iOS and Android platforms with a focus on user experience and performance.'
    },
    {
      id: 'C-2025-004',
      name: 'Global Marketing',
      industry: 'Marketing',
      size: 'Large',
      email: 'careers@globalmarketing.com',
      logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'pending',
      applicationDate: '2025-04-01',
      documents: [
        { name: 'Business License', type: 'PDF', size: '2.3 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.6 MB' }
      ],
      description: 'Global Marketing offers comprehensive marketing services including digital marketing, brand strategy, social media management, and content creation.'
    },
    {
      id: 'C-2025-005',
      name: 'Software Solutions',
      industry: 'Software Development',
      size: 'Medium',
      email: 'jobs@softwaresolutions.com',
      logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'approved',
      applicationDate: '2025-03-28',
      documents: [
        { name: 'Business License', type: 'PDF', size: '2.2 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.9 MB' }
      ],
      description: 'Software Solutions delivers enterprise-grade software solutions with a focus on scalability, security, and performance for businesses of all sizes.'
    },
    {
      id: 'C-2025-006',
      name: 'Design Studio',
      industry: 'Design',
      size: 'Small',
      email: 'hello@designstudio.com',
      logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      status: 'pending',
      applicationDate: '2025-03-25',
      documents: [
        { name: 'Business License', type: 'PDF', size: '2.0 MB' },
        { name: 'Tax Registration', type: 'PDF', size: '1.4 MB' }
      ],
      description: 'Design Studio is a creative agency specializing in UI/UX design, branding, and visual identity for digital products and services.'
    }
  ];

  // State for companies data
  const [companies, setCompanies] = useState(initialCompanies);

  // Get unique industries for filter dropdown
  const uniqueIndustries = [...new Set(companies.map(company => company.industry))];

  // State for filters and pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [companiesPerPage] = useState(5);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // Filter companies based on search query, industry filter, and status filter
  const filteredCompanies = companies.filter(company => {
    const matchesSearch = 
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = industryFilter === 'all' || company.industry === industryFilter;
    const matchesStatus = statusFilter === 'all' || company.status === statusFilter;
    
    return matchesSearch && matchesIndustry && matchesStatus;
  });

  // Pagination
  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(indexOfFirstCompany, indexOfLastCompany);
  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  // Functions for pagination
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Functions for company details modal
  const openCompanyDetails = (company) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCompany(null);
  };

  // Function to show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Function to handle company application status change
  const handleStatusChange = (status) => {
    // Update the company status in our state
    const updatedCompanies = companies.map(company => {
      if (company.id === selectedCompany.id) {
        return { ...company, status };
      }
      return company;
    });
    
    setCompanies(updatedCompanies);
    
    // Show notification based on status
    if (status === 'approved') {
      showNotification(`${selectedCompany.name} has been approved successfully!`, 'success');
    } else if (status === 'rejected') {
      showNotification(`${selectedCompany.name} has been rejected.`, 'error');
    }
    
    // In a real application, this would update the company status in the database
    console.log(`Changing status of company ${selectedCompany.id} to ${status}`);
    
    // Close the modal
    closeModal();
  };

  // Function to get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <StatusBadge status="pending">Pending</StatusBadge>;
      case 'approved':
        return <StatusBadge status="accepted">Approved</StatusBadge>;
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
          <GlowingPageTitle>Companies</GlowingPageTitle>
        </PageHeader>
        
        <FilterBar>
          <FormGroup style={{ flex: 2 }}>
            <SearchInput 
              type="text" 
              placeholder="Search companies by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </FormGroup>
          
          <FormGroup style={{ flex: 1 }}>
            <StatusFilter
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
            >
              <option value="all">All Industries</option>
              {uniqueIndustries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </StatusFilter>
          </FormGroup>
          
          <FormGroup style={{ flex: 1 }}>
            <StatusFilter
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </StatusFilter>
          </FormGroup>
        </FilterBar>
        
        {currentCompanies.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <tr>
                  <th></th>
                  <th>Company Name</th>
                  <th>Industry</th>
                  <th>Size</th>
                  <th>Application Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </TableHead>
              <TableBody>
                {currentCompanies.map(company => (
                  <tr key={company.id}>
                    <td>
                      <CompanyLogo>
                        <img src={company.logo} alt={company.name} />
                      </CompanyLogo>
                    </td>
                    <td>{company.name}</td>
                    <td>{company.industry}</td>
                    <td>{company.size}</td>
                    <td>{new Date(company.applicationDate).toLocaleDateString()}</td>
                    <td>{getStatusBadge(company.status)}</td>
                    <td>
                      <ActionButton 
                        size="small" 
                        onClick={() => openCompanyDetails(company)}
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
          <CompanyCard>
            <CardBody>
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3 style={{ color: 'rgba(255, 255, 255, 0.9)', textShadow: '0 0 8px rgba(99, 102, 241, 0.4)' }}>No companies found</h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Try adjusting your search filters</p>
              </div>
            </CardBody>
          </CompanyCard>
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
      
      {isModalOpen && selectedCompany && (
        <CompanyModal>
          <ModalCard>
            <ModalHeader>
              <h2>{selectedCompany.name}</h2>
              <CloseButton onClick={closeModal}>Close</CloseButton>
            </ModalHeader>
            <CardBody>
              <Flex alignItems="center" gap="1rem" marginBottom="1.5rem">
                <CompanyLogo style={{ width: '80px', height: '80px' }}>
                  <img src={selectedCompany.logo} alt={selectedCompany.name} />
                </CompanyLogo>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>{selectedCompany.name}</h3>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.7)' }}>{selectedCompany.industry} • {selectedCompany.size}</p>
                </div>
              </Flex>
              
              <Grid columns={2} mobileColumns={1}>
                <GridItem>
                  <DetailItem>
                    <strong>Company ID:</strong> <span>{selectedCompany.id}</span>
                  </DetailItem>
                  <DetailItem>
                    <strong>Email:</strong> <span>{selectedCompany.email}</span>
                  </DetailItem>
                  <DetailItem>
                    <strong>Application Date:</strong> <span>{new Date(selectedCompany.applicationDate).toLocaleDateString()}</span>
                  </DetailItem>
                </GridItem>
                <GridItem>
                  <DetailItem>
                    <strong>Industry:</strong> <span>{selectedCompany.industry}</span>
                  </DetailItem>
                  <DetailItem>
                    <strong>Size:</strong> <span>{selectedCompany.size}</span>
                  </DetailItem>
                  <DetailItem>
                    <strong>Current Status:</strong> <span>{getStatusBadge(selectedCompany.status)}</span>
                  </DetailItem>
                </GridItem>
              </Grid>
              
              <Divider style={{ margin: '1.5rem 0', background: 'rgba(99, 102, 241, 0.2)' }} />
              
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Company Description</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', lineHeight: '1.6' }}>{selectedCompany.description}</p>
              
              <h3 style={{ color: '#fff', marginTop: '1.5rem', marginBottom: '1rem' }}>Submitted Documents</h3>
              {selectedCompany.documents.map((doc, index) => (
                <DocumentCard key={index}>
                  <DocumentIcon>
                    <span>📄</span>
                  </DocumentIcon>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.9)' }}>{doc.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>{doc.type} • {doc.size}</div>
                  </div>
                  <ActionButton size="small">Download</ActionButton>
                </DocumentCard>
              ))}
              
              <Divider style={{ margin: '1.5rem 0', background: 'rgba(99, 102, 241, 0.2)' }} />
              
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Application Decision</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Review the company's application and make a decision.</p>
              
              <Flex gap="1rem" marginTop="1rem">
                <ActionButton
                  style={{
                    background: 'rgba(16, 185, 129, 0.7)',
                    borderColor: 'rgba(16, 185, 129, 0.5)'
                  }}
                  onClick={() => handleStatusChange('approved')}
                  disabled={selectedCompany.status === 'approved'}
                >
                  Approve Application
                </ActionButton>
                <ActionButton 
                  style={{
                    background: 'rgba(239, 68, 68, 0.7)',
                    borderColor: 'rgba(239, 68, 68, 0.5)'
                  }}
                  onClick={() => handleStatusChange('rejected')}
                  disabled={selectedCompany.status === 'rejected'}
                >
                  Reject Application
                </ActionButton>
              </Flex>
            </CardBody>
          </ModalCard>
        </CompanyModal>
      )}
      
      {notification && (
        <Notification type={notification.type}>
          {notification.message}
        </Notification>
      )}
    </SpacePageContainer>
  );
};

export default CompaniesList;
