import React, { useState } from 'react';
import { PageHeader, Grid, GridItem } from '../../../styles/components';
import { 
  SpacePageContainer, 
  GlassContainer, 
  GlowingPageTitle 
} from '../../../styles/components/CompaniesList';
import { 
  CompanyCardItem, 
  CompanyDetailModal, 
  EmptyStateComponent,
  NotificationComponent,
  PaginationControls,
  SearchFilters
} from './components';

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

  const handleApproveCompany = () => handleStatusChange('approved');
  const handleRejectCompany = () => handleStatusChange('rejected');

  return (
    <SpacePageContainer>
      <GlassContainer>
        <PageHeader>
          <GlowingPageTitle>Companies</GlowingPageTitle>
        </PageHeader>
        
        <SearchFilters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          industryFilter={industryFilter}
          setIndustryFilter={setIndustryFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          uniqueIndustries={uniqueIndustries}
        />
        
        <Grid columns={1}>
          {currentCompanies.length > 0 ? (
            currentCompanies.map(company => (
              <GridItem key={company.id}>
                <CompanyCardItem 
                  company={company} 
                  onClick={() => openCompanyDetails(company)} 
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
      
      {isModalOpen && selectedCompany && (
        <CompanyDetailModal 
          company={selectedCompany}
          onClose={closeModal}
          onApprove={handleApproveCompany}
          onReject={handleRejectCompany}
        />
      )}
      
      <NotificationComponent notification={notification} />
    </SpacePageContainer>
  );
};

export default CompaniesList;
