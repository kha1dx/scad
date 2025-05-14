import React, { useState } from 'react';
import { useNotifications } from '../../../contexts/NotificationContext';

const CompanyEvaluation = ({ internship, onClose, onSave, existingEvaluation }) => {
  const { addNotification } = useNotifications();
  
  const initialEvaluation = existingEvaluation || {
    overallRating: 0,
    workEnvironment: 0,
    mentorship: 0,
    learningOpportunities: 0,
    workLifeBalance: 0,
    feedback: '',
    strengths: '',
    areasForImprovement: '',
    recommendToOthers: null,
    anonymous: false
  };
  
  const [evaluation, setEvaluation] = useState(initialEvaluation);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleRatingChange = (field, value) => {
    setEvaluation(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setEvaluation(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    const requiredRatings = ['overallRating', 'workEnvironment', 'mentorship', 'learningOpportunities', 'workLifeBalance'];
    
    requiredRatings.forEach(field => {
      if (evaluation[field] === 0) {
        newErrors[field] = 'Please provide a rating';
      }
    });
    
    if (!evaluation.feedback.trim()) {
      newErrors.feedback = 'Please provide overall feedback';
    }
    
    if (!evaluation.strengths.trim()) {
      newErrors.strengths = 'Please describe at least one strength';
    }
    
    if (!evaluation.areasForImprovement.trim()) {
      newErrors.areasForImprovement = 'Please suggest at least one area for improvement';
    }
    
    if (evaluation.recommendToOthers === null) {
      newErrors.recommendToOthers = 'Please indicate whether you would recommend this company';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addNotification({
        title: "Validation Error",
        message: "Please fill out all required fields before submitting.",
        type: "error"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSave(evaluation);
      
      addNotification({
        title: "Evaluation Submitted",
        message: existingEvaluation 
          ? "Your evaluation has been updated successfully." 
          : "Thank you for your feedback! Your evaluation has been submitted.",
        type: "success"
      });
    }, 1000);
  };
  
  const RatingStars = ({ name, value, onChange, error }) => (
    <div className={`rating-stars ${error ? 'has-error' : ''}`}>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={`star ${star <= value ? 'selected' : ''}`}
          onClick={() => onChange(name, star)}
          style={{
            cursor: 'pointer',
            fontSize: '1.5rem',
            color: star <= value ? '#ffb400' : '#ccc',
            marginRight: '0.25rem'
          }}
        >
          ★
        </span>
      ))}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
  
  return (
    <div className="evaluation-form">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>{existingEvaluation ? 'Edit Company Evaluation' : 'Company Evaluation'}</h2>
        <button 
          onClick={onClose} 
          style={{ backgroundColor: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
        >
          &times;
        </button>
      </div>
      
      <div className="internship-info" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img 
            src={internship.company.logo} 
            alt={`${internship.company.name} logo`} 
            style={{ width: '60px', height: '60px', borderRadius: '4px' }}
          />
          <div>
            <h3>{internship.company.name}</h3>
            <p>{internship.position}</p>
            <p><small>{internship.startDate} to {internship.endDate}</small></p>
          </div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Ratings</h3>
          <p><small>Rate your experience from 1 (poor) to 5 (excellent)</small></p>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Overall Experience</label>
            <RatingStars 
              name="overallRating" 
              value={evaluation.overallRating}
              onChange={handleRatingChange}
              error={errors.overallRating}
            />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label>Work Environment</label>
              <RatingStars 
                name="workEnvironment" 
                value={evaluation.workEnvironment}
                onChange={handleRatingChange}
                error={errors.workEnvironment}
              />
            </div>
            
            <div>
              <label>Mentorship</label>
              <RatingStars 
                name="mentorship" 
                value={evaluation.mentorship}
                onChange={handleRatingChange}
                error={errors.mentorship}
              />
            </div>
            
            <div>
              <label>Learning Opportunities</label>
              <RatingStars 
                name="learningOpportunities" 
                value={evaluation.learningOpportunities}
                onChange={handleRatingChange}
                error={errors.learningOpportunities}
              />
            </div>
            
            <div>
              <label>Work-Life Balance</label>
              <RatingStars 
                name="workLifeBalance" 
                value={evaluation.workLifeBalance}
                onChange={handleRatingChange}
                error={errors.workLifeBalance}
              />
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <h3>Detailed Feedback</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="feedback">Overall Feedback</label>
            <textarea 
              id="feedback" 
              name="feedback" 
              value={evaluation.feedback} 
              onChange={handleInputChange}
              placeholder="Please share your overall experience and impression of the company"
              rows={4}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.feedback && <p className="error-message">{errors.feedback}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="strengths">Company Strengths</label>
            <textarea 
              id="strengths" 
              name="strengths" 
              value={evaluation.strengths} 
              onChange={handleInputChange}
              placeholder="What were the strengths or positive aspects of your internship experience?"
              rows={3}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.strengths && <p className="error-message">{errors.strengths}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="areasForImprovement">Areas for Improvement</label>
            <textarea 
              id="areasForImprovement" 
              name="areasForImprovement" 
              value={evaluation.areasForImprovement} 
              onChange={handleInputChange}
              placeholder="What aspects of the internship experience could be improved?"
              rows={3}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
            {errors.areasForImprovement && <p className="error-message">{errors.areasForImprovement}</p>}
          </div>
        </div>
        
        <div className="form-section">
          <h3>Final Thoughts</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Would you recommend this company to other students?</label>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="recommendToOthers" 
                  value="yes"
                  checked={evaluation.recommendToOthers === 'yes'}
                  onChange={handleInputChange}
                />
                Yes
              </label>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="recommendToOthers" 
                  value="no"
                  checked={evaluation.recommendToOthers === 'no'}
                  onChange={handleInputChange}
                />
                No
              </label>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="recommendToOthers" 
                  value="unsure"
                  checked={evaluation.recommendToOthers === 'unsure'}
                  onChange={handleInputChange}
                />
                Not sure
              </label>
            </div>
            {errors.recommendToOthers && <p className="error-message">{errors.recommendToOthers}</p>}
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input 
                type="checkbox" 
                name="anonymous" 
                checked={evaluation.anonymous}
                onChange={handleInputChange}
              />
              Submit this evaluation anonymously
            </label>
            <p><small>
              If selected, your name will not be associated with this evaluation. 
              The SCAD office will still be able to verify that you completed an evaluation, 
              but your specific feedback will remain anonymous.
            </small></p>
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
            {isSubmitting ? 'Submitting...' : (existingEvaluation ? 'Update Evaluation' : 'Submit Evaluation')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyEvaluation;