import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

// Use the same companies data as in CompaniesList component
const companiesData = [
  {
    id: 'C-2025-001',
    name: 'Tech Solutions Inc.',
    industry: 'Information Technology',
    size: 'Medium',
    email: 'hr@techsolutions.com',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 95,
    description: 'Tech Solutions Inc. is a leading IT services provider specializing in custom software development, cloud solutions, and digital transformation.',
    interests: ["Web Development", "Cloud Computing", "Software Engineering"],
    recommendations: [
      { studentName: "Ali Hassan", comment: "Great mentorship program for interns!", rating: 4.8 },
      { studentName: "Nada Ibrahim", comment: "Challenging projects and supportive team.", rating: 4.5 }
    ]
  },
  {
    id: 'C-2025-002',
    name: 'Data Insights Co.',
    industry: 'Data Analytics',
    size: 'Small',
    email: 'contact@datainsights.com',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 88,
    description: 'Data Insights Co. helps businesses leverage their data through advanced analytics, machine learning, and data visualization solutions.',
    interests: ["Data Analysis", "Machine Learning", "Business Intelligence"],
    recommendations: [
      { studentName: "Omar Ahmed", comment: "Learned advanced data visualization techniques.", rating: 4.6 }
    ]
  },
  {
    id: 'C-2025-003',
    name: 'App Innovators',
    industry: 'Mobile Development',
    size: 'Small',
    email: 'info@appinnovators.com',
    logo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 82,
    description: 'App Innovators specializes in developing cutting-edge mobile applications for iOS and Android platforms with a focus on user experience and performance.',
    interests: ["Mobile Development", "UI/UX Design", "Cross-platform Development"],
    recommendations: [
      { studentName: "Layla Mahmoud", comment: "Hands-on experience with real client projects.", rating: 4.7 }
    ]
  },
  {
    id: 'C-2025-004',
    name: 'Global Marketing',
    industry: 'Marketing',
    size: 'Large',
    email: 'careers@globalmarketing.com',
    logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 78,
    description: 'Global Marketing offers comprehensive marketing services including digital marketing, brand strategy, social media management, and content creation.',
    interests: ["Marketing", "Social Media", "Content Creation"],
    recommendations: [
      { studentName: "Yasmine Khalid", comment: "Excellent learning environment for marketing students.", rating: 4.3 }
    ]
  },
  {
    id: 'C-2025-005',
    name: 'Software Solutions',
    industry: 'Software Development',
    size: 'Medium',
    email: 'jobs@softwaresolutions.com',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 92,
    description: 'Software Solutions delivers enterprise-grade software solutions with a focus on scalability, security, and performance for businesses of all sizes.',
    interests: ["Backend Development", "System Architecture", "DevOps"],
    recommendations: [
      { studentName: "Mohamed Farid", comment: "Great environment to learn enterprise development.", rating: 4.9 }
    ]
  },
  {
    id: 'C-2025-006',
    name: 'Design Studio',
    industry: 'Design',
    size: 'Small',
    email: 'hello@designstudio.com',
    logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    match: 75,
    description: 'Design Studio is a creative agency specializing in UI/UX design, branding, and visual identity for digital products and services.',
    interests: ["Graphic Design", "UI/UX Design", "Branding"],
    recommendations: [
      { studentName: "Sara Ahmed", comment: "Creative freedom and professional guidance.", rating: 4.8 }
    ]
  }
];

const SuggestedCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [filterIndustry, setFilterIndustry] = useState('');
  const [matchFilter, setMatchFilter] = useState('all');
  const [savedCompanies, setSavedCompanies] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState('success');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompanies(companiesData);
      setLoading(false);
    }, 800);
  }, []);

  // Filter companies based on industry and match percentage
  const filteredCompanies = companies.filter(company => {
    const industryMatch = filterIndustry === '' || company.industry === filterIndustry;
    const matchPercentMatch = 
      matchFilter === 'all' || 
      (matchFilter === 'high' && company.match >= 90) ||
      (matchFilter === 'medium' && company.match >= 80 && company.match < 90) ||
      (matchFilter === 'low' && company.match < 80);
    
    return industryMatch && matchPercentMatch;
  });

  // Get unique industries
  const industries = [...new Set(companies.map(company => company.industry))];

  // View company details
  const handleViewCompany = (company) => {
    setSelectedCompany(company);
  };

  // Close company details modal
  const closeCompanyDetails = () => {
    setSelectedCompany(null);
  };

  // Show notification
  const showNotificationMessage = (message, type = 'success') => {
    setNotificationMessage(message);
    setNotificationType(type);
    setShowNotification(true);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  // Handle saving a company to favorites
  const handleSaveCompany = (company) => {
    const isSaved = savedCompanies.some(saved => saved.id === company.id);
    
    if (!isSaved) {
      setSavedCompanies([...savedCompanies, company]);
      showNotificationMessage(`${company.name} has been saved to your favorites`);
    } else {
      setSavedCompanies(savedCompanies.filter(saved => saved.id !== company.id));
      showNotificationMessage(`${company.name} has been removed from your favorites`, 'info');
    }
  };

  // Handle applying to an internship
  const handleApplyToInternship = (company) => {
    showNotificationMessage(`Your application to ${company.name} has been submitted successfully`);
    closeCompanyDetails();
  };

  // Check if a company is saved
  const isCompanySaved = (companyId) => {
    return savedCompanies.some(company => company.id === companyId);
  };

  return (
    <PageContainer>
      <PageHeader>
        <HeaderContent>
          <h1>Suggested Companies</h1>
          <p>Based on your profile, skills, and career interests</p>
        </HeaderContent>
      </PageHeader>

      <FilterSection>
        <FilterCard>
          <FilterHeader>
            <h3>Filter Companies</h3>
            {(filterIndustry !== '' || matchFilter !== 'all') && (
              <ClearButton onClick={() => {
                setFilterIndustry('');
                setMatchFilter('all');
              }}>
                Clear Filters
              </ClearButton>
            )}
          </FilterHeader>
          
          <FilterGroup>
            <FilterLabel>Industry</FilterLabel>
            <FilterSelect 
              value={filterIndustry} 
              onChange={(e) => setFilterIndustry(e.target.value)}
            >
              <option value="">All Industries</option>
              {industries.map((industry, index) => (
                <option key={index} value={industry}>{industry}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Match Percentage</FilterLabel>
            <FilterSelect 
              value={matchFilter} 
              onChange={(e) => setMatchFilter(e.target.value)}
            >
              <option value="all">All Matches</option>
              <option value="high">High Match (90%+)</option>
              <option value="medium">Medium Match (80-89%)</option>
              <option value="low">Low Match (Below 80%)</option>
            </FilterSelect>
          </FilterGroup>
        </FilterCard>
      </FilterSection>

      {loading ? (
        <LoadingContainer>
          <LoadingSpinner />
          <p>Loading suggested companies...</p>
        </LoadingContainer>
      ) : (
        <CompaniesContainer>
          {filteredCompanies.length > 0 ? (
            filteredCompanies.map(company => (
              <CompanyCard key={company.id} matchPercentage={company.match}>
                <CompanyHeader>
                  <CompanyLogo src={company.logo} alt={`${company.name} logo`} />
                  <CompanyHeaderInfo>
                    <CompanyName>{company.name}</CompanyName>
                    <CompanyIndustry>{company.industry}</CompanyIndustry>
                    <CompanySize>
                      {company.size} • {company.interests.length} matching interests
                    </CompanySize>
                  </CompanyHeaderInfo>
                  <MatchBadge matchPercentage={company.match}>
                    {company.match}% Match
                  </MatchBadge>
                </CompanyHeader>
                
                <CompanyBody>
                  <CompanyDescription>{company.description}</CompanyDescription>
                  
                  <InterestTags>
                    {company.interests.slice(0, 3).map((interest, index) => (
                      <InterestTag key={index}>{interest}</InterestTag>
                    ))}
                  </InterestTags>
                  
                  {company.recommendations.length > 0 && (
                    <RecommendationPreview>
                      <RecommendationHeader>
                        <RecommendationTitle>Student Feedback</RecommendationTitle>
                        <RecommendationRating>
                          <Star filled>★</Star>
                          <span>{company.recommendations[0].rating.toFixed(1)}</span>
                        </RecommendationRating>
                      </RecommendationHeader>
                      <RecommendationQuote>"{company.recommendations[0].comment}"</RecommendationQuote>
                      <RecommendationAuthor>— {company.recommendations[0].studentName}</RecommendationAuthor>
                    </RecommendationPreview>
                  )}
                </CompanyBody>
                
                <CompanyFooter>
                  <ViewDetailsButton onClick={() => handleViewCompany(company)}>
                    View Details
                  </ViewDetailsButton>
                  <SaveButton 
                    onClick={() => handleSaveCompany(company)}
                    saved={isCompanySaved(company.id)}
                  >
                    <SaveIcon>{isCompanySaved(company.id) ? '♥' : '♡'}</SaveIcon> 
                    {isCompanySaved(company.id) ? 'Saved' : 'Save'}
                  </SaveButton>
                </CompanyFooter>
              </CompanyCard>
            ))
          ) : (
            <NoResultsContainer>
              <NoResultsIcon>🔍</NoResultsIcon>
              <h3>No companies match your filter criteria</h3>
              <p>Try adjusting your filters or view all available companies</p>
              <ResetButton onClick={() => {
                setFilterIndustry('');
                setMatchFilter('all');
              }}>
                Reset Filters
              </ResetButton>
            </NoResultsContainer>
          )}
        </CompaniesContainer>
      )}

      {selectedCompany && (
        <CompanyDetailsModal>
          <ModalContent>
            <CloseButton onClick={closeCompanyDetails}>&times;</CloseButton>
            
            <ModalHeader>
              <CompanyLogoLarge src={selectedCompany.logo} alt={`${selectedCompany.name} logo`} />
              <ModalCompanyInfo>
                <h2>{selectedCompany.name}</h2>
                <DetailsContainer>
                  <DetailItem>
                    <DetailLabel>Industry:</DetailLabel>
                    <DetailValue>{selectedCompany.industry}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>Size:</DetailLabel>
                    <DetailValue>{selectedCompany.size}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>Match:</DetailLabel>
                    <DetailValue>
                      <MatchPercentBadge matchPercentage={selectedCompany.match}>
                        {selectedCompany.match}%
                      </MatchPercentBadge>
                    </DetailValue>
                  </DetailItem>
                </DetailsContainer>
              </ModalCompanyInfo>
            </ModalHeader>
            
            <ModalSection>
              <SectionTitle>About</SectionTitle>
              <p>{selectedCompany.description}</p>
            </ModalSection>
            
            <ModalSection>
              <SectionTitle>Areas of Interest</SectionTitle>
              <InterestTagsContainer>
                {selectedCompany.interests.map((interest, index) => (
                  <InterestTag key={index}>{interest}</InterestTag>
                ))}
              </InterestTagsContainer>
            </ModalSection>
            
            <ModalSection>
              <SectionTitle>Student Recommendations</SectionTitle>
              {selectedCompany.recommendations.map((rec, index) => (
                <RecommendationItem key={index}>
                  <RecommendationHeader>
                    <RecommendationName>{rec.studentName}</RecommendationName>
                    <RatingContainer>
                      {Array(5).fill().map((_, i) => (
                        <Star key={i} filled={i < Math.floor(rec.rating)}>★</Star>
                      ))}
                      <RatingText>{rec.rating.toFixed(1)}</RatingText>
                    </RatingContainer>
                  </RecommendationHeader>
                  <RecommendationText>"{rec.comment}"</RecommendationText>
                </RecommendationItem>
              ))}
            </ModalSection>
            
            <ActionButtons>
              <PrimaryButton onClick={() => handleApplyToInternship(selectedCompany)}>
                Apply for Internship
              </PrimaryButton>
              <SecondaryButton 
                onClick={() => handleSaveCompany(selectedCompany)}
                saved={isCompanySaved(selectedCompany.id)}
              >
                {isCompanySaved(selectedCompany.id) ? 'Remove from Favorites' : 'Save to Favorites'}
              </SecondaryButton>
            </ActionButtons>
          </ModalContent>
        </CompanyDetailsModal>
      )}
      
      {showNotification && (
        <NotificationBar type={notificationType}>
          {notificationMessage}
        </NotificationBar>
      )}
    </PageContainer>
  );
};

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const PageHeader = styled.div`
  background-color: #f7f7f7;
  padding: 20px;
  border-bottom: 1px solid #ddd;
`;

const HeaderContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const FilterSection = styled.div`
  margin-top: 20px;
`;

const FilterCard = styled.div`
  background-color: #fff;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const FilterHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ClearButton = styled.button`
  background-color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
`;

const FilterGroup = styled.div`
  margin-bottom: 20px;
`;

const FilterLabel = styled.label`
  display: block;
  margin-bottom: 10px;
  font-weight: bold;
`;

const FilterSelect = styled.select`
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
`;

const LoadingSpinner = styled.div`
  border: 8px solid rgba(0, 0, 0, 0.1);
  border-top: 8px solid #3498db;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  animation: spin 2s linear infinite;
  
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const CompaniesContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  padding: 20px;
`;

const CompanyCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;
  width: calc(33.33% - 20px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const CompanyHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const CompanyLogo = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 16px;
`;

const CompanyHeaderInfo = styled.div`
  flex: 1;
`;

const CompanyName = styled.h3`
  margin: 0 0 4px 0;
  color: #333;
`;

const CompanyIndustry = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
`;

const CompanySize = styled.div`
  font-size: 14px;
  color: #666;
`;

const MatchBadge = styled.div`
  background-color: ${props => props.matchPercentage >= 90 ? '#4caf50' : props.matchPercentage >= 80 ? '#ff9800' : '#f44336'};
  color: #fff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 14px;
`;

const CompanyBody = styled.div`
  margin-bottom: 16px;
`;

const CompanyDescription = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const InterestTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const InterestTag = styled.span`
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 14px;
`;

const RecommendationPreview = styled.div`
  background-color: #f5f5f5;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
`;

const RecommendationHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const RecommendationTitle = styled.span`
  font-weight: bold;
  color: #333;
`;

const RecommendationRating = styled.div`
  display: flex;
  align-items: center;
`;

const Star = styled.span`
  color: #ffc107;
  margin-right: 2px;
`;

const RecommendationQuote = styled.p`
  font-style: italic;
  color: #666;
  margin: 0;
`;

const RecommendationAuthor = styled.span`
  font-size: 14px;
  color: #666;
`;

const CompanyFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ViewDetailsButton = styled.button`
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #1976d2;
  }
`;

const SaveButton = styled.button`
  background-color: ${props => props.saved ? '#e3f2fd' : 'white'};
  color: #2196f3;
  border: 1px solid #2196f3;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #e3f2fd;
  }
`;

const SaveIcon = styled.span`
  margin-right: 4px;
`;

const NoResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
`;

const NoResultsIcon = styled.span`
  font-size: 48px;
  margin-bottom: 16px;
`;

const ResetButton = styled.button`
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #1976d2;
  }
`;

const CompanyDetailsModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
  
  &:hover {
    color: #333;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  margin-bottom: 24px;
`;

const CompanyLogoLarge = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 24px;
`;

const ModalCompanyInfo = styled.div`
  flex: 1;
  
  h2 {
    margin-top: 0;
    margin-bottom: 8px;
    color: #333;
  }
  
  p {
    margin: 4px 0;
    color: #666;
  }
`;

const DetailsContainer = styled.div`
  margin-top: 10px;
`;

const ModalSection = styled.div`
  margin-bottom: 24px;
  
  h3 {
    color: #333;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid #eee;
  }
  
  p {
    color: #666;
    line-height: 1.5;
  }
`;

const InterestTagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const DetailLabel = styled.span`
  font-weight: bold;
  color: #333;
`;

const DetailValue = styled.span`
  color: #666;
`;

const MatchPercentBadge = styled.div`
  background-color: ${props => props.matchPercentage >= 90 ? '#4caf50' : props.matchPercentage >= 80 ? '#ff9800' : '#f44336'};
  color: #fff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 14px;
`;

const SectionTitle = styled.h3`
  color: #333;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
`;

const PrimaryButton = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: #2196f3;
  color: white;
  border: none;
  
  &:hover {
    background-color: #1976d2;
  }
`;

const SecondaryButton = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: ${props => props.saved ? '#e3f2fd' : 'white'};
  color: #2196f3;
  border: 1px solid #2196f3;
  
  &:hover {
    background-color: #e3f2fd;
  }
`;

const RecommendationItem = styled.div`
  background-color: #f5f5f5;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
`;

const RecommendationName = styled.span`
  font-weight: bold;
  color: #333;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
`;

const RatingText = styled.span`
  font-weight: bold;
  color: #ffc107;
  margin-left: 4px;
`;

const RecommendationText = styled.p`
  font-style: italic;
  color: #666;
  margin: 0;
`;

const NotificationBar = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 4px;
  background-color: ${props => props.type === 'success' ? '#4caf50' : props.type === 'error' ? '#f44336' : '#2196f3'};
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 1100;
  animation: slideIn 0.3s ease-out;
  
  @keyframes slideIn {
    from {
      transform: translateY(100px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

export default SuggestedCompanies;