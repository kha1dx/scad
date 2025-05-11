import React, { useState } from 'react';

const mockAssessments = [
  {
    id: 1,
    title: 'Technical Skills Assessment',
    description: 'Test your knowledge in web development, algorithms, and system design.',
    duration: '60 mins',
    totalQuestions: 40,
    skills: ['Web Development', 'Algorithms', 'System Design'],
    status: 'available'
  },
  {
    id: 2,
    title: 'Soft Skills Evaluation',
    description: 'Assess your communication, leadership, and problem-solving abilities.',
    duration: '45 mins',
    totalQuestions: 30,
    skills: ['Communication', 'Leadership', 'Problem Solving'],
    status: 'available'
  }
];

const AssessmentCenter = () => {
  const [assessments, setAssessments] = useState(mockAssessments);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [currentScore, setCurrentScore] = useState(null);
  const [isScorePublic, setIsScorePublic] = useState(false);

  const startAssessment = (assessment) => {
    setSelectedAssessment(assessment);
  };

  const completeAssessment = () => {
    // Simulate assessment completion with a random score
    const score = Math.floor(Math.random() * 41) + 60; // Score between 60-100
    setCurrentScore(score);
    setShowResults(true);
  };

  const toggleScoreVisibility = () => {
    setIsScorePublic(!isScorePublic);
  };

  if (showResults) {
    return (
      <div className="container">
        <div className="card" style={{ padding: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Assessment Complete!</h2>
            <div style={{ 
              fontSize: '3rem', 
              color: currentScore >= 80 ? '#4CAF50' : '#2196F3',
              margin: '1.5rem 0'
            }}>
              {currentScore}%
            </div>
            <p>You've completed the {selectedAssessment.title}</p>
            
            <div style={{ marginTop: '2rem' }}>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                marginBottom: '1rem' 
              }}>
                <input
                  type="checkbox"
                  checked={isScorePublic}
                  onChange={toggleScoreVisibility}
                  style={{ marginRight: '0.5rem' }}
                />
                Make this score visible on my profile
              </label>
              
              <button
                className="btn-primary"
                onClick={() => {
                  setShowResults(false);
                  setSelectedAssessment(null);
                }}
                style={{ marginTop: '1rem' }}
              >
                Back to Assessments
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedAssessment) {
    return (
      <div className="container">
        <div className="card" style={{ padding: '2rem', maxWidth: '800px', margin: '2rem auto' }}>
          <h2>{selectedAssessment.title}</h2>
          <p>{selectedAssessment.description}</p>
          
          <div style={{ marginTop: '2rem' }}>
            <h3>Assessment Details</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Duration:</strong> {selectedAssessment.duration}
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Questions:</strong> {selectedAssessment.totalQuestions}
              </li>
              <li>
                <strong>Skills Tested:</strong> {selectedAssessment.skills.join(', ')}
              </li>
            </ul>
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              className="btn-secondary"
              onClick={() => setSelectedAssessment(null)}
            >
              Back
            </button>
            <button
              className="btn-primary"
              onClick={completeAssessment}
            >
              Start Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1>Assessment Center</h1>
        <p>Take assessments to showcase your skills and get certified</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem',
        padding: '1rem'
      }}>
        {assessments.map(assessment => (
          <div key={assessment.id} className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>{assessment.title}</h3>
            <p style={{ marginBottom: '1rem', color: '#666' }}>{assessment.description}</p>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ marginRight: '0.5rem' }}>⏱️</span>
                <span>{assessment.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ marginRight: '0.5rem' }}>❓</span>
                <span>{assessment.totalQuestions} questions</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {assessment.skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: '#e3f2fd',
                    color: '#2196F3',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '15px',
                    fontSize: '0.875rem'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <button
              className="btn-primary"
              onClick={() => startAssessment(assessment)}
              style={{ width: '100%' }}
            >
              Take Assessment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssessmentCenter;
