import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardBody, 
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
const FilterGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
  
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

const CompanyModal = styled.div`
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

const CompanyLogo = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${props => props.theme.colors.primaryLight};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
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

const DocumentCard = styled.div`
  background-color: ${props => props.theme.colors.primaryLight};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const DocumentIcon = styled.div`
  width: 40px;
  height: 40px;
  background-color: ${props => props.theme.colors.primary};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
`;

const Notification = styled.div`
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
    <PageContainer>
      <Container>
        <PageHeader>
          <PageTitle>Company Applications</PageTitle>
        </PageHeader>
        
        <Card>
          <CardBody>
            <FilterGroup>
              <FormGroup style={{ flex: 2 }}>
                <FormLabel>Search</FormLabel>
                <FormInput 
                  type="text" 
                  placeholder="Search by company name or email..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </FormGroup>
              
              <FormGroup style={{ flex: 1 }}>
                <FormLabel>Industry</FormLabel>
                <FormSelect
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                >
                  <option value="all">All Industries</option>
                  {uniqueIndustries.map(industry => (
                    <option key={industry} value={industry}>{industry}</option>
                  ))}
                </FormSelect>
              </FormGroup>
              
              <FormGroup style={{ flex: 1 }}>
                <FormLabel>Status</FormLabel>
                <FormSelect
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </FormSelect>
              </FormGroup>
            </FilterGroup>
            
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
                          <Button 
                            variant="primary" 
                            size="small" 
                            onClick={() => openCompanyDetails(company)}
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
                <h3>No companies found</h3>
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
      
      {isModalOpen && selectedCompany && (
        <CompanyModal>
          <ModalContent>
            <CloseButton onClick={closeModal}>&times;</CloseButton>
            
            <Flex alignItems="center" gap="1rem" marginBottom="1.5rem">
              <CompanyLogo style={{ width: '80px', height: '80px' }}>
                <img src={selectedCompany.logo} alt={selectedCompany.name} />
              </CompanyLogo>
              <div>
                <h2 style={{ margin: '0 0 0.5rem 0' }}>{selectedCompany.name}</h2>
                <p style={{ margin: 0, color: '#666' }}>{selectedCompany.industry} • {selectedCompany.size}</p>
              </div>
            </Flex>
            
            <Grid columns={2} mobileColumns={1}>
              <GridItem>
                <DetailItem>
                  <strong>Company ID:</strong> {selectedCompany.id}
                </DetailItem>
                <DetailItem>
                  <strong>Email:</strong> {selectedCompany.email}
                </DetailItem>
                <DetailItem>
                  <strong>Application Date:</strong> {new Date(selectedCompany.applicationDate).toLocaleDateString()}
                </DetailItem>
              </GridItem>
              <GridItem>
                <DetailItem>
                  <strong>Industry:</strong> {selectedCompany.industry}
                </DetailItem>
                <DetailItem>
                  <strong>Size:</strong> {selectedCompany.size}
                </DetailItem>
                <DetailItem>
                  <strong>Current Status:</strong> {getStatusBadge(selectedCompany.status)}
                </DetailItem>
              </GridItem>
            </Grid>
            
            <Divider margin="1.5rem 0" />
            
            <h3>Company Description</h3>
            <p>{selectedCompany.description}</p>
            
            <h3>Submitted Documents</h3>
            {selectedCompany.documents.map((doc, index) => (
              <DocumentCard key={index}>
                <DocumentIcon>
                  <span>📄</span>
                </DocumentIcon>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{doc.name}</div>
                  <div style={{ fontSize: '0.9rem', color: '#666' }}>{doc.type} • {doc.size}</div>
                </div>
                <Button variant="outline" size="small">View</Button>
                <Button variant="outline" size="small">Download</Button>
              </DocumentCard>
            ))}
            
            <Divider margin="1.5rem 0" />
            
            <h3>Application Decision</h3>
            <p>Review the company's application and make a decision.</p>
            
            <Flex gap="1rem" marginTop="1rem">
              <Button 
                variant="accent" 
                onClick={() => handleStatusChange('approved')}
                disabled={selectedCompany.status === 'approved'}
              >
                Approve Application
              </Button>
              <Button 
                variant="danger" 
                onClick={() => handleStatusChange('rejected')}
                disabled={selectedCompany.status === 'rejected'}
              >
                Reject Application
              </Button>
            </Flex>
          </ModalContent>
        </CompanyModal>
      )}
      
      {notification && (
        <Notification type={notification.type}>
          {notification.message}
        </Notification>
      )}
    </PageContainer>
  );
};

export default CompaniesList;
