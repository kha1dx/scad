import React from 'react';
import { useForm } from '../../../../../hooks/useForm';
import './styles.css';

const validateExperienceForm = (values) => {
  const errors = {};
  
  if (!values.title?.trim()) errors.title = "Title is required";
  if (!values.company?.trim()) errors.company = "Company is required";
  if (!values.startDate?.trim()) errors.startDate = "Start date is required";
  if (!values.responsibilities?.trim()) errors.responsibilities = "Responsibilities are required";
  
  return errors;
};

const ExperienceForm = ({ 
  initialValues = {
    type: 'internship',
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    responsibilities: '',
    skills: '',
    achievements: ''
  },
  onSubmit,
  onCancel
}) => {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    setValues
  } = useForm(initialValues, validateExperienceForm);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateExperienceForm(values);
    
    if (Object.keys(validationErrors).length === 0) {
      const skillsArray = values.skills
        ? values.skills.split(',').map(skill => skill.trim())
        : [];
      
      onSubmit({
        ...values,
        skills: skillsArray
      });
    }
  };

  return (
    <div className="experience-form">
      <h3>{initialValues.id ? 'Edit Experience' : 'Add New Experience'}</h3>
      
      <form onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="experienceType">Experience Type</label>
          <select
            id="experienceType"
            name="type"
            value={values.type}
            onChange={handleChange}
          >
            <option value="internship">Internship</option>
            <option value="partTime">Part-time Job</option>
            <option value="volunteer">Volunteer Work</option>
            <option value="project">Project</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g., Frontend Developer Intern"
            value={values.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <div className="error-message">{errors.title}</div>}
        </div>
        
        <div className="form-group">
          <label htmlFor="company">Company/Organization</label>
          <input
            type="text"
            id="company"
            name="company"
            placeholder="e.g., Tech Solutions Inc."
            value={values.company}
            onChange={handleChange}
            className={errors.company ? 'error' : ''}
          />
          {errors.company && <div className="error-message">{errors.company}</div>}
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location (optional)</label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g., Cairo, Egypt or Remote"
            value={values.location}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={values.startDate}
              onChange={handleChange}
              className={errors.startDate ? 'error' : ''}
            />
            {errors.startDate && <div className="error-message">{errors.startDate}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="endDate">End Date (leave empty if current)</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={values.endDate}
              onChange={handleChange}
              disabled={values.isCurrent}
            />
          </div>
        </div>
        
        {values.type === 'internship' && (
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isCurrent"
                checked={values.isCurrent}
                onChange={(e) => {
                  const isChecked = e.target.checked;
                  setValues({
                    ...values,
                    isCurrent: isChecked,
                    endDate: isChecked ? '' : values.endDate
                  });
                }}
              />
              <span>This is my current internship</span>
            </label>
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="responsibilities">Responsibilities and Achievements</label>
          <textarea
            id="responsibilities"
            name="responsibilities"
            rows="4"
            placeholder="Describe your key responsibilities and achievements"
            value={values.responsibilities}
            onChange={handleChange}
            className={errors.responsibilities ? 'error' : ''}
          ></textarea>
          {errors.responsibilities && <div className="error-message">{errors.responsibilities}</div>}
        </div>
        
        <div className="form-group">
          <label htmlFor="skills">Skills (comma separated)</label>
          <input
            type="text"
            id="skills"
            name="skills"
            placeholder="e.g., React, JavaScript, Project Management"
            value={values.skills}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="achievements">Achievements (optional)</label>
          <textarea
            id="achievements"
            name="achievements"
            rows="2"
            placeholder="Describe your achievements"
            value={values.achievements}
            onChange={handleChange}
          ></textarea>
        </div>
        
        <div className="form-actions">
          <button 
            type="button"
            className="btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="btn-primary"
          >
            {initialValues.id ? 'Update Experience' : 'Add Experience'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExperienceForm; 