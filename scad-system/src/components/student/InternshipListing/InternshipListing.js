import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../../App';
import { InternshipCard, SearchFilters, ApplicationModal } from './components';
import { InternshipContainer, InternshipList } from '../../../styles/components/InternshipListing';

const InternshipListing = () => {
  const { user } = useContext(AuthContext);
  const [internships, setInternships] = useState([]);
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [filters, setFilters] = useState({
    industry: '',
    location: '',
    paid: false,
    duration: '',
    search: ''
  });
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Extract unique values for filter dropdowns
  const uniqueIndustries = [...new Set(internships.map(item => item.industry))];
  const uniqueLocations = [...new Set(internships.map(item => item.location))];

  // Mocked data for demonstration
  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      const mockData = [
        {
          id: 1,
          title: 'Frontend Developer Intern',
          company: 'Tech Solutions Inc.',
          companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          location: 'Cairo, Egypt',
          industry: 'Technology',
          description: 'Join our team to develop responsive user interfaces using React and implement API integrations for our customer management system.',
          requirements: [
            'Currently pursuing a degree in Computer Science or related field',
            'Knowledge of JavaScript and modern web frameworks',
            'Strong problem-solving skills',
            'Ability to work in a team environment'
          ],
          duration: '3 months',
          paid: true,
          salary: 'EGP 5,000/month',
          deadline: '2025-06-01',
          postedDate: '2025-04-15'
        },
        {
          id: 2,
          title: 'Data Analyst Intern',
          company: 'Data Insights Co.',
          companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          location: 'Alexandria, Egypt',
          industry: 'Technology',
          description: 'Work with our data science team to analyze customer data, create visualizations, and develop insights for business decision-making.',
          requirements: [
            'Currently pursuing a degree in Data Science, Statistics, or Computer Science',
            'Experience with Python, R, or similar data analysis tools',
            'Knowledge of statistical methods and machine learning algorithms',
            'Strong analytical and critical thinking skills'
          ],
          duration: '4 months',
          paid: true,
          salary: 'EGP 6,000/month',
          deadline: '2025-05-15',
          postedDate: '2025-04-10'
        },
        {
          id: 3,
          title: 'Mobile App Developer Intern',
          company: 'App Innovators',
          companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          location: 'Cairo, Egypt',
          industry: 'Technology',
          description: 'Develop mobile applications for iOS and Android platforms using Flutter and implement backend integrations.',
          requirements: [
            'Currently pursuing a degree in Computer Science or related field',
            'Knowledge of Flutter, Dart, and mobile development',
            'Strong problem-solving skills',
            'Ability to work in a team environment'
          ],
          duration: '3 months',
          paid: false,
          deadline: '2025-05-20',
          postedDate: '2025-04-05'
        },
        {
          id: 4,
          title: 'Marketing Intern',
          company: 'Global Marketing',
          companyLogo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          location: 'Giza, Egypt',
          industry: 'Marketing',
          description: 'Assist in developing marketing campaigns, social media content, and analyzing campaign performance metrics.',
          requirements: [
            'Currently pursuing a degree in Marketing, Business, or Communications',
            'Creative mindset and excellent communication skills',
            'Knowledge of social media platforms and digital marketing trends',
            'Ability to work under pressure and meet deadlines'
          ],
          duration: '4 months',
          paid: true,
          salary: 'EGP 4,500/month',
          deadline: '2025-06-10',
          postedDate: '2025-04-20'
        },
        {
          id: 5,
          title: 'Software Engineering Intern',
          company: 'Software Solutions',
          companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          location: 'Cairo, Egypt',
          industry: 'Technology',
          description: 'Work on backend development using Java Spring Boot, implement microservices, and develop RESTful APIs.',
          requirements: [
            'Currently pursuing a degree in Computer Science or related field',
            'Knowledge of Java, Spring Boot, and RESTful APIs',
            'Strong problem-solving skills',
            'Ability to work in a team environment'
          ],
          duration: '6 months',
          paid: true,
          salary: 'EGP 5,500/month',
          deadline: '2025-06-05',
          postedDate: '2025-04-12'
        }
      ];
      
      setInternships(mockData);
      setFilteredInternships(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter internships based on user selection
  useEffect(() => {
    let filteredResults = internships;
    
    if (filters.industry) {
      filteredResults = filteredResults.filter(internship => internship.industry === filters.industry);
    }
    
    if (filters.location) {
      filteredResults = filteredResults.filter(internship => internship.location.includes(filters.location));
    }
    
    if (filters.paid) {
      filteredResults = filteredResults.filter(internship => internship.paid);
    }
    
    if (filters.duration) {
      // Convert duration to months for comparison
      const durationInMonths = parseInt(filters.duration);
      filteredResults = filteredResults.filter(internship => {
        const internshipDuration = parseInt(internship.duration.split(' ')[0]);
        if (durationInMonths <= 3) {
          return internshipDuration <= 3;
        } else if (durationInMonths <= 6) {
          return internshipDuration > 3 && internshipDuration <= 6;
        } else {
          return internshipDuration > 6;
        }
      });
    }
    
    if (filters.search) {
      const searchQuery = filters.search.toLowerCase();
      filteredResults = filteredResults.filter(internship => 
        internship.title.toLowerCase().includes(searchQuery) ||
        internship.company.toLowerCase().includes(searchQuery) ||
        internship.description.toLowerCase().includes(searchQuery)
      );
    }
    
    setFilteredInternships(filteredResults);
  }, [filters, internships]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters({
      ...filters,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      industry: '',
      location: '',
      paid: false,
      duration: '',
      search: ''
    });
  };

  // Open application modal
  const openApplicationModal = (internship) => {
    setSelectedInternship(internship);
    setShowModal(true);
  };

  // Close application modal
  const closeApplicationModal = () => {
    setShowModal(false);
  };

  // Get unique industries from internships data
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Calculate days remaining until deadline
  const calculateDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    
    // Clear time portion for accurate day calculation
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);
    
    if (deadlineDate < today) {
      return "Expired";
    }
    
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Last day to apply!";
    } else if (diffDays === 1) {
      return "1 day remaining";
    } else {
      return `${diffDays} days remaining`;
    }
  };

  return (
    <div className="internship-listing">
      <InternshipContainer>
        {/* Search Filters */}
        <SearchFilters
          filters={filters}
          handleFilterChange={handleFilterChange}
          clearFilters={clearFilters}
          uniqueIndustries={uniqueIndustries}
          uniqueLocations={uniqueLocations}
        />

        {/* Internship List */}
        <InternshipList>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Loading internships...</p>
            </div>
          ) : filteredInternships.length === 0 ? (
            <InternshipCard>
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <p>No internships found matching your filters.</p>
                <button onClick={clearFilters} style={{ marginTop: '1rem' }}>
                  Clear Filters
                </button>
              </div>
            </InternshipCard>
          ) : (
            filteredInternships.map(internship => (
              <InternshipCard
                key={internship.id}
                internship={internship}
                formatDate={formatDate}
                calculateDaysRemaining={calculateDaysRemaining}
                openApplicationModal={openApplicationModal}
              />
            ))
          )}
        </InternshipList>

        {/* Application Modal */}
        {showModal && selectedInternship && (
          <ApplicationModal
            internship={selectedInternship}
            onClose={closeApplicationModal}
          />
        )}
      </InternshipContainer>
    </div>
  );
};

export default InternshipListing;