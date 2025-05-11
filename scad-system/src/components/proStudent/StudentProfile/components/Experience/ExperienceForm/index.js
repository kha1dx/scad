import React, { useState, useEffect } from 'react';
import { calculateDuration } from '../../../../../../utils/dateUtils';
import './styles.css';

const ExperienceForm = ({ experience, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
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
  });

  useEffect(() => {
    if (experience) {
      setFormData({
        ...experience,
        skills: experience.skills.join(', '),
        endDate: experience.isCurrent ? '' : experience.endDate
      });
    }
  }, [experience]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      // Clear end date when marking as current
      ...(name === 'isCurrent' && checked ? { endDate: '' } : {})
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formattedData = {
      ...formData,
      skills: formData.skills.split(',').map(skill => skill.trim()).filter(Boolean),
      duration: calculateDuration(formData.startDate, formData.endDate, formData.isCurrent)
    };
    onSubmit(formattedData);
  };

  return (
    <form className="experience-form" onSubmit={handleFormSubmit}>
      <div className="form-group">
        <label htmlFor="type">Experience Type</label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="internship">Internship</option>
          <option value="partTime">Part-time Job</option>
          <option value="fullTime">Full-time Job</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="company">Company</label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">Start Date</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End Date</label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            disabled={formData.isCurrent}
            required={!formData.isCurrent}
          />
        </div>
      </div>

      <div className="form-group checkbox">
        <input
          type="checkbox"
          id="isCurrent"
          name="isCurrent"
          checked={formData.isCurrent}
          onChange={handleChange}
        />
        <label htmlFor="isCurrent">I currently work here</label>
      </div>

      <div className="form-group">
        <label htmlFor="responsibilities">Responsibilities</label>
        <textarea
          id="responsibilities"
          name="responsibilities"
          value={formData.responsibilities}
          onChange={handleChange}
          required
          rows="4"
        />
      </div>

      <div className="form-group">
        <label htmlFor="skills">Skills (comma-separated)</label>
        <input
          type="text"
          id="skills"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="achievements">Achievements</label>
        <textarea
          id="achievements"
          name="achievements"
          value={formData.achievements}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {experience ? 'Update Experience' : 'Add Experience'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ExperienceForm; 