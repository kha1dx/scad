import React, { useState, useEffect } from 'react';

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
    <div className="majors-list">
      <div className="header">
        <h2>Academic Majors</h2>
        <p>View detailed information about available majors and their semester structure</p>
      </div>

      <div className="filters card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <h3>Filter Majors</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label htmlFor="search">Search by name or description</label>
            <input 
              type="text" 
              id="search" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div>
            <label htmlFor="faculty">Filter by Faculty</label>
            <select 
              id="faculty" 
              value={filterFaculty}
              onChange={(e) => setFilterFaculty(e.target.value)}
            >
              <option value="">All Faculties</option>
              {faculties.map((faculty, index) => (
                <option key={index} value={faculty}>{faculty}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button 
            onClick={() => {
              setSearchTerm('');
              setFilterFaculty('');
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading majors...</p>
        </div>
      ) : (
        <div className="majors-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {filteredMajors.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem', gridColumn: '1 / -1' }}>
              <p>No majors match your search criteria.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterFaculty('');
                }}
                className="btn-primary"
                style={{ marginTop: '1rem' }}
              >
                View All Majors
              </button>
            </div>
          ) : (
            filteredMajors.map(major => (
              <div 
                key={major.id} 
                className="card"
                style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem 0' }}>{major.name}</h3>
                  <p style={{ 
                    margin: '0 0 1rem 0',
                    padding: '0.25rem 0.5rem',
                    backgroundColor: 'var(--light-color)',
                    display: 'inline-block',
                    borderRadius: '4px',
                    fontSize: '0.875rem'
                  }}>
                    {major.faculty}
                  </p>
                  
                  <div style={{ margin: '0 0 1rem 0' }}>
                    <p style={{ fontSize: '0.95rem' }}>{major.description}</p>
                  </div>
                  
                  <div style={{ margin: '0 0 1rem 0' }}>
                    <p><strong>Duration:</strong> {major.totalSemesters} semesters</p>
                  </div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <button 
                    onClick={() => handleViewMajor(major)}
                    className="btn-primary"
                    style={{ width: '100%' }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Major Details Modal */}
      {selectedMajor && (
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
              <div>
                <h2 style={{ margin: '0 0 0.5rem 0' }}>{selectedMajor.name}</h2>
                <p style={{ 
                  margin: '0',
                  padding: '0.25rem 0.75rem',
                  backgroundColor: 'var(--light-color)',
                  display: 'inline-block',
                  borderRadius: '4px'
                }}>
                  {selectedMajor.faculty}
                </p>
              </div>
              <button 
                onClick={closeMajorDetails}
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
              <h3>Description</h3>
              <p>{selectedMajor.description}</p>
            </div>
            
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>Program Structure</h3>
              <p><strong>Total Duration:</strong> {selectedMajor.totalSemesters} semesters ({Math.ceil(selectedMajor.totalSemesters/2)} years)</p>
              
              <div style={{ marginTop: '1rem' }}>
                <h4>Semester Breakdown</h4>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
                  gap: '1rem',
                  marginTop: '0.75rem'
                }}>
                  {Array.from({ length: selectedMajor.totalSemesters }, (_, i) => (
                    <div 
                      key={i} 
                      style={{
                        padding: '0.75rem',
                        borderRadius: '4px',
                        backgroundColor: 'var(--primary-bg-color)',
                        textAlign: 'center',
                        fontWeight: 'bold'
                      }}
                    >
                      Semester {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>Career Opportunities</h3>
              <ul style={{ paddingLeft: '1.5rem' }}>
                {selectedMajor.careers.map((career, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem' }}>{career}</li>
                ))}
              </ul>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a 
                href={`/major-selection?majorId=${selectedMajor.id}`} 
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                Select This Major
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MajorsList;