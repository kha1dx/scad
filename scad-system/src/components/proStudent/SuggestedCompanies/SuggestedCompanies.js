import React, { useState, useEffect } from 'react';

// Mock data for suggested companies
const mockSuggestedCompanies = [
  {
    id: 1,
    name: "Tech Solutions Inc.",
    industry: "Technology",
    logo: "https://via.placeholder.com/60",
    match: 95,
    description: "A leading technology firm specializing in web and mobile applications.",
    interests: ["Web Development", "Mobile Development", "UI/UX Design"],
    recommendations: [
      { studentName: "Ali Hassan", comment: "Great mentorship program for interns!", rating: 4.8 },
      { studentName: "Nada Ibrahim", comment: "Challenging projects and supportive team.", rating: 4.5 }
    ]
  },
  {
    id: 2,
    name: "AnalyticsPro",
    industry: "Data Analytics",
    logo: "https://via.placeholder.com/60",
    match: 88,
    description: "Data analytics company providing insights for businesses across various sectors.",
    interests: ["Data Analysis", "Machine Learning", "Business Intelligence"],
    recommendations: [
      { studentName: "Omar Ahmed", comment: "Learned advanced data visualization techniques.", rating: 4.6 }
    ]
  },
  {
    id: 3,
    name: "BrandWave",
    industry: "Marketing",
    logo: "https://via.placeholder.com/60",
    match: 82,
    description: "Creative marketing agency working with local and international brands.",
    interests: ["Marketing", "Social Media", "Content Creation"],
    recommendations: [
      { studentName: "Layla Mahmoud", comment: "Hands-on experience with real client projects.", rating: 4.7 }
    ]
  },
  {
    id: 4,
    name: "EcoFinance",
    industry: "Finance",
    logo: "https://via.placeholder.com/60",
    match: 78,
    description: "Financial services company with a focus on sustainable investments.",
    interests: ["Finance", "Banking", "Investment Analysis"],
    recommendations: [
      { studentName: "Yasmine Khalid", comment: "Excellent learning environment for finance students.", rating: 4.3 }
    ]
  },
  {
    id: 5,
    name: "VisualWorks",
    industry: "Design",
    logo: "https://via.placeholder.com/60",
    match: 75,
    description: "Creative design studio working on branding and graphic design projects.",
    interests: ["Graphic Design", "UI/UX Design", "Branding"],
    recommendations: [
      { studentName: "Mohamed Farid", comment: "Creative freedom and professional guidance.", rating: 4.9 }
    ]
  }
];

const SuggestedCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [filterIndustry, setFilterIndustry] = useState('');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompanies(mockSuggestedCompanies);
      setLoading(false);
    }, 800);
  }, []);

  // Filter companies based on industry
  const filteredCompanies = companies.filter(company => 
    filterIndustry === '' || company.industry === filterIndustry
  );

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

  return (
    <div className="suggested-companies">
      <div className="header">
        <h2>Suggested Companies</h2>
        <p>Based on your job interests, industry preferences, and recommendations from past interns</p>
      </div>

      <div className="filters card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>Filter Companies</h3>
          <button 
            onClick={() => setFilterIndustry('')}
            className="btn-secondary"
            style={{ padding: '0.25rem 0.75rem' }}
          >
            Clear Filter
          </button>
        </div>
        
        <div>
          <label htmlFor="industry">Industry</label>
          <select 
            id="industry" 
            value={filterIndustry}
            onChange={(e) => setFilterIndustry(e.target.value)}
          >
            <option value="">All Industries</option>
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading recommended companies...</p>
        </div>
      ) : (
        <div className="companies-list">
          {filteredCompanies.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p>No companies match your filter criteria.</p>
              <button 
                onClick={() => setFilterIndustry('')}
                className="btn-primary"
                style={{ marginTop: '1rem' }}
              >
                View All Companies
              </button>
            </div>
          ) : (
            filteredCompanies.map(company => (
              <div 
                key={company.id} 
                className="card"
                style={{ 
                  marginBottom: '1.5rem', 
                  padding: '1.5rem',
                  position: 'relative',
                  borderLeft: `4px solid ${company.match > 90 ? 'var(--success-color)' : 'var(--primary-color)'}`
                }}
              >
                <div style={{ 
                  position: 'absolute', 
                  top: '15px', 
                  right: '15px',
                  backgroundColor: company.match > 90 ? 'var(--success-color)' : 'var(--primary-color)',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: 'bold'
                }}>
                  {company.match}% Match
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
                  <div style={{ flexShrink: 0 }}>
                    <img 
                      src={company.logo} 
                      alt={`${company.name} logo`} 
                      style={{ width: '80px', height: '80px', borderRadius: '8px' }}
                    />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{company.name}</h3>
                    <p style={{ 
                      margin: '0 0 0.5rem 0',
                      display: 'inline-block',
                      backgroundColor: 'var(--light-color)', 
                      padding: '0.15rem 0.5rem', 
                      borderRadius: '4px',
                      fontSize: '0.875rem'
                    }}>
                      {company.industry}
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0' }}>{company.description}</p>
                  </div>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Matches Your Interests:</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {company.interests.map((interest, index) => (
                      <span 
                        key={index}
                        style={{
                          backgroundColor: 'var(--light-color)',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.875rem'
                        }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                
                {company.recommendations.length > 0 && (
                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Intern Recommendations:</h4>
                    <div style={{ 
                      padding: '0.75rem',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.05)',
                      borderRadius: '4px'
                    }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        marginBottom: '0.25rem' 
                      }}>
                        <p style={{ margin: 0, fontWeight: 'bold' }}>
                          {company.recommendations[0].studentName}
                        </p>
                        <div style={{ 
                          color: '#f8c51b', 
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}>
                          {company.recommendations[0].rating}
                          <span>★</span>
                        </div>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem', fontStyle: 'italic' }}>
                        "{company.recommendations[0].comment}"
                      </p>
                    </div>
                    {company.recommendations.length > 1 && (
                      <button 
                        onClick={() => handleViewCompany(company)}
                        style={{ 
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: 'var(--primary-color)',
                          padding: 0,
                          margin: '0.5rem 0 0 0',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          textAlign: 'left'
                        }}
                      >
                        +{company.recommendations.length - 1} more recommendations
                      </button>
                    )}
                  </div>
                )}
                
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button 
                    onClick={() => handleViewCompany(company)}
                    className="btn-primary"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Company Details Modal */}
      {selectedCompany && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '2rem',
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <img 
                  src={selectedCompany.logo} 
                  alt={`${selectedCompany.name} logo`} 
                  style={{ width: '100px', height: '100px', borderRadius: '8px' }}
                />
                <div>
                  <h2 style={{ margin: '0 0 0.5rem 0' }}>{selectedCompany.name}</h2>
                  <p style={{ 
                    margin: '0',
                    display: 'inline-block',
                    backgroundColor: 'var(--light-color)', 
                    padding: '0.15rem 0.5rem', 
                    borderRadius: '4px',
                    fontSize: '0.875rem'
                  }}>
                    {selectedCompany.industry}
                  </p>
                  <div style={{ 
                    marginTop: '0.75rem',
                    backgroundColor: selectedCompany.match > 90 ? 'var(--success-color)' : 'var(--primary-color)',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    display: 'inline-block',
                    fontSize: '0.875rem',
                    fontWeight: 'bold'
                  }}>
                    {selectedCompany.match}% Match with your profile
                  </div>
                </div>
              </div>
              <button 
                onClick={closeCompanyDetails}
                style={{ 
                  backgroundColor: 'transparent', 
                  color: 'var(--text-primary)',
                  fontSize: '1.5rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                &times;
              </button>
            </div>
            
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>About the Company</h3>
              <p>{selectedCompany.description}</p>
            </div>
            
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>Why This Matches Your Interests</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {selectedCompany.interests.map((interest, index) => (
                  <span 
                    key={index}
                    style={{
                      backgroundColor: 'var(--primary-bg-color)',
                      color: 'var(--primary-color)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.95rem',
                      fontWeight: '500'
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
              <p>These areas align with your profile's indicated interests and skill set.</p>
            </div>
            
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>Intern Recommendations</h3>
              {selectedCompany.recommendations.map((rec, index) => (
                <div 
                  key={index}
                  style={{ 
                    padding: '1rem',
                    backgroundColor: index % 2 === 0 ? 'rgba(var(--primary-rgb), 0.05)' : 'transparent',
                    borderRadius: '4px',
                    marginBottom: index < selectedCompany.recommendations.length - 1 ? '1rem' : 0
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    marginBottom: '0.5rem' 
                  }}>
                    <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1rem' }}>
                      {rec.studentName}
                    </p>
                    <div style={{ 
                      color: '#f8c51b', 
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      {rec.rating}
                      <span>★</span>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '1rem', fontStyle: 'italic' }}>
                    "{rec.comment}"
                  </p>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <a 
                href={`/internships?company=${selectedCompany.name}`} 
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                View Open Internships
              </a>
              <button 
                onClick={closeCompanyDetails}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuggestedCompanies;