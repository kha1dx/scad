import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { toast } from 'react-toastify';
import { useAuth } from '../../../contexts/AuthContext';
import { PageHeader, PageTitle } from '../../../styles/components';
import internships from '../../../data/mock/internships';
import {
  InternshipContainer,
  FiltersContainer,
  FilterRow,
  FilterGroup,
  FilterLabel,
  FilterSelect,
  FilterInput,
  FilterActions,
  ClearButton,
  InternshipList,
  InternshipCard,
  InternshipCardHeader,
  CompanyInfo,
  CompanyLogo,
  CompanyDetails,
  InternshipDetails,
  LocationInfo,
  TagsContainer,
  InternshipTag,
  ContentSection,
  ModalOverlay,
  ModalContent,
  ApplyButton
} from '../../../styles/components/InternshipListing';

// Faculty-specific styled components
const FacultyActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: ${props => props.primary 
    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.8) 0%, rgba(79, 82, 193, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(61, 72, 109, 0.8) 0%, rgba(29, 35, 58, 0.9) 100%)'};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

const InternshipNote = styled.textarea`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: rgba(255, 255, 255, 0.9);
  margin-top: 12px;
  min-height: 100px;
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

const FacultyStats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
`;

const StatCard = styled.div`
  background: rgba(15, 23, 42, 0.4);
  border-radius: 12px;
  padding: 12px 16px;
  flex: 1;
  min-width: 150px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  
  h4 {
    margin: 0 0 8px 0;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 500;
  }
  
  p {
    margin: 0;
    font-size: 24px;
    color: rgba(99, 102, 241, 0.9);
    font-weight: 600;
  }
`;

const StudentSelector = styled.select`
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.9);
  
  &:focus {
    outline: none;
    border-color: rgba(99, 102, 241, 0.6);
  }
  
  option {
    background: rgba(15, 23, 42, 0.9);
    color: rgba(255, 255, 255, 0.9);
  }
`;

