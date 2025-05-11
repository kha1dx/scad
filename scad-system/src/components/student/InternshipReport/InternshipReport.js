import React, { useState, useEffect } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';

const InternshipReport = ({ internship, onClose, onSave, existingReport }) => {
  const { addNotification } = useNotifications();
  
  const [report, setReport] = useState({
    title: '',
    summary: '',
    learningOutcomes: '',
    challenges: '',
    solutions: '',
    skillsGained: [],
    futureApplications: '',
    advisorFeedback: '',
    attachments: []
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  
  // Skills list suggestions
  const suggestedSkills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL', 'Data Analysis',
    'UI/UX Design', 'Project Management', 'Agile', 'Communication', 'Teamwork',
    'Problem Solving', 'Critical Thinking', 'Time Management', 'Leadership'
  ];
  
  // Initialize form with existing report if provided
  useEffect(() => {
    if (existingReport) {
      setReport(existingReport);
    } else if (internship) {
      // Initialize title with internship info
      setReport(prev => ({
        ...prev,
        title: `Internship Report: ${internship.position} at ${internship.company.name}`
      }));
    }
  }, [existingReport, internship]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setReport(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleSkillInputChange = (e) => {
    setSkillInput(e.target.value);
  };
  
  const addSkill = () => {
    if (skillInput.trim() === '') return;
    
    if (!report.skillsGained.includes(skillInput.trim())) {
      setReport(prev => ({
        ...prev,
        skillsGained: [...prev.skillsGained, skillInput.trim()]
      }));
    }
    
    setSkillInput('');
  };
  
  const removeSkill = (skill) => {
    setReport(prev => ({
      ...prev,
      skillsGained: prev.skillsGained.filter(s => s !== skill)
    }));
  };
  
  const addSuggestedSkill = (skill) => {
    if (!report.skillsGained.includes(skill)) {
      setReport(prev => ({
        ...prev,
        skillsGained: [...prev.skillsGained, skill]
      }));
    }
  };
  
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Check file types and sizes
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(file.type)) {
        addNotification({
          title: "Invalid File",
          message: `${file.name} is not a supported file type. Please upload PDF or DOC/DOCX files.`,
          type: "error"
        });
        return false;
      }
      
      if (file.size > maxSize) {
        addNotification({
          title: "File Too Large",
          message: `${file.name} exceeds the 5MB limit.`,
          type: "error"
        });
        return false;
      }
      
      return true;
    });
    
    if (validFiles.length > 0) {
      setReport(prev => ({
        ...prev,
        attachments: [...prev.attachments, ...validFiles]
      }));
    }
  };
  
  const removeAttachment = (index) => {
    setReport(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!report.title.trim()) {
      newErrors.title = 'Report title is required';
    }
    
    if (!report.summary.trim() || report.summary.length < 100) {
      newErrors.summary = 'Summary should be at least 100 characters';
    }
    
    if (!report.learningOutcomes.trim()) {
      newErrors.learningOutcomes = 'Learning outcomes are required';
    }
    
    if (!report.challenges.trim()) {
      newErrors.challenges = 'Challenges section is required';
    }
    
    if (!report.solutions.trim()) {
      newErrors.solutions = 'Solutions section is required';
    }
    
    if (report.skillsGained.length === 0) {
      newErrors.skillsGained = 'At least one skill is required';
    }
    
    if (!report.futureApplications.trim()) {
      newErrors.futureApplications = 'Future applications section is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addNotification({
        title: "Validation Error",
        message: "Please fix the errors in the form before submitting.",
        type: "error"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      // Create a copy of the report with file info instead of file objects
      // In a real app, you'd upload the files and get URLs or IDs
      const reportForSaving = {
        ...report,
        attachments: report.attachments.map(file => ({
          name: file.name,
          size: file.size,
          type: file.type,
          lastModified: file.lastModified,
          // In a real app, this would be replaced with a URL or file ID
          url: URL.createObjectURL(file)
        }))
      };
      
      onSave(reportForSaving);
      
      addNotification({
        title: "Report Saved",
        message: existingReport 
          ? "Your report has been updated successfully." 
          : "Your report has been submitted successfully and is pending review.",
        type: "success"
      });
    }, 1500);
  };
  
  return (
    <div className="report-form">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>{existingReport ? 'Edit Internship Report' : 'New Internship Report'}</h2>
        <button 
          onClick={onClose} 
          style={{ backgroundColor: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
        >
          &times;
        </button>
      </div>
      
      <div className="internship-info" style={{ marginBottom: '1.5rem' }}>
        <h3>Internship Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <p><strong>Company:</strong> {internship.company.name}</p>
            <p><strong>Position:</strong> {internship.position}</p>
          </div>
          <div>
            <p><strong>Duration:</strong> {internship.duration} months</p>
            <p><strong>Dates:</strong> {internship.startDate} to {internship.endDate}</p>
          </div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="title">Report Title</label>
            <input 
              type="text" 
              id="title" 
              name="title" 
              value={report.title} 
              onChange={handleChange}
              placeholder="Enter a title for your report"
              style={{ width: '100%', padding: '0.5rem' }}
            />
            {errors.title && <p className="error-message">{errors.title}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="summary">Executive Summary</label>
            <textarea 
              id="summary" 
              name="summary" 
              value={report.summary} 
              onChange={handleChange}
              placeholder="Provide a brief summary of your internship experience, responsibilities, and key achievements"
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.summary && <p className="error-message">{errors.summary}</p>}
            <small>Minimum 100 characters. Current: {report.summary.length}</small>
          </div>
        </div>
        
        <div className="form-section">
          <h3>Learning & Development</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="learningOutcomes">Learning Outcomes</label>
            <textarea 
              id="learningOutcomes" 
              name="learningOutcomes" 
              value={report.learningOutcomes} 
              onChange={handleChange}
              placeholder="Describe what you learned during your internship. Include technical and soft skills."
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.learningOutcomes && <p className="error-message">{errors.learningOutcomes}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="challenges">Challenges Faced</label>
            <textarea 
              id="challenges" 
              name="challenges" 
              value={report.challenges} 
              onChange={handleChange}
              placeholder="Describe the main challenges you encountered during your internship."
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.challenges && <p className="error-message">{errors.challenges}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="solutions">Solutions & Approaches</label>
            <textarea 
              id="solutions" 
              name="solutions" 
              value={report.solutions} 
              onChange={handleChange}
              placeholder="Explain how you addressed the challenges mentioned above."
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.solutions && <p className="error-message">{errors.solutions}</p>}
          </div>
        </div>
        
        <div className="form-section">
          <h3>Skills & Applications</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Skills Gained</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
              {report.skillsGained.map((skill, index) => (
                <div key={index} style={{
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 0.25rem'
                    }}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <input 
                type="text" 
                value={skillInput} 
                onChange={handleSkillInputChange}
                placeholder="Add a skill"
                style={{ flex: 1, padding: '0.5rem' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill();
                  }
                }}
              />
              <button 
                type="button" 
                onClick={addSkill}
                className="btn-secondary"
              >
                Add
              </button>
            </div>
            
            {errors.skillsGained && <p className="error-message">{errors.skillsGained}</p>}
            
            <div>
              <p><small>Suggested skills:</small></p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {suggestedSkills
                  .filter(skill => !report.skillsGained.includes(skill))
                  .slice(0, 10)
                  .map((skill, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => addSuggestedSkill(skill)}
                      style={{
                        backgroundColor: 'var(--secondary-color)',
                        color: 'white',
                        border: 'none',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                      }}
                    >
                      + {skill}
                    </button>
                  ))}
              </div>
            </div>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="futureApplications">Future Applications</label>
            <textarea 
              id="futureApplications" 
              name="futureApplications" 
              value={report.futureApplications} 
              onChange={handleChange}
              placeholder="Explain how you plan to apply what you've learned in your future studies or career."
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.futureApplications && <p className="error-message">{errors.futureApplications}</p>}
          </div>
        </div>
        
        <div className="form-section">
          <h3>Feedback & Additional Information</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="advisorFeedback">Academic Advisor Feedback (Optional)</label>
            <textarea 
              id="advisorFeedback" 
              name="advisorFeedback" 
              value={report.advisorFeedback} 
              onChange={handleChange}
              placeholder="If you've discussed your internship with your academic advisor, include their feedback here."
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Attachments</label>
            <div style={{ marginBottom: '0.5rem' }}>
              <input 
                type="file"
                id="attachments"
                onChange={handleFileChange}
                multiple
                accept=".pdf,.doc,.docx"
                style={{ display: 'none' }}
              />
              <label 
                htmlFor="attachments" 
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Upload Files
              </label>
              <small style={{ marginLeft: '0.5rem' }}>
                (PDF, DOC, DOCX files only, max 5MB each)
              </small>
            </div>
            
            {report.attachments.length > 0 && (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {report.attachments.map((file, index) => (
                  <li 
                    key={index} 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem',
                      marginBottom: '0.5rem',
                      backgroundColor: 'rgba(0, 0, 0, 0.05)',
                      borderRadius: '4px'
                    }}
                  >
                    <div>
                      <strong>{file.name}</strong>
                      <span style={{ marginLeft: '0.5rem', color: 'var(--text-secondary)' }}>
                        ({(file.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => removeAttachment(index)}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: 'var(--danger-color)',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (existingReport ? 'Update Report' : 'Submit Report')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InternshipReport;