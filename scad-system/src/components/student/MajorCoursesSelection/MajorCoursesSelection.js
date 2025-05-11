import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';
import { PageHeader, PageTitle } from '../../../styles/components';
import { mockMajorCourses } from '../../../data/mock/majorCourses';

const MajorCoursesSelection = ({ internship, studentMajor, onClose, onSave, selectedCourses = [] }) => {
  const { addNotification } = useNotifications();
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourseIds, setSelectedCourseIds] = useState(selectedCourses.map(course => course.id));
  const [searchTerm, setSearchTerm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedMajor, setSelectedMajor] = useState('');
  const [courses, setCourses] = useState(mockMajorCourses);
  
  useEffect(() => {
    // Fetch courses based on student's major
    // In a real app, this would be an API call
    const majorCourses = courses[studentMajor] || [];
    setAvailableCourses(majorCourses);
  }, [studentMajor, courses]);
  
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