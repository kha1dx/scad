import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { PageHeader, PageTitle } from '../../../styles/components';

// Mock data for available courses by major
const mockMajorCourses = {
  "Computer Science and Engineering": [
    { id: "CS101", name: "Introduction to Programming", description: "Fundamentals of programming using Python" },
    { id: "CS201", name: "Data Structures and Algorithms", description: "Implementation and analysis of data structures and algorithms" },
    { id: "CS301", name: "Database Systems", description: "Database design, SQL, and database management systems" },
    { id: "CS302", name: "Web Development", description: "Frontend and backend web development technologies" },
    { id: "CS401", name: "Artificial Intelligence", description: "Principles and applications of artificial intelligence" },
    { id: "CS402", name: "Machine Learning", description: "Statistical methods for machine learning" },
    { id: "CS403", name: "Computer Networks", description: "Network protocols, architecture, and security" },
    { id: "CS404", name: "Cloud Computing", description: "Cloud infrastructure, services, and deployment models" },
    { id: "CS405", name: "Mobile App Development", description: "Development of mobile applications for iOS and Android" },
    { id: "CS406", name: "Software Engineering", description: "Software development methodologies and practices" }
  ],
  "Business Administration": [
    { id: "BA101", name: "Principles of Management", description: "Introduction to management concepts and practices" },
    { id: "BA201", name: "Financial Accounting", description: "Recording, analyzing, and reporting financial information" },
    { id: "BA301", name: "Marketing Management", description: "Marketing strategies, consumer behavior, and market analysis" },
    { id: "BA302", name: "Business Finance", description: "Financial decision-making and capital management" },
    { id: "BA401", name: "Strategic Management", description: "Business strategy development and implementation" },
    { id: "BA402", name: "Operations Management", description: "Managing operations and supply chains" },
    { id: "BA403", name: "Human Resource Management", description: "Managing human resources in organizations" },
    { id: "BA404", name: "International Business", description: "Global business operations and strategies" },
    { id: "BA405", name: "Business Ethics", description: "Ethical issues and corporate social responsibility" },
    { id: "BA406", name: "Entrepreneurship", description: "Starting and managing new ventures" }
  ],
  "Data Science": [
    { id: "DS101", name: "Introduction to Data Science", description: "Overview of data science principles and applications" },
    { id: "DS201", name: "Statistical Methods", description: "Statistical analysis and hypothesis testing" },
    { id: "DS301", name: "Data Mining", description: "Techniques for extracting patterns from data" },
    { id: "DS302", name: "Big Data Analytics", description: "Processing and analyzing large datasets" },
    { id: "DS401", name: "Data Visualization", description: "Creating effective visual representations of data" },
    { id: "DS402", name: "Predictive Analytics", description: "Forecasting future outcomes using statistical models" },
    { id: "DS403", name: "Natural Language Processing", description: "Processing and analyzing text data" },
    { id: "DS404", name: "Deep Learning", description: "Neural networks and deep learning architectures" },
    { id: "DS405", name: "Time Series Analysis", description: "Analyzing time-dependent data" },
    { id: "DS406", name: "Business Intelligence", description: "Data-driven decision making for business" }
  ],
  "Engineering": [
    { id: "ENG101", name: "Engineering Mathematics", description: "Mathematical methods for engineering problems" },
    { id: "ENG201", name: "Engineering Mechanics", description: "Principles of statics and dynamics" },
    { id: "ENG301", name: "Thermodynamics", description: "Energy transfer and transformation principles" },
    { id: "ENG302", name: "Control Systems", description: "Analysis and design of control systems" },
    { id: "ENG401", name: "Engineering Economics", description: "Economic analysis for engineering decisions" },
    { id: "ENG402", name: "Project Management for Engineers", description: "Managing engineering projects" },
    { id: "ENG403", name: "Renewable Energy Systems", description: "Design and analysis of renewable energy systems" },
    { id: "ENG404", name: "Robotics", description: "Robot kinematics, dynamics, and control" },
    { id: "ENG405", name: "CAD/CAM", description: "Computer-aided design and manufacturing" },
    { id: "ENG406", name: "Engineering Ethics", description: "Ethical considerations in engineering practice" }
  ],
  "Media Engineering and Technology": [
    { id: "MET101", name: "Introduction to Media Engineering", description: "Fundamentals of media technologies" },
    { id: "MET201", name: "Digital Media Processing", description: "Processing and manipulating digital media" },
    { id: "MET301", name: "Interactive Media Design", description: "Designing interactive media experiences" },
    { id: "MET302", name: "Audio-Visual Technology", description: "Audio and video capture, processing, and delivery" },
    { id: "MET401", name: "Virtual Reality", description: "VR technologies and applications" },
    { id: "MET402", name: "Augmented Reality", description: "AR technologies and applications" },
    { id: "MET403", name: "Game Development", description: "Design and development of games" },
    { id: "MET404", name: "Digital Broadcasting", description: "Technologies for digital broadcasting" },
    { id: "MET405", name: "Media Content Management", description: "Managing and distributing media content" },
    { id: "MET406", name: "3D Modeling and Animation", description: "Creating 3D models and animations" }
  ]
};

const MajorCoursesSelection = ({ internship, studentMajor, onClose, onSave, selectedCourses = [] }) => {
  const { addNotification } = useNotifications();
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourseIds, setSelectedCourseIds] = useState(selectedCourses.map(course => course.id));
  const [searchTerm, setSearchTerm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    // Fetch courses based on student's major
    // In a real app, this would be an API call
    const majorCourses = mockMajorCourses[studentMajor] || [];
    setAvailableCourses(majorCourses);
  }, [studentMajor]);
  
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const filteredCourses = availableCourses.filter(course => 
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleCourseSelection = (courseId) => {
    setSelectedCourseIds(prev => {
      if (prev.includes(courseId)) {
        return prev.filter(id => id !== courseId);
      } else {
        return [...prev, courseId];
      }
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    // Get the full course objects for the selected IDs
    const coursesToSave = availableCourses.filter(course => selectedCourseIds.includes(course.id));
    
    // Simulate API call delay
    setTimeout(() => {
      onSave(coursesToSave);
      setIsSubmitting(false);
      
      addNotification({
        title: "Courses Saved",
        message: `Your helpful courses selection for the ${internship.company} internship has been saved.`,
        type: "success",
      });
      
      onClose();
    }, 1000);
  };
  
  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h2>Select Helpful Courses: {studentMajor}</h2>
        <button
          onClick={onClose}
          style={{
            backgroundColor: "transparent",
            color: "var(--text-primary)",
            fontSize: "1.5rem",
            padding: "0.25rem 0.5rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          &times;
        </button>
      </div>
      
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h3>Select courses that helped during your internship at {internship.company}</h3>
        <p style={{ marginBottom: "1rem" }}>
          Please select the courses from your major that provided knowledge or skills that were helpful during your internship.
          This information will help future students prepare for similar opportunities.
        </p>
        
        <div style={{ marginBottom: "1.5rem" }}>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--border-color)" }}
          />
        </div>
        
        <div style={{ marginBottom: "1.5rem" }}>
          <h4>Available Courses ({filteredCourses.length})</h4>
          
          {filteredCourses.length === 0 ? (
            <p>No courses match your search criteria.</p>
          ) : (
            <div style={{ maxHeight: "400px", overflowY: "auto" }}>
              {filteredCourses.map(course => (
                <div 
                  key={course.id}
                  style={{ 
                    padding: "1rem", 
                    borderBottom: "1px solid var(--border-color)",
                    display: "flex",
                    alignItems: "flex-start",
                    backgroundColor: selectedCourseIds.includes(course.id) ? "var(--primary-bg-color)" : "transparent"
                  }}
                >
                  <input
                    type="checkbox"
                    id={`course-${course.id}`}
                    checked={selectedCourseIds.includes(course.id)}
                    onChange={() => handleCourseSelection(course.id)}
                    style={{ marginRight: "1rem", marginTop: "0.25rem" }}
                  />
                  <div>
                    <label htmlFor={`course-${course.id}`} style={{ display: "block", fontWeight: "bold", cursor: "pointer" }}>
                      {course.id}: {course.name}
                    </label>
                    <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.875rem" }}>{course.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div style={{ marginBottom: "1rem" }}>
          <p><strong>Selected Courses:</strong> {selectedCourseIds.length}</p>
        </div>
      </div>
      
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="btn-secondary"
          style={{ flex: 1 }}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button 
          type="button" 
          onClick={handleSubmit}
          className="btn-primary" 
          style={{ flex: 1 }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Save Selections'}
        </button>
      </div>
    </div>
  );
};

export default MajorCoursesSelection;