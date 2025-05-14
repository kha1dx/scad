import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, CardBody } from '../../../styles/components';

// Mock data for available majors
export const mockMajors = [
  {
    id: 1,
    name: "Computer Engineering",
    faculty: "Faculty of Engineering",
    description: "Focuses on the design and development of computer systems and their integration with hardware and software.",
    totalSemesters: 10,
    careers: ["Software Engineer", "Computer Architect", "Embedded Systems Developer"]
  },
  {
    id: 2,
    name: "Business Administration",
    faculty: "Faculty of Commerce",
    description: "Covers the principles of business management, finance, marketing, and organizational behavior.",
    totalSemesters: 8,
    careers: ["Business Manager", "Marketing Specialist", "Financial Analyst"]
  },
  {
    id: 3,
    name: "Graphic Design",
    faculty: "Faculty of Applied Arts",
    description: "Focuses on visual communication, design principles, and digital media creation.",
    totalSemesters: 8,
    careers: ["Graphic Designer", "UI/UX Designer", "Art Director"]
  },
  {
    id: 4,
    name: "Mechanical Engineering",
    faculty: "Faculty of Engineering",
    description: "Deals with design, analysis, and manufacturing of mechanical systems.",
    totalSemesters: 10,
    careers: ["Mechanical Engineer", "Product Designer", "Automotive Engineer"]
  },
  {
    id: 5,
    name: "Medicine",
    faculty: "Faculty of Medicine",
    description: "Studies human health, diseases, and treatments through clinical practice and biomedical research.",
    totalSemesters: 12,
    careers: ["Physician", "Surgeon", "Medical Researcher"]
  },
  {
    id: 6,
    name: "Computer Science",
    faculty: "Faculty of Science",
    description: "Focuses on algorithms, programming languages, software development, and computational theory.",
    totalSemesters: 8,
    careers: ["Software Developer", "Data Scientist", "AI Engineer"]
  },
  {
    id: 7,
    name: "Political Science",
    faculty: "Faculty of Economics and Political Science",
    description: "Studies politics, governance, and public policies at local and international levels.",
    totalSemesters: 8,
    careers: ["Political Analyst", "Diplomat", "Public Policy Advisor"]
  },
  {
    id: 8,
    name: "Architecture",
    faculty: "Faculty of Engineering",
    description: "Combines art, science, and technology to design buildings and urban environments.",
    totalSemesters: 10,
    careers: ["Architect", "Urban Planner", "Interior Designer"]
  }
];

const MajorsList = () => {
  const [majors, setMajors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMajor, setSelectedMajor] = useState(null);
  const [filterFaculty, setFilterFaculty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate API call to fetch majors
    setTimeout(() => {
      setMajors(mockMajors);
      setLoading(false);
    }, 800);
  }, []);

  // Get unique faculties
  const faculties = [...new Set(majors.map(major => major.faculty))];

  // Filter majors based on search and faculty filter
  const filteredMajors = majors.filter(major => {
    const matchesSearch = major.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         major.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFaculty = filterFaculty === '' || major.faculty === filterFaculty;
    
    return matchesSearch && matchesFaculty;
  });

  // View major details
  const handleViewMajor = (major) => {
    setSelectedMajor(major);
  };

  // Close major details modal
  const closeMajorDetails = () => {
    setSelectedMajor(null);
  };

  return (
    <MajorsContainer>
      <Header>
        <h2>Academic Majors</h2>
        <p>View detailed information about available majors and their semester structure</p>
      </Header>

      <FiltersCard>
        <h3>Filter Majors</h3>
        
        <FilterGrid>
          <FilterGroup>
            <FilterLabel htmlFor="search">Search by name or description</FilterLabel>
            <SearchInput 
              type="text" 
              id="search" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel htmlFor="faculty">Filter by Faculty</FilterLabel>
            <FilterSelect 
              id="faculty" 
              value={filterFaculty}
              onChange={(e) => setFilterFaculty(e.target.value)}
            >
              <option value="">All Faculties</option>
              {faculties.map((faculty, index) => (
                <option key={index} value={faculty}>{faculty}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
        </FilterGrid>
        
        <FilterActions>
          <ClearButton 
            onClick={() => {
              setSearchTerm('');
              setFilterFaculty('');
            }}
          >
            Clear Filters
          </ClearButton>
        </FilterActions>
      </FiltersCard>

      {loading ? (
        <LoadingContainer>
          <LoadingSpinner />
          <LoadingText>Loading majors...</LoadingText>
        </LoadingContainer>
      ) : (
        <MajorsGrid>
          {filteredMajors.length === 0 ? (
            <EmptyStateCard>
              <EmptyStateText>No majors match your search criteria.</EmptyStateText>
              <ViewAllButton 
                onClick={() => {
                  setSearchTerm('');
                  setFilterFaculty('');
                }}
              >
                View All Majors
              </ViewAllButton>
            </EmptyStateCard>
          ) : (
            filteredMajors.map(major => (
              <MajorCard key={major.id}>
                <MajorCardContent>
                  <MajorName>{major.name}</MajorName>
                  <FacultyBadge>{major.faculty}</FacultyBadge>
                  
                  <MajorDescription>{major.description}</MajorDescription>
                  
                  <MajorDuration>
                    <strong>Duration:</strong> {major.totalSemesters} semesters
                  </MajorDuration>
                </MajorCardContent>
                
                <MajorCardFooter>
                  <ViewDetailsButton 
                    onClick={() => handleViewMajor(major)}
                  >
                    View Details
                  </ViewDetailsButton>
                </MajorCardFooter>
              </MajorCard>
            ))
          )}
        </MajorsGrid>
      )}

      {/* Major Details Modal */}
      {selectedMajor && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              <div>
                <ModalTitle>{selectedMajor.name}</ModalTitle>
                <FacultyBadge>{selectedMajor.faculty}</FacultyBadge>
              </div>
              <CloseButton onClick={closeMajorDetails}>&times;</CloseButton>
            </ModalHeader>
            
            <ProgramDetail>{selectedMajor.description}</ProgramDetail>
            
            <SemesterSection>
              <SemesterTitle>Program Duration</SemesterTitle>
              <ProgramDetail>
                <strong>Total Semesters:</strong> {selectedMajor.totalSemesters}
              </ProgramDetail>
            </SemesterSection>
            
            <SemesterSection>
              <SemesterTitle>Career Opportunities</SemesterTitle>
              <CareersList>
                {selectedMajor.careers.map((career, index) => (
                  <CareerItem key={index}>{career}</CareerItem>
                ))}
              </CareersList>
            </SemesterSection>
            
            <ModalActions>
              <CloseModalButton onClick={closeMajorDetails}>
                Close
              </CloseModalButton>
            </ModalActions>
          </ModalContent>
        </ModalOverlay>
      )}
    </MajorsContainer>
  );
};

// Styled Components
const MajorsContainer = styled.div`
  width: 100%;
  padding: 2rem;
`;

const Header = styled.header`
  margin-bottom: 2rem;
  
  h2 {
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 0.5rem;
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.1rem;
  }
`;

const FiltersCard = styled(Card)`
  margin-bottom: 2rem;
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const FilterLabel = styled.label`
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: ${props => props.theme.colors.textPrimary};
`;

const SearchInput = styled.input`
  padding: 0.75rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(63, 81, 181, 0.2);
  }
`;

const FilterSelect = styled.select`
  padding: 0.75rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 1rem;
  background-color: white;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(63, 81, 181, 0.2);
  }
`;

const FilterActions = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const ClearButton = styled.button`
  padding: 0.6rem 1.2rem;
  background-color: rgba(63, 81, 181, 0.1);
  color: ${props => props.theme.colors.primary};
  border: 1px solid ${props => props.theme.colors.primary};
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(4px);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(63, 81, 181, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(63, 81, 181, 0.15);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(63, 81, 181, 0.15);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(63, 81, 181, 0.3);
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid rgba(63, 81, 181, 0.1);
  border-radius: 50%;
  border-top-color: ${props => props.theme.colors.primary};
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const LoadingText = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1rem;
`;

const MajorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const EmptyStateCard = styled(Card)`
  text-align: center;
  padding: 3rem 2rem;
  grid-column: 1 / -1;
`;

const EmptyStateText = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
`;

const ViewAllButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: rgba(63, 81, 181, 0.85);
  color: white;
  border: 1px solid rgba(63, 81, 181, 0.3);
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(4px);
  box-shadow: 0 4px 6px rgba(63, 81, 181, 0.1);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(63, 81, 181, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(63, 81, 181, 0.25);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    animation: pulse 1.5s infinite;
  }
  
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(63, 81, 181, 0.7); }
    70% { box-shadow: 0 0 0 10px rgba(63, 81, 181, 0); }
    100% { box-shadow: 0 0 0 0 rgba(63, 81, 181, 0); }
  }
`;

const MajorCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

const MajorCardContent = styled(CardBody)`
  flex: 1;
`;

const MajorName = styled.h3`
  margin: 0 0 0.75rem 0;
  color: ${props => props.theme.colors.textPrimary};
  font-size: 1.25rem;
`;

const FacultyBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: ${props => props.theme.colors.primaryLight};
  color: ${props => props.theme.colors.primary};
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 1rem;
`;

const MajorDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const MajorDuration = styled.p`
  color: ${props => props.theme.colors.textPrimary};
  font-size: 0.95rem;
`;

const MajorCardFooter = styled.div`
  padding: 1.25rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  text-align: center;
`;

const ViewDetailsButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background-color: rgba(63, 81, 181, 0.85);
  color: white;
  border: 1px solid rgba(63, 81, 181, 0.3);
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(4px);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(63, 81, 181, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(63, 81, 181, 0.25);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(63, 81, 181, 0.3);
  }
`;

const ModalTitle = styled.h2`
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  color: ${props => props.theme.colors.textPrimary};
`;

const ProgramDetail = styled.p`
  margin-bottom: 1.5rem;
  font-size: 1rem;
  color: ${props => props.theme.colors.textPrimary};
`;

const SemesterSection = styled.div`
  margin-top: 1.5rem;
`;

const SemesterTitle = styled.h4`
  margin-bottom: 1rem;
  font-size: 1.1rem;
  color: ${props => props.theme.colors.textPrimary};
`;

// Modal Components
const ModalOverlay = styled.div`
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
  border-radius: 8px;
  padding: 2rem;
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  overflow: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textSecondary};
  padding: 0.25rem;
  line-height: 1;
  transition: color 0.2s ease;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const CareersList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
`;

const CareerItem = styled.li`
  padding: 0.75rem 1rem;
  background-color: rgba(63, 81, 181, 0.05);
  border-radius: 6px;
  margin-bottom: 0.75rem;
  font-size: 1rem;
  color: ${props => props.theme.colors.textPrimary};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 2rem;
`;

const CloseModalButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: rgba(63, 81, 181, 0.85);
  color: white;
  border: 1px solid rgba(63, 81, 181, 0.3);
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(4px);
  box-shadow: 0 4px 6px rgba(63, 81, 181, 0.1);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(63, 81, 181, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(63, 81, 181, 0.25);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    animation: pulse 1.5s infinite;
  }
`;

export default MajorsList;