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
  Grid, 
  GridItem, 
  Button, 
  StatusBadge, 
  Tag, 
  TagGroup 
} from '../../../styles/components';
import styled from 'styled-components';

// Styled components specific to this component
const StudentCard = styled(Card)`
  transition: transform 0.2s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const StudentAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: ${props => props.theme.colors.primaryLight};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.primary};
  margin-right: 1rem;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const StudentInfo = styled.div`
  flex: 1;
`;

const StudentName = styled.h3`
  margin: 0;
  font-size: ${props => props.theme.typography.fontSize.lg};
`;

const StudentId = styled.p`
  margin: 0;
  color: ${props => props.theme.colors.textSecondary};
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

const FilterBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInput = styled(FormInput)`
  max-width: 300px;
  
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const StatusFilter = styled(FormSelect)`
  max-width: 200px;
  
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const StudentsList = ({ onViewProfile }) => {
  // Dummy data for students with real images
  const dummyStudents = [
    {
      id: 'S-2025-001',
      name: 'Ahmed Mohamed',
      email: 'ahmed.mohamed@student.guc.edu.eg',
      major: 'Computer Science',
      semester: 6,
      gpa: 3.75,
      internshipStatus: 'current',
      skills: ['JavaScript', 'React', 'Node.js'],
      avatar: 'AM',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'S-2025-002',
      name: 'Sara Ahmed',
      email: 'sara.ahmed@student.guc.edu.eg',
      major: 'Business Informatics',
      semester: 8,
      gpa: 3.9,
      internshipStatus: 'completed',
      skills: ['Data Analysis', 'SQL', 'Python'],
      avatar: 'SA',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'S-2025-003',
      name: 'Omar Ibrahim',
      email: 'omar.ibrahim@student.guc.edu.eg',
      major: 'Engineering',
      semester: 4,
      gpa: 3.2,
      internshipStatus: 'pending',
      skills: ['AutoCAD', 'MATLAB', 'C++'],
      avatar: 'OI',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'S-2025-004',
      name: 'Nour Mahmoud',
      email: 'nour.mahmoud@student.guc.edu.eg',
      major: 'Computer Science',
      semester: 7,
      gpa: 3.6,
      internshipStatus: 'none',
      skills: ['Java', 'Spring', 'Databases'],
      avatar: 'NM',
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'S-2025-005',
      name: 'Youssef Ali',
      email: 'youssef.ali@student.guc.edu.eg',
      major: 'Engineering',
      semester: 9,
      gpa: 3.4,
      internshipStatus: 'completed',
      skills: ['Mechanical Design', 'SolidWorks', 'Project Management'],
      avatar: 'YA',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'S-2025-006',
      name: 'Mariam Hassan',
      email: 'mariam.hassan@student.guc.edu.eg',
      major: 'Business Informatics',
      semester: 5,
      gpa: 3.8,
      internshipStatus: 'current',
      skills: ['Marketing', 'Data Science', 'R'],
      avatar: 'MH',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    }
  ];

  // State for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter students based on search term and status filter
  const filteredStudents = dummyStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.major.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || student.internshipStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Function to get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'current':
        return <StatusBadge status="pending">Current Intern</StatusBadge>;
      case 'completed':
        return <StatusBadge status="accepted">Completed</StatusBadge>;
      case 'pending':
        return <StatusBadge status="interview">Application Pending</StatusBadge>;
      case 'none':
        return <StatusBadge status="closed">No Internship</StatusBadge>;
      default:
        return <StatusBadge>Unknown</StatusBadge>;
    }
  };

  return (
    <PageContainer>
      <Container>
        <PageHeader>
          <PageTitle>Students Management</PageTitle>
        </PageHeader>
        
        <FilterBar>
          <FormGroup>
            <SearchInput 
              type="text" 
              placeholder="Search by name, ID, or major..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </FormGroup>
          
          <FormGroup>
            <StatusFilter
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="current">Current Interns</option>
              <option value="completed">Completed Internship</option>
              <option value="pending">Application Pending</option>
              <option value="none">No Internship</option>
            </StatusFilter>
          </FormGroup>
        </FilterBar>
        
        <Grid columns={1}>
          {filteredStudents.map(student => (
            <GridItem key={student.id}>
              <StudentCard onClick={() => onViewProfile(student.id)}>
                <CardBody>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <StudentAvatar>
                      {student.image ? (
                        <img src={student.image} alt={student.name} />
                      ) : (
                        student.avatar
                      )}
                    </StudentAvatar>
                    <StudentInfo>
                      <StudentName>{student.name}</StudentName>
                      <StudentId>{student.id} • {student.major}</StudentId>
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem', justifyContent: 'space-between' }}>
                        <div>
                          <Tag color="primary">Semester {student.semester}</Tag>
                          <Tag color="secondary">GPA {student.gpa}</Tag>
                        </div>
                        {getStatusBadge(student.internshipStatus)}
                      </div>
                    </StudentInfo>
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <TagGroup>
                      {student.skills.map((skill, index) => (
                        <Tag key={index}>{skill}</Tag>
                      ))}
                    </TagGroup>
                  </div>
                </CardBody>
              </StudentCard>
            </GridItem>
          ))}
        </Grid>
        
        {filteredStudents.length === 0 && (
          <Card>
            <CardBody>
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3>No students found</h3>
                <p>Try adjusting your search filters</p>
              </div>
            </CardBody>
          </Card>
        )}
      </Container>
    </PageContainer>
  );
};

export default StudentsList;
