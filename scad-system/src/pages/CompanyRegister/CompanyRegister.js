import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompanyRegister = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    companySize: '',
    email: '',
    password: '',
    logo: null,
    documents: []
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  const handleFileChange = (e) => {
    const { id, files } = e.target;
    if (id === 'documents') {
      setFormData(prevState => ({
        ...prevState,
        [id]: Array.from(files)
      }));
    } else {
      setFormData(prevState => ({
        ...prevState,
        [id]: files[0]
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '700px', margin: '50px auto' }}>
        <h2 className="text-center">Register as a Company</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="companyName">Company Name</label>
            <input 
              type="text" 
              id="companyName" 
              required 
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="industry">Industry</label>
            <select 
              id="industry" 
              required
              value={formData.industry}
              onChange={handleChange}
            >
              <option value="">Select an industry</option>
              <option value="technology">Technology</option>
              <option value="finance">Finance</option>
              <option value="healthcare">Healthcare</option>
              <option value="education">Education</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="retail">Retail</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="companySize">Company Size</label>
            <select 
              id="companySize" 
              required
              value={formData.companySize}
              onChange={handleChange}
            >
              <option value="">Select company size</option>
              <option value="small">Small (50 employees or less)</option>
              <option value="medium">Medium (more than 50, less than or equal to 100 employees)</option>
              <option value="large">Large (more than 100, less than or equal to 500 employees)</option>
              <option value="corporate">Corporate (more than 500 employees)</option>
            </select>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email">Official Company Email</label>
            <input 
              type="email" 
              id="email" 
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="logo">Company Logo</label>
            <input 
              type="file" 
              id="logo" 
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="documents">Tax Documents</label>
            <input 
              type="file" 
              id="documents" 
              multiple 
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            <small style={{ display: 'block', marginTop: '0.25rem' }}>
              Please upload documents proving your company is legitimate (such as tax documents)
            </small>
          </div>
          <button type="submit" style={{ width: '100%' }}>Register</button>
        </form>
        <p className="text-center" style={{ marginTop: '1rem' }}>
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default CompanyRegister;