const FacultyInternshipListing = () => {
  const { user } = useAuth();
  
  // State
  const [internshipsList, setInternshipsList] = useState(internships);
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [recommendationNote, setRecommendationNote] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  
  // Mock student data for faculty
  const departmentStudents = [
    { id: 'ST001', name: 'Ahmed Hassan', major: 'Computer Science', gpa: 3.7 },
    { id: 'ST002', name: 'Sara Ahmed', major: 'Computer Science', gpa: 3.9 },
    { id: 'ST003', name: 'Omar Mahmoud', major: 'Computer Science', gpa: 3.2 },
    { id: 'ST004', name: 'Laila Ibrahim', major: 'Information Systems', gpa: 3.5 },
    { id: 'ST005', name: 'Youssef Ali', major: 'Information Systems', gpa: 3.8 },
  ];
  
  // Stats for faculty
  const internshipStats = {
    total: internshipsList.length,
    relevant: internshipsList.filter(i => i.industry === 'Technology' || i.industry === 'Software Development').length,
    paid: internshipsList.filter(i => i.paid).length,
    recommended: 12, // Mock data
  };

  // Filter internships based on search and filters
  const filteredInternships = internshipsList.filter(internship => {
    const matchesSearch = 
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (internship.description && internship.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesIndustry = 
      industryFilter === '' || internship.industry === industryFilter;
    
    const matchesDuration = 
      durationFilter === '' || 
      (durationFilter === '3 months or less' && parseInt(internship.duration) <= 3) ||
      (durationFilter === '3-6 months' && parseInt(internship.duration) > 3 && parseInt(internship.duration) <= 6) ||
      (durationFilter === 'Over 6 months' && parseInt(internship.duration) > 6);
    
    const matchesPaid = 
      paidFilter === '' || 
      (paidFilter === 'Paid' && internship.paid) ||
      (paidFilter === 'Unpaid' && !internship.paid);
    
    return matchesSearch && matchesIndustry && matchesDuration && matchesPaid;
  });

  // Handle search input
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // View internship details
  const handleInternshipClick = (internship) => {
    setSelectedInternship(internship);
    setRecommendationNote('');
    setSelectedStudent('');
  };

  // Close internship details modal
  const closeInternshipDetails = () => {
    setSelectedInternship(null);
    setRecommendationNote('');
    setSelectedStudent('');
  };

  // Recommend internship to student
  const recommendInternship = () => {
    if (!selectedStudent) {
      toast.error('Please select a student to recommend this internship to', {
        position: 'top-right',
        style: {
          background: 'rgba(15, 23, 42, 0.9)',
          color: '#fff',
          border: '1px solid rgba(239, 68, 68, 0.5)',
        }
      });
      return;
    }
    
    const studentName = departmentStudents.find(s => s.id === selectedStudent)?.name;
    
    // In a real app, this would send the recommendation to the database
    toast.success(`Recommendation sent to ${studentName} for ${selectedInternship.title} at ${selectedInternship.company}`, {
      position: 'top-right',
      style: {
        background: 'rgba(15, 23, 42, 0.9)',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.5)',
      }
    });
    
    closeInternshipDetails();
  };

  // Download internship details as PDF
  const downloadInternshipDetails = () => {
    if (!selectedInternship) return;
    
    // In a real app, this would generate a PDF with the internship details
    toast.info(`Downloading internship details for ${selectedInternship.title}`, {
      position: 'top-right',
      style: {
        background: 'rgba(15, 23, 42, 0.9)',
        color: '#fff',
        border: '1px solid rgba(99, 102, 241, 0.5)',
      }
    });
  };

  return (
    <InternshipContainer>
      <PageHeader>
        <PageTitle>Available Internships</PageTitle>
      </PageHeader>
      
      {/* Faculty Statistics */}
      <FacultyStats>
        <StatCard>
          <h4>Total Internships</h4>
          <p>{internshipStats.total}</p>
        </StatCard>
        <StatCard>
          <h4>Relevant to Dept.</h4>
          <p>{internshipStats.relevant}</p>
        </StatCard>
        <StatCard>
          <h4>Paid Opportunities</h4>
          <p>{internshipStats.paid}</p>
        </StatCard>
        <StatCard>
          <h4>Recommended</h4>
          <p>{internshipStats.recommended}</p>
        </StatCard>
      </FacultyStats>
      
      {/* Search and Filter Section */}
      <FiltersContainer>
        <FilterRow>
          <FilterGroup>
            <FilterLabel htmlFor="search">Search by job title, company, or skills</FilterLabel>
            <FilterInput
              type="text"
              id="search"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel htmlFor="industry">Filter by Industry</FilterLabel>
            <FilterSelect
              id="industry"
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
            >
              <option value="">All Industries</option>
              <option value="Technology">Technology</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Retail">Retail</option>
              <option value="Software Development">Software Development</option>
              <option value="Data Analytics">Data Analytics</option>
              <option value="Digital Media">Digital Media</option>
            </FilterSelect>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel htmlFor="duration">Filter by Duration</FilterLabel>
            <FilterSelect
              id="duration"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
            >
              <option value="">All Durations</option>
              <option value="3 months or less">3 months or less</option>
              <option value="3-6 months">3-6 months</option>
              <option value="Over 6 months">Over 6 months</option>
            </FilterSelect>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel htmlFor="paid">Filter by Compensation</FilterLabel>
            <FilterSelect
              id="paid"
              value={paidFilter}
              onChange={(e) => setPaidFilter(e.target.value)}
            >
              <option value="">All</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </FilterSelect>
          </FilterGroup>
        </FilterRow>
        
        <FilterActions>
          <ClearButton onClick={() => {
            setSearchTerm('');
            setIndustryFilter('');
            setDurationFilter('');
            setPaidFilter('');
          }}>
            Clear Filters
          </ClearButton>
        </FilterActions>
      </FiltersContainer>
      
      {/* Internship List */}
      <InternshipList>
        {filteredInternships.length === 0 ? (
          <InternshipCard>
            <p>No internships match your search criteria.</p>
          </InternshipCard>
        ) : (
          filteredInternships.map(internship => (
            <InternshipCard 
              key={internship.id} 
              onClick={() => handleInternshipClick(internship)}
            >
              <InternshipCardHeader>
                <CompanyInfo>
                  <CompanyLogo>
                    <img 
                      src={internship.logo || internship.companyLogo} 
                      alt={`${internship.company} logo`} 
                    />
                  </CompanyLogo>
                  <CompanyDetails>
                    <h3>{internship.title}</h3>
                    <p>{internship.company}</p>
                    <LocationInfo>
                      <span>{internship.location}</span>
                    </LocationInfo>
                  </CompanyDetails>
                </CompanyInfo>
                <InternshipDetails>
                  <TagsContainer>
                    <InternshipTag>{internship.industry}</InternshipTag>
                    <InternshipTag>{internship.duration}</InternshipTag>
                    <InternshipTag className={internship.paid ? 'paid' : ''}>
                      {internship.paid ? 'Paid' : 'Unpaid'}
                    </InternshipTag>
                  </TagsContainer>
                </InternshipDetails>
              </InternshipCardHeader>
            </InternshipCard>
          ))
        )}
      </InternshipList>
      
      {/* Internship Details Modal */}
      {selectedInternship && (
        <ModalOverlay>
          <ModalContent>
            <InternshipCardHeader>
              <h2>{selectedInternship.title}</h2>
              <button 
                onClick={closeInternshipDetails}
                className="close-button"
              >
                &times;
              </button>
            </InternshipCardHeader>
            
            <CompanyInfo>
              <CompanyLogo>
                <img 
                  src={selectedInternship.logo || selectedInternship.companyLogo} 
                  alt={`${selectedInternship.company} logo`} 
                />
              </CompanyLogo>
              <CompanyDetails>
                <h3>{selectedInternship.company}</h3>
                <LocationInfo>
                  <span>{selectedInternship.location}</span>
                </LocationInfo>
              </CompanyDetails>
            </CompanyInfo>
            
            <ContentSection>
              <h4>Internship Details</h4>
              <InternshipDetails>
                <div>
                  <p><strong>Industry:</strong> {selectedInternship.industry}</p>
                  <p><strong>Duration:</strong> {selectedInternship.duration}</p>
                </div>
                <div>
                  <p><strong>Compensation:</strong> {selectedInternship.paid ? 'Paid' : 'Unpaid'}</p>
                  {selectedInternship.paid && (
                    <p><strong>Salary:</strong> {selectedInternship.salary}</p>
                  )}
                </div>
              </InternshipDetails>
            </ContentSection>
            
            <ContentSection>
              <h4>Job Description</h4>
              <p>{selectedInternship.description}</p>
            </ContentSection>
            
            <ContentSection>
              <h4>Required Skills</h4>
              <TagsContainer>
                {selectedInternship.skills ? (
                  selectedInternship.skills.map((skill, index) => (
                    <InternshipTag key={index}>
                      {skill}
                    </InternshipTag>
                  ))
                ) : selectedInternship.requirements ? (
                  typeof selectedInternship.requirements === 'string' ? 
                    <p>{selectedInternship.requirements}</p> :
                    selectedInternship.requirements.map((req, index) => (
                      <InternshipTag key={index}>
                        {req}
                      </InternshipTag>
                    ))
                ) : (
                  <p>No skills information available</p>
                )}
              </TagsContainer>
            </ContentSection>
            
            {/* Faculty-specific content for recommending internships */}
            <ContentSection>
              <h4>Faculty Recommendation</h4>
              <p>Recommend this internship to a department student</p>
              
              <StudentSelector
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
              >
                <option value="">Select a student</option>
                {departmentStudents.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.major} (GPA: {student.gpa})
                  </option>
                ))}
              </StudentSelector>
              
              <InternshipNote
                placeholder="Add a note with your recommendation (optional)"
                value={recommendationNote}
                onChange={(e) => setRecommendationNote(e.target.value)}
              />
              
              <FacultyActions>
                <ActionButton 
                  primary
                  onClick={recommendInternship}
                >
                  Recommend to Student
                </ActionButton>
                
                <ActionButton 
                  onClick={downloadInternshipDetails}
                >
                  Download Details
                </ActionButton>
              </FacultyActions>
            </ContentSection>
            
            <FilterActions>
              <ClearButton onClick={closeInternshipDetails}>Close</ClearButton>
            </FilterActions>
          </ModalContent>
        </ModalOverlay>
      )}
    </InternshipContainer>
  );
};

export default FacultyInternshipListing;
