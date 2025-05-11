import React, { useState, useEffect } from 'react';

const mockQuestions = {
  cs: [
    {
      id: 1,
      question: "What is the primary purpose of React's virtual DOM?",
      options: [
        "To directly manipulate the browser's DOM",
        "To improve performance by minimizing actual DOM updates",
        "To handle server-side rendering",
        "To manage component lifecycle methods"
      ],
      correctAnswer: 1,
      explanation: "The virtual DOM helps React optimize performance by batching and minimizing actual DOM updates."
    },
    {
      id: 2,
      question: "Which HTTP status code indicates a successful request?",
      options: [
        "200 OK",
        "404 Not Found",
        "500 Internal Server Error",
        "301 Moved Permanently"
      ],
      correctAnswer: 0
    },
    {
      id: 3,
      question: "What is the time complexity of a binary search algorithm?",
      options: [
        "O(n)",
        "O(n²)",
        "O(log n)",
        "O(1)"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Which of the following is NOT a JavaScript data type?",
      options: [
        "undefined",
        "boolean",
        "char",
        "symbol"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "What is the purpose of the 'key' prop in React lists?",
      options: [
        "To style list items",
        "To help React track list items efficiently",
        "To make the list sortable",
        "To set the item's visibility"
      ],
      correctAnswer: 1
    }
  ],
  marketing: [
    {
      id: 1,
      question: "What is a sales funnel?",
      options: [
        "A physical funnel used in retail stores",
        "A visual representation of the customer journey",
        "A marketing budget allocation tool",
        "A type of social media platform"
      ],
      correctAnswer: 1,
      explanation: "A sales funnel visualizes the stages a customer goes through before making a purchase."
    },
    {
      id: 2,
      question: "Which metric measures the percentage of website visitors who convert into customers?",
      options: [
        "Bounce Rate",
        "Conversion Rate",
        "Click-through Rate",
        "Page Views"
      ],
      correctAnswer: 1,
      explanation: "Conversion rate measures the percentage of visitors who complete a desired action."
    },
    {
      id: 3,
      question: "What is market segmentation?",
      options: [
        "Dividing products into categories",
        "Breaking down the market into distinct groups",
        "Analyzing competitors",
        "Setting product prices"
      ],
      correctAnswer: 1,
      explanation: "Market segmentation involves dividing a market into distinct groups with similar needs."
    },
    {
      id: 4,
      question: "What does ROI stand for in marketing?",
      options: [
        "Rate Of Interest",
        "Return On Investment",
        "Range Of Impact",
        "Risk Of Implementation"
      ],
      correctAnswer: 1,
      explanation: "ROI (Return On Investment) measures the profitability of marketing investments."
    },
    {
      id: 5,
      question: "Which social media platform is best for B2B marketing?",
      options: [
        "TikTok",
        "LinkedIn",
        "Instagram",
        "Snapchat"
      ],
      correctAnswer: 1,
      explanation: "LinkedIn is the most effective platform for B2B marketing due to its professional focus."
    }
  ],
  business: [
    {
      id: 1,
      question: "What is a SWOT analysis used for?",
      options: [
        "Software testing",
        "Evaluating business position and strategy",
        "Employee performance review",
        "Financial auditing"
      ],
      correctAnswer: 1,
      explanation: "SWOT analysis evaluates Strengths, Weaknesses, Opportunities, and Threats."
    },
    {
      id: 2,
      question: "What is the purpose of a business model canvas?",
      options: [
        "To design logos",
        "To visualize business structure and strategy",
        "To track employee attendance",
        "To manage inventory"
      ],
      correctAnswer: 1,
      explanation: "The business model canvas helps visualize and develop business models."
    },
    {
      id: 3,
      question: "What does MVP stand for in business context?",
      options: [
        "Most Valuable Player",
        "Minimum Viable Product",
        "Maximum Value Proposition",
        "Market Value Point"
      ],
      correctAnswer: 1,
      explanation: "MVP represents the simplest version of a product that can be released."
    },
    {
      id: 4,
      question: "What is the primary goal of change management?",
      options: [
        "To reduce costs",
        "To guide organizations through transitions",
        "To increase sales",
        "To hire new employees"
      ],
      correctAnswer: 1,
      explanation: "Change management helps organizations transition smoothly through changes."
    },
    {
      id: 5,
      question: "What is a key component of strategic planning?",
      options: [
        "Daily scheduling",
        "Vision and mission statements",
        "Employee training",
        "Product pricing"
      ],
      correctAnswer: 1,
      explanation: "Vision and mission statements guide strategic planning and decision-making."
    }
  ]
};

const mockAssessments = [
  {
    id: 1,
    type: 'cs',
    title: "CS Workshop Online Assessment",
    description: "Test your knowledge in web development, algorithms, and system design.",
    duration: "30 mins",
    totalQuestions: 5,
    skills: ["Web Development", "Algorithms", "System Design"],
    questions: mockQuestions.cs,
    status: "available"
  },
  {
    id: 2,
    type: 'marketing',
    title: "Digital Marketing Fundamentals",
    description: "Assess your understanding of modern marketing concepts and strategies.",
    duration: "25 mins",
    totalQuestions: 5,
    skills: ["Social Media", "Analytics", "Content Strategy"],
    questions: mockQuestions.marketing,
    status: "available"
  },
  {
    id: 3,
    type: 'business',
    title: "Business Strategy Assessment",
    description: "Evaluate your knowledge of business strategy and management principles.",
    duration: "35 mins",
    totalQuestions: 5,
    skills: ["Strategic Planning", "Business Models", "Change Management"],
    questions: mockQuestions.business,
    status: "available"
  }
];

const AssessmentCenter = () => {
  const [assessments] = useState(mockAssessments);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [currentScore, setCurrentScore] = useState(null);
  const [isScorePublic, setIsScorePublic] = useState(false);
  const [storedScores, setStoredScores] = useState(() => {
    const saved = localStorage.getItem('assessmentScores');
    return saved ? JSON.parse(saved) : {};
  });
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    localStorage.setItem('assessmentScores', JSON.stringify(storedScores));
  }, [storedScores]);

  const startAssessment = (assessment) => {
    setSelectedAssessment(assessment);
    setCurrentQuestion(0);
    setUserAnswers({});
    setShowResults(false);
    setShowAnswers(false);
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const calculateScore = () => {
    const questions = selectedAssessment.questions;
    let correct = 0;
    questions.forEach(question => {
      if (userAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return {
      score: Math.round((correct / questions.length) * 100),
      correctCount: correct,
      totalQuestions: questions.length
    };
  };

  const submitAssessment = () => {
    const result = calculateScore();
    setCurrentScore(result);
    setShowResults(true);
    
    setStoredScores(prev => ({
      ...prev,
      [selectedAssessment.id]: {
        assessmentId: selectedAssessment.id,
        title: selectedAssessment.title,
        score: result.score,
        correctCount: result.correctCount,
        totalQuestions: result.totalQuestions,
        date: new Date().toISOString(),
        answers: userAnswers,
        isScorePublic: isScorePublic
      }
    }));
  };

  const renderQuestion = (question) => {
    return (
      <div className="card" style={{ padding: "2rem", marginBottom: "1rem" }}>
        <h3 style={{ marginBottom: "1.5rem" }}>{question.question}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {question.options.map((option, index) => (
            <label
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "1rem",
                border: userAnswers[question.id] === index ? "2px solid #2196F3" : "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                checked={userAnswers[question.id] === index}
                onChange={() => handleAnswerSelect(question.id, index)}
                style={{ marginRight: "1rem" }}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
    );
  };

  if (showResults) {
    return (
      <div className="container">
        <div className="card" style={{ padding: "2rem", maxWidth: "800px", margin: "2rem auto" }}>
          <h2 style={{ marginBottom: "1.5rem", textAlign: "center" }}>Assessment Complete!</h2>
          <div style={{ 
            fontSize: "2rem",
            color: currentScore.score >= 80 ? "#4CAF50" : "#2196F3",
            margin: "1.5rem 0",
            textAlign: "center"
          }}>
            Score: {currentScore.correctCount}/{currentScore.totalQuestions} ({currentScore.score}%)
          </div>
          <div style={{ marginBottom: "2rem", textAlign: "center" }}>
            {currentScore.score >= 80 ? (
              <p style={{ color: "#4CAF50" }}>Excellent work! You've demonstrated strong understanding of the material.</p>
            ) : currentScore.score >= 60 ? (
              <p style={{ color: "#2196F3" }}>Good effort! Review the topics you missed to improve your understanding.</p>
            ) : (
              <p style={{ color: "#f44336" }}>Keep practicing! Focus on the areas where you need improvement.</p>
            )}
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <button
              className="btn-primary"
              onClick={() => setShowAnswers(!showAnswers)}
              style={{ width: "100%", marginBottom: "1rem" }}
            >
              {showAnswers ? "Hide Answers" : "Review Answers"}
            </button>

            {showAnswers && (
              <div style={{ marginTop: "2rem" }}>
                {selectedAssessment.questions.map((question, idx) => (
                  <div key={idx} className="card" style={{ 
                    padding: "1.5rem", 
                    marginBottom: "1rem",
                    border: userAnswers[question.id] === question.correctAnswer ? 
                      "2px solid #4CAF50" : "2px solid #f44336"
                  }}>
                    <h4 style={{ marginBottom: "1rem" }}>{question.question}</h4>
                    <div style={{ marginBottom: "1rem" }}>
                      <p style={{ color: "#666" }}>Your answer: {question.options[userAnswers[question.id]]}</p>
                      <p style={{ color: "#4CAF50" }}>Correct answer: {question.options[question.correctAnswer]}</p>
                    </div>
                    <p style={{ 
                      fontSize: "0.9rem", 
                      color: "#666",
                      fontStyle: "italic",
                      marginTop: "0.5rem" 
                    }}>
                      {question.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <label style={{ 
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1rem"
            }}>
              <input
                type="checkbox"
                checked={isScorePublic}
                onChange={() => setIsScorePublic(!isScorePublic)}
                style={{ marginRight: "0.5rem" }}
              />
              Make this score visible on my profile
            </label>
            
            <button
              className="btn-secondary"
              onClick={() => {
                setShowResults(false);
                setSelectedAssessment(null);
                setUserAnswers({});
              }}
            >
              Back to Assessments
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedAssessment) {
    const currentQ = selectedAssessment.questions[currentQuestion];
    return (
      <div className="container">
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            marginBottom: "2rem"
          }}>
            <h2>{selectedAssessment.title}</h2>
            <div>Question {currentQuestion + 1} of {selectedAssessment.questions.length}</div>
          </div>

          {renderQuestion(currentQ)}

          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            marginTop: "2rem"
          }}>
            <button
              className="btn-secondary"
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </button>
            
            {currentQuestion === selectedAssessment.questions.length - 1 ? (
              <button
                className="btn-primary"
                onClick={submitAssessment}
                disabled={Object.keys(userAnswers).length < selectedAssessment.questions.length}
              >
                Submit Assessment
              </button>
            ) : (
              <button
                className="btn-primary"
                onClick={() => setCurrentQuestion(prev => Math.min(selectedAssessment.questions.length - 1, prev + 1))}
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h1>Assessment Center</h1>
        <p>Take assessments to showcase your skills and get certified</p>
      </header>

      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "2rem",
        padding: "1rem"
      }}>
        {assessments.map(assessment => (
          <div key={assessment.id} className="card" style={{ padding: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>{assessment.title}</h3>
            <p style={{ marginBottom: "1rem", color: "#666" }}>{assessment.description}</p>
            
            <div style={{ marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
                <span style={{ marginRight: "0.5rem" }}>⏱️</span>
                <span>{assessment.duration}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center" }}>
                <span style={{ marginRight: "0.5rem" }}>❓</span>
                <span>{assessment.totalQuestions} questions</span>
              </div>
              {storedScores[assessment.id] && (
                <div style={{ 
                  display: "flex", 
                  alignItems: "center",
                  marginTop: "0.5rem",
                  color: storedScores[assessment.id].score >= 80 ? "#4CAF50" : "#2196F3"
                }}>
                  <span style={{ marginRight: "0.5rem" }}>🏆</span>
                  <span>Previous Score: {storedScores[assessment.id].score}%</span>
                </div>
              )}
            </div>

            <div style={{ 
              display: "flex", 
              flexWrap: "wrap", 
              gap: "0.5rem", 
              marginBottom: "1.5rem" 
            }}>
              {assessment.skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: "#e3f2fd",
                    color: "#2196F3",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "15px",
                    fontSize: "0.875rem"
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <button
              className="btn-primary"
              onClick={() => startAssessment(assessment)}
              style={{ width: "100%" }}
            >
              {storedScores[assessment.id] ? "Retake Assessment" : "Start Assessment"}
            </button>

            {storedScores[assessment.id] && (
              <p style={{ 
                fontSize: "0.875rem", 
                color: "#666", 
                marginTop: "0.5rem",
                textAlign: "center"
              }}>
                Last taken: {new Date(storedScores[assessment.id].date).toLocaleDateString()}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssessmentCenter;
