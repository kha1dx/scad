import React, { useState, useEffect } from 'react';
import './StudentProfile.css';

// Mock user profile data with enhanced internship, part-time job, and college activity examples
const mockStudentProfile = {
  personalInfo: {
    name: "Ahmed Khaled",
    email: "ahmed.khaled@student.edu",
    phoneNumber: "+20 100 123 4567",
    dateOfBirth: "1999-05-15",
    gender: "Male",
    profileImage: "https://via.placeholder.com/150"
  },
  academicInfo: {
    university: "Cairo University",
    faculty: "Faculty of Engineering",
    major: "Computer Engineering",
    semester: 6,
    graduationYear: "2026",
    gpa: "3.7"
  },
  jobPreferences: {
    interests: ["Web Development", "Mobile Apps", "UI/UX Design"],
    preferredIndustries: ["Technology", "Finance", "E-commerce"],
    preferredLocations: ["Cairo", "Remote"],
    preferredWorkTypes: ["Full-time", "Internship"],
    skillsInterests: ["JavaScript", "React", "UI Design"],
    careerGoals: "To become a full-stack developer in a tech company, focusing on creating user-friendly interfaces and scalable backend solutions."
  },
  experience: [
    {
      id: 1,
      type: "internship",
      title: "Frontend Developer Intern",
      company: "Tech Solutions Inc.",
      location: "Cairo, Egypt",
      startDate: "2025-03-01",
      endDate: "",
      isCurrent: true,
      duration: "2 months (Current)",
      responsibilities: "Developing responsive UI components using React. Collaborating with the design team to implement pixel-perfect interfaces. Participating in code reviews and team meetings. Optimizing application performance by implementing lazy loading and code splitting.",
      skills: ["React", "JavaScript", "CSS", "Git"],
      achievements: "Implemented a feature that improved page load times by 30%. Working on redesigning the company's admin dashboard."
    },
    {
      id: 2,
      type: "partTime",
      title: "Junior Web Developer",
      company: "Digital Marketing Agency",
      location: "Remote",
      startDate: "2023-09-01",
      endDate: "2024-01-15",
      duration: "4.5 months",
      responsibilities: "Built and maintained websites for small business clients. Implemented SEO best practices. Created responsive designs across multiple devices. Handled client communication and requirement gathering.",
      skills: ["HTML", "CSS", "WordPress", "SEO"],
      achievements: "Successfully delivered 5 client websites ahead of schedule. Increased organic traffic by 45% on average for client websites."
    },
    {
      id: 3,
      type: "internship",
      title: "Software Engineering Intern",
      company: "Global Tech Solutions",
      location: "Alexandria, Egypt",
      startDate: "2023-05-15",
      endDate: "2023-08-15",
      duration: "3 months",
      responsibilities: "Assisted in the development of backend services using Node.js and Express. Wrote unit tests for existing codebase. Participated in daily stand-up meetings and sprint planning sessions. Documented API endpoints for the development team.",
      skills: ["Node.js", "Express", "MongoDB", "Jest"],
      achievements: "Contributed to an internal tool that reduced reporting time by 50%. Co-authored a pull request that fixed 3 critical bugs."
    },
    {
      id: 4,
      type: "partTime",
      title: "Technical Support Assistant",
      company: "University IT Department",
      location: "Cairo University",
      startDate: "2022-10-01",
      endDate: "2023-04-30",
      duration: "7 months",
      responsibilities: "Provided technical support to students and faculty members. Troubleshot hardware and software issues. Maintained computer labs and equipment. Assisted in network maintenance and configuration.",
      skills: ["Technical Support", "Troubleshooting", "Computer Hardware", "Windows/Mac OS"],
      achievements: "Developed a knowledge base that reduced recurring support tickets by 25%. Recognized for excellent service in departmental review."
    }
  ],
  activities: [
    {
      id: 1,
      title: "Web Development Club",
      organization: "Cairo University",
      startDate: "2023-09-01",
      endDate: "Present",
      description: "Leading a club of 30+ students interested in web development. Organizing weekly workshops and coding sessions. Bringing in industry professionals for guest lectures. Mentoring new members in web technologies.",
      role: "President",
      achievements: "Increased membership by 40% in one semester. Organized the university's first hackathon with 100+ participants. Established partnerships with 3 tech companies for internship opportunities."
    },
    {
      id: 2,
      title: "Hackathon Participant",
      organization: "Cairo Technology Week",
      startDate: "2024-02-15",
      endDate: "2024-02-17",
      description: "Participated in a 48-hour hackathon focused on developing solutions for urban transportation challenges. Led a team of 4 engineering students. Designed and implemented a mobile app prototype for carpooling optimization.",
      role: "Team Leader",
      achievements: "Won 3rd place among 50 competing teams. Received special recognition for UI/UX design."
    },
    {
      id: 3,
      title: "Robotics Competition",
      organization: "Engineering Students Association",
      startDate: "2023-03-10",
      endDate: "2023-03-12",
      description: "Participated in the annual robotics competition designing an autonomous robot that could navigate through obstacles and perform specific tasks. Handled the programming and control systems for the robot.",
      role: "Programming Lead",
      achievements: "Won 1st place in the navigation challenge category. Featured in the university newsletter."
    },
    {
      id: 4,
      title: "Volunteer Teaching Assistant",
      organization: "Community Learning Center",
      startDate: "2022-06-01",
      endDate: "2022-08-30",
      description: "Volunteered as a teaching assistant for introductory programming courses for high school students. Prepared and delivered lessons on Python programming fundamentals. Helped students work through programming assignments and projects.",
      role: "Teaching Assistant",
      achievements: "Received perfect satisfaction scores from student evaluations. Developed a simplified curriculum that was adopted by the center for future sessions."
    }
  ],
  assessmentScores: [] // Will be populated from localStorage
};

const StudentProfile = ({ defaultTab = 'jobPreferences' }) => {
  // Initialize state with mock data
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [editingExperience, setEditingExperience] = useState(null);
  const [editingActivity, setEditingActivity] = useState(null);
  const [showAddExperience, setShowAddExperience] = useState(false);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  // New states for internship filtering and selection
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [dateSort, setDateSort] = useState('newest');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [showInternshipDetails, setShowInternshipDetails] = useState(false);

  // Form state for job preferences
  const [jobPreferencesForm, setJobPreferencesForm] = useState({
    newInterest: '',
    newIndustry: '',
    newLocation: '',
    newWorkType: '',
    newSkill: '',
    careerGoals: profile?.jobPreferences?.careerGoals || ''
  });

  // Form state for new experience
  const [experienceForm, setExperienceForm] = useState({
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

  // Form state for new activity
  const [activityForm, setActivityForm] = useState({
    title: '',
    organization: '',
    startDate: '',
    endDate: '',
    description: '',
    role: '',
    achievements: ''
  });

  useEffect(() => {
    // Simulate API call to fetch profile data
    setTimeout(() => {
      // Load assessment scores from localStorage
      const savedScores = localStorage.getItem('assessmentScores');
      const parsedScores = savedScores ? JSON.parse(savedScores) : {};
      
      // Filter only public scores and format them for display
      const publicScores = Object.values(parsedScores)
        .filter(score => score.isScorePublic)
        .map(score => ({
          id: score.assessmentId,
          title: score.title,
          score: score.score,
          correctCount: score.correctCount,
          totalQuestions: score.totalQuestions,
          date: new Date(score.date),
        }));

      setProfile({
        ...mockStudentProfile,
        assessmentScores: publicScores
      });
      setLoading(false);
    }, 1000);
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Filter internships based on status and date
  const filterInternships = () => {
    if (!profile || !profile.experience) return [];
    
    // Filter all experiences to get only internships
    let filteredExperiences = profile.experience.filter(exp => exp.type === 'internship');
    
    // Apply status filter
    if (experienceFilter === 'current') {
      filteredExperiences = filteredExperiences.filter(exp => 
        exp.isCurrent || (!exp.endDate && exp.startDate)
      );
    } else if (experienceFilter === 'completed') {
      filteredExperiences = filteredExperiences.filter(exp => 
        exp.endDate && !exp.isCurrent
      );
    }
    
    // Apply date sort
    if (dateSort === 'newest') {
      filteredExperiences.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    } else if (dateSort === 'oldest') {
      filteredExperiences.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    }
    
    return filteredExperiences;
  };
  
  // Handle internship selection for detailed view
  const handleSelectInternship = (internship) => {
    setSelectedInternship(internship);
    setShowInternshipDetails(true);
  };
  
  // Close internship details modal
  const closeInternshipDetails = () => {
    setShowInternshipDetails(false);
  };

  // Handle job preferences changes
  const handleAddJobPreference = (type) => {
    if (!jobPreferencesForm[`new${type}`].trim()) return;

    const fieldMapping = {
      Interest: 'interests',
      Industry: 'preferredIndustries',
      Location: 'preferredLocations',
      WorkType: 'preferredWorkTypes'
    };

    const fieldName = fieldMapping[type];
    const newValue = jobPreferencesForm[`new${type}`].trim();

    // Only add if it doesn't already exist
    if (!profile.jobPreferences[fieldName].includes(newValue)) {
      setProfile({
        ...profile,
        jobPreferences: {
          ...profile.jobPreferences,
          [fieldName]: [...profile.jobPreferences[fieldName], newValue]
        }
      });
    }

    // Clear the input
    setJobPreferencesForm({
      ...jobPreferencesForm,
      [`new${type}`]: ''
    });
  };

  const handleRemoveJobPreference = (type, value) => {
    const fieldMapping = {
      interests: 'interests',
      industries: 'preferredIndustries',
      locations: 'preferredLocations',
      workTypes: 'preferredWorkTypes'
    };

    const fieldName = fieldMapping[type];
    
    setProfile({
      ...profile,
      jobPreferences: {
        ...profile.jobPreferences,
        [fieldName]: profile.jobPreferences[fieldName].filter(item => item !== value)
      }
    });
  };

  // Handle experience form
  const handleExperienceFormChange = (e) => {
    const { name, value } = e.target;
    setExperienceForm({
      ...experienceForm,
      [name]: value
    });
  };

  const validateExperienceForm = () => {
    const errors = {};
    
    if (!experienceForm.title.trim()) errors.title = "Title is required";
    if (!experienceForm.company.trim()) errors.company = "Company is required";
    if (!experienceForm.startDate.trim()) errors.startDate = "Start date is required";
    if (!experienceForm.responsibilities.trim()) errors.responsibilities = "Responsibilities are required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveExperience = () => {
    if (!validateExperienceForm()) return;
    
    const skillsArray = experienceForm.skills
      ? experienceForm.skills.split(',').map(skill => skill.trim())
      : [];
    
    if (editingExperience) {
      // Update existing experience
      setProfile({
        ...profile,
        experience: profile.experience.map(exp => 
          exp.id === editingExperience.id
            ? { 
                ...exp, 
                ...experienceForm,
                skills: skillsArray
              }
            : exp
        )
      });
      setEditingExperience(null);
    } else {
      // Add new experience
      const newExperience = {
        id: Date.now(),
        ...experienceForm,
        skills: skillsArray
      };
      
      setProfile({
        ...profile,
        experience: [...profile.experience, newExperience]
      });
    }
    
    // Reset form
    setExperienceForm({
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
    
    setShowAddExperience(false);
    setFormErrors({});
  };

  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setExperienceForm({
      type: experience.type,
      title: experience.title,
      company: experience.company,
      location: experience.location || '',
      startDate: experience.startDate,
      endDate: experience.endDate || '',
      isCurrent: experience.isCurrent || false,
      responsibilities: experience.responsibilities,
      skills: experience.skills ? experience.skills.join(', ') : '',
      achievements: experience.achievements || ''
    });
    setShowAddExperience(true);
  };

  const handleDeleteExperience = (id) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      setProfile({
        ...profile,
        experience: profile.experience.filter(exp => exp.id !== id)
      });
    }
  };

  // Handle activity form
  const handleActivityFormChange = (e) => {
    const { name, value } = e.target;
    setActivityForm({
      ...activityForm,
      [name]: value
    });
  };

  const validateActivityForm = () => {
    const errors = {};
    
    if (!activityForm.title.trim()) errors.activityTitle = "Title is required";
    if (!activityForm.organization.trim()) errors.organization = "Organization is required";
    if (!activityForm.startDate.trim()) errors.activityStartDate = "Start date is required";
    if (!activityForm.description.trim()) errors.description = "Description is required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveActivity = () => {
    if (!validateActivityForm()) return;
    
    if (editingActivity) {
      // Update existing activity
      setProfile({
        ...profile,
        activities: profile.activities.map(act => 
          act.id === editingActivity.id
            ? { 
                ...act, 
                ...activityForm
              }
            : act
        )
      });
      setEditingActivity(null);
    } else {
      // Add new activity
      const newActivity = {
        id: Date.now(),
        ...activityForm
      };
      
      setProfile({
        ...profile,
        activities: [...profile.activities, newActivity]
      });
    }
    
    // Reset form
    setActivityForm({
      title: '',
      organization: '',
      startDate: '',
      endDate: '',
      description: '',
      role: '',
      achievements: ''
    });
    
    setShowAddActivity(false);
    setFormErrors({});
  };

  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
    setActivityForm({
      title: activity.title,
      organization: activity.organization,
      startDate: activity.startDate,
      endDate: activity.endDate || '',
      description: activity.description,
      role: activity.role || '',
      achievements: activity.achievements || ''
    });
    setShowAddActivity(true);
  };

  const handleDeleteActivity = (id) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      setProfile({
        ...profile,
        activities: profile.activities.filter(act => act.id !== id)
      });
    }
  };

  // Handle job preferences form changes
  const handleJobPreferencesFormChange = (e) => {
    const { name, value } = e.target;
    setJobPreferencesForm({
      ...jobPreferencesForm,
      [name]: value
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>My Profile</h1>
          <button
            className="btn-primary"
            onClick={handleEditToggle}
          >
            {isEditing ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{ flexShrink: 0 }}>
            <img 
              src={profile.personalInfo.profileImage} 
              alt="Profile"
              style={{ 
                width: '120px', 
                height: '120px', 
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--primary-color)'
              }}
            />
          </div>
          <div>
            <h2 style={{ margin: '0 0 0.5rem 0' }}>{profile.personalInfo.name}</h2>
            {(() => {
  const completedInternships = profile.experience.filter(exp => {
    if (exp.type !== 'internship' || !exp.startDate || !exp.endDate) return false;
    const start = new Date(exp.startDate);
    const end = new Date(exp.endDate);
    const durationMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    return durationMonths >= 3;
  });

  return completedInternships.length > 0 && (
    <span className="pro-badge">PRO</span>
  );
})()}

            <p style={{ margin: '0 0 0.25rem 0', color: 'var(--text-secondary)' }}>
              {profile.academicInfo.major} • {profile.academicInfo.university}
            </p>
            <p style={{ margin: '0 0 0.25rem 0' }}>
              <strong>Email:</strong> {profile.personalInfo.email}
            </p>
            <p style={{ margin: '0 0 0.25rem 0' }}>
              <strong>Phone:</strong> {profile.personalInfo.phoneNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div 
          style={{ 
            display: 'flex', 
            borderBottom: '1px solid var(--border-color)'
          }}
        >
          <button 
            onClick={() => handleTabChange('jobPreferences')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'jobPreferences' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'jobPreferences' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'black'
            }}
          >
            Job Interests
          </button>
          <button 
            onClick={() => handleTabChange('experience')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'experience' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'experience' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'black'
            }}
          >
            Experience
          </button>
          <button 
            onClick={() => handleTabChange('activities')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'activities' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'activities' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'black'
            }}
          >
            College Activities
          </button>
          <button 
            onClick={() => handleTabChange('assessments')}
            style={{ 
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'assessments' ? '3px solid var(--primary-color)' : 'none',
              fontWeight: activeTab === 'assessments' ? 'bold' : 'normal',
              cursor: 'pointer',
              color: 'black'
            }}
          >
            Assessment Scores
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Job Preferences Tab */}
        {activeTab === 'jobPreferences' && (
          <div className="job-preferences">
            <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
              <h3>My Job Interests</h3>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <h4>Career Interests</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {profile.jobPreferences.interests.map((interest, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--primary-bg-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '25px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span>{interest}</span>
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveJobPreference('interests', interest)}
                          style={{ 
                            marginLeft: '0.5rem',
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            padding: '0 0.25rem',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      name="newInterest"
                      placeholder="Add a new interest"
                      value={jobPreferencesForm.newInterest}
                      onChange={handleJobPreferencesFormChange}
                      style={{ flex: 1 }}
                    />
                    <button 
                      onClick={() => handleAddJobPreference('Interest')}
                      className="btn-primary"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <h4>Preferred Industries</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {profile.jobPreferences.preferredIndustries.map((industry, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--light-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '25px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span>{industry}</span>
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveJobPreference('industries', industry)}
                          style={{ 
                            marginLeft: '0.5rem',
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            padding: '0 0.25rem',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      name="newIndustry"
                      placeholder="Add a new industry"
                      value={jobPreferencesForm.newIndustry}
                      onChange={handleJobPreferencesFormChange}
                      style={{ flex: 1 }}
                    />
                    <button 
                      onClick={() => handleAddJobPreference('Industry')}
                      className="btn-primary"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <h4>Preferred Locations</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {profile.jobPreferences.preferredLocations.map((location, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--light-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '25px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span>{location}</span>
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveJobPreference('locations', location)}
                          style={{ 
                            marginLeft: '0.5rem',
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            padding: '0 0.25rem',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      name="newLocation"
                      placeholder="Add a new location"
                      value={jobPreferencesForm.newLocation}
                      onChange={handleJobPreferencesFormChange}
                      style={{ flex: 1 }}
                    />
                    <button 
                      onClick={() => handleAddJobPreference('Location')}
                      className="btn-primary"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
              
              <div>
                <h4>Preferred Work Types</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {profile.jobPreferences.preferredWorkTypes.map((workType, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--light-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '25px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span>{workType}</span>
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveJobPreference('workTypes', workType)}
                          style={{ 
                            marginLeft: '0.5rem',
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            padding: '0 0.25rem',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      name="newWorkType"
                      placeholder="Add a new work type"
                      value={jobPreferencesForm.newWorkType}
                      onChange={handleJobPreferencesFormChange}
                      style={{ flex: 1 }}
                    />
                    <button 
                      onClick={() => handleAddJobPreference('WorkType')}
                      className="btn-primary"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4>Skills</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {profile.jobPreferences.skillsInterests && profile.jobPreferences.skillsInterests.map((skill, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--primary-bg-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '25px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span>{skill}</span>
                      {isEditing && (
                        <button 
                          onClick={() => {
                            setProfile({
                              ...profile,
                              jobPreferences: {
                                ...profile.jobPreferences,
                                skillsInterests: profile.jobPreferences.skillsInterests.filter(s => s !== skill)
                              }
                            });
                          }}
                          style={{ 
                            marginLeft: '0.5rem',
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            padding: '0 0.25rem',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      name="newSkill"
                      placeholder="Add a new skill"
                      value={jobPreferencesForm.newSkill}
                      onChange={handleJobPreferencesFormChange}
                      style={{ flex: 1 }}
                    />
                    <button 
                      onClick={() => {
                        if (!jobPreferencesForm.newSkill.trim()) return;
                        
                        const newSkill = jobPreferencesForm.newSkill.trim();
                        if (!profile.jobPreferences.skillsInterests) {
                          profile.jobPreferences.skillsInterests = [];
                        }
                        
                        if (!profile.jobPreferences.skillsInterests.includes(newSkill)) {
                          setProfile({
                            ...profile,
                            jobPreferences: {
                              ...profile.jobPreferences,
                              skillsInterests: [...profile.jobPreferences.skillsInterests, newSkill]
                            }
                          });
                        }
                        
                        setJobPreferencesForm({
                          ...jobPreferencesForm,
                          newSkill: ''
                        });
                      }}
                      className="btn-primary"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <h4>Career Goals</h4>
                {isEditing ? (
                  <textarea
                    name="careerGoals"
                    rows="4"
                    placeholder="Describe your career goals and aspirations"
                    value={jobPreferencesForm.careerGoals}
                    onChange={(e) => {
                      setJobPreferencesForm({
                        ...jobPreferencesForm,
                        careerGoals: e.target.value
                      });
                      
                      setProfile({
                        ...profile,
                        jobPreferences: {
                          ...profile.jobPreferences,
                          careerGoals: e.target.value
                        }
                      });
                    }}
                    style={{ width: '100%', marginBottom: '1rem' }}
                  ></textarea>
                ) : (
                  <p>{profile.jobPreferences.careerGoals || 'No career goals specified yet.'}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="experience">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>Experience</h3>
              {isEditing && !showAddExperience && (
                <button 
                  className="btn-primary"
                  onClick={() => {
                    setEditingExperience(null);
                    setExperienceForm({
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
                    setShowAddExperience(true);
                  }}
                >
                  Add Experience
                </button>
              )}
            </div>
            
            {/* Filter controls for internships */}
            <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
              <h4 style={{ marginBottom: '0.75rem' }}>Filter Internships</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <div>
                  <label htmlFor="statusFilter" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Status:</label>
                  <select 
                    id="statusFilter" 
                    value={experienceFilter}
                    onChange={(e) => setExperienceFilter(e.target.value)}
                    style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                  >
                    <option value="all">All Internships</option>
                    <option value="current">Current Internships</option>
                    <option value="completed">Completed Internships</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="dateSort" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Sort by Date:</label>
                  <select 
                    id="dateSort" 
                    value={dateSort}
                    onChange={(e) => setDateSort(e.target.value)}
                    style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                </div>
              </div>
            </div>

            {showAddExperience ? (
              <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                <h3>{editingExperience ? 'Edit Experience' : 'Add New Experience'}</h3>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="experienceType">Experience Type</label>
                  <select
                    id="experienceType"
                    name="type"
                    value={experienceForm.type}
                    onChange={handleExperienceFormChange}
                  >
                    <option value="internship">Internship</option>
                    <option value="partTime">Part-time Job</option>
                    <option value="volunteer">Volunteer Work</option>
                    <option value="project">Project</option>
                  </select>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="title">Title</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="e.g., Frontend Developer Intern"
                    value={experienceForm.title}
                    onChange={handleExperienceFormChange}
                    className={formErrors.title ? 'error' : ''}
                  />
                  {formErrors.title && <div className="error-message">{formErrors.title}</div>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="company">Company/Organization</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="e.g., Tech Solutions Inc."
                    value={experienceForm.company}
                    onChange={handleExperienceFormChange}
                    className={formErrors.company ? 'error' : ''}
                  />
                  {formErrors.company && <div className="error-message">{formErrors.company}</div>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="location">Location (optional)</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    placeholder="e.g., Cairo, Egypt or Remote"
                    value={experienceForm.location}
                    onChange={handleExperienceFormChange}
                  />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label htmlFor="startDate">Start Date</label>
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      value={experienceForm.startDate}
                      onChange={handleExperienceFormChange}
                      className={formErrors.startDate ? 'error' : ''}
                    />
                    {formErrors.startDate && <div className="error-message">{formErrors.startDate}</div>}
                  </div>
                  <div>
                    <label htmlFor="endDate">End Date (leave empty if current)</label>
                    <input
                      type="date"
                      id="endDate"
                      name="endDate"
                      value={experienceForm.endDate}
                      onChange={handleExperienceFormChange}
                      disabled={experienceForm.isCurrent}
                    />
                  </div>
                </div>
                
                {experienceForm.type === 'internship' && (
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        name="isCurrent"
                        checked={experienceForm.isCurrent}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          setExperienceForm({
                            ...experienceForm,
                            isCurrent: isChecked,
                            endDate: isChecked ? '' : experienceForm.endDate
                          });
                        }}
                        style={{ marginRight: '8px' }}
                      />
                      <span>This is my current internship</span>
                    </label>
                  </div>
                )}
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="responsibilities">Responsibilities and Achievements</label>
                  <textarea
                    id="responsibilities"
                    name="responsibilities"
                    rows="4"
                    placeholder="Describe your key responsibilities and achievements"
                    value={experienceForm.responsibilities}
                    onChange={handleExperienceFormChange}
                    className={formErrors.responsibilities ? 'error' : ''}
                  ></textarea>
                  {formErrors.responsibilities && <div className="error-message">{formErrors.responsibilities}</div>}
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="skills">Skills (comma separated)</label>
                  <input
                    type="text"
                    id="skills"
                    name="skills"
                    placeholder="e.g., React, JavaScript, Project Management"
                    value={experienceForm.skills}
                    onChange={handleExperienceFormChange}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="achievements">Achievements (optional)</label>
                  <textarea
                    id="achievements"
                    name="achievements"
                    rows="2"
                    placeholder="Describe your achievements"
                    value={experienceForm.achievements}
                    onChange={handleExperienceFormChange}
                  ></textarea>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      setShowAddExperience(false);
                      setEditingExperience(null);
                      setFormErrors({});
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    className="btn-primary"
                    onClick={handleSaveExperience}
                  >
                    {editingExperience ? 'Update Experience' : 'Add Experience'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {filterInternships().length === 0 && profile.experience.filter(exp => exp.type === 'internship').length > 0 ? (
                  <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <p>No internships match your filter criteria.</p>
                    <button 
                      className="btn-secondary"
                      style={{ marginTop: '1rem' }}
                      onClick={() => setExperienceFilter('all')}
                    >
                      Show All Internships
                    </button>
                  </div>
                ) : profile.experience.filter(exp => exp.type === 'internship').length === 0 ? (
                  <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <p>No internships added yet.</p>
                    {isEditing && (
                      <button 
                        className="btn-primary"
                        style={{ marginTop: '1rem' }}
                        onClick={() => {
                          setExperienceForm({
                            ...experienceForm,
                            type: 'internship'
                          });
                          setShowAddExperience(true);
                        }}
                      >
                        Add Internship
                      </button>
                    )}
                  </div>
                ) : (
                  // Filtered internships list
                  filterInternships().map((internship) => (
                    <div 
                      key={internship.id} 
                      className="card"
                      style={{ 
                        marginBottom: '1.5rem', 
                        padding: '1.5rem',
                        backgroundColor: internship.isCurrent || (!internship.endDate && internship.startDate) ? '#e6f7e6' : 'white',
                        borderLeft: internship.isCurrent || (!internship.endDate && internship.startDate) ? '4px solid #4CAF50' : '4px solid #2196F3',
                        cursor: internship.endDate && !internship.isCurrent ? 'pointer' : 'default'
                      }}
                      onClick={() => {
                        // Make only completed internships selectable
                        if (internship.endDate && !internship.isCurrent) {
                          handleSelectInternship(internship);
                        }
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <h3 style={{ margin: '0 0 0.5rem 0' }}>{internship.title}</h3>
                            {(internship.isCurrent || (!internship.endDate && internship.startDate)) ? (
                              <span style={{ 
                                backgroundColor: '#4CAF50', 
                                color: 'white',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                fontSize: '0.7rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase'
                              }}>
                                Current Intern
                              </span>
                            ) : (
                              <span style={{ 
                                backgroundColor: '#2196F3', 
                                color: 'white',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                fontSize: '0.7rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase'
                              }}>
                                Internship Complete
                              </span>
                            )}
                          </div>
                          <p style={{ margin: '0 0 0.25rem 0', color: 'var(--text-secondary)' }}>
                            {internship.company}{internship.location ? ` • ${internship.location}` : ''}
                          </p>
                          <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {new Date(internship.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })} - 
                            {internship.endDate 
                              ? ` ${new Date(internship.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}`
                              : ' Present'
                            }
                          </p>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          {isEditing && (
                            <>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditExperience(internship);
                                }}
                                style={{ 
                                  backgroundColor: 'var(--info-color)', 
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '0.25rem 0.5rem',
                                  cursor: 'pointer',
                                  fontSize: '0.875rem'
                                }}
                              >
                                Edit
                              </button>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteExperience(internship.id);
                                }}
                                style={{ 
                                  backgroundColor: 'var(--danger-color)', 
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '0.25rem 0.5rem',
                                  cursor: 'pointer',
                                  fontSize: '0.875rem'
                                }}
                              >
                                Delete
                              </button>
                            </>
                          )}
                          
                          {/* View Details button for completed internships */}
                          {internship.endDate && !internship.isCurrent && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectInternship(internship);
                              }}
                              style={{ 
                                backgroundColor: 'var(--primary-color)', 
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '0.25rem 0.75rem',
                                cursor: 'pointer',
                                fontSize: '0.875rem'
                              }}
                            >
                              View Details
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div style={{ marginBottom: '1rem' }}>
                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold' }}>Responsibilities:</p>
                        <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{internship.responsibilities}</p>
                      </div>
                      
                      {internship.skills && internship.skills.length > 0 && (
                        <div>
                          <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Skills:</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {internship.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex}
                                style={{
                                  backgroundColor: 'var(--light-color)',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '4px',
                                  fontSize: '0.875rem'
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {internship.endDate && !internship.isCurrent && (
                        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#2196F3' }}>
                          <p style={{ fontStyle: 'italic' }}>Click to view detailed internship information</p>
                        </div>
                      )}
                    </div>
                  ))
                )}
                
                {/* Display other non-internship experiences */}
                {experienceFilter === 'all' && (
                  <>
                    {profile.experience.filter(exp => exp.type !== 'internship').length > 0 && (
                      <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
                        <h3>Other Experience</h3>
                      </div>
                    )}
                    
                    {profile.experience.filter(exp => exp.type !== 'internship').map((exp) => (
                      <div 
                        key={exp.id} 
                        className="card"
                        style={{ marginBottom: '1.5rem', padding: '1.5rem' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ margin: '0 0 0.5rem 0' }}>{exp.title}</h3>
                            <p style={{ margin: '0 0 0.25rem 0', color: 'var(--text-secondary)' }}>
                              {exp.company}{exp.location ? ` • ${exp.location}` : ''}
                            </p>
                            <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                              {new Date(exp.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })} - 
                              {exp.endDate 
                                ? ` ${new Date(exp.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}`
                                : ' Present'
                              }
                            </p>
                          </div>
                          
                          {isEditing && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button 
                                onClick={() => handleEditExperience(exp)}
                                style={{ 
                                  backgroundColor: 'var(--info-color)', 
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '0.25rem 0.5rem',
                                  cursor: 'pointer',
                                  fontSize: '0.875rem'
                                }}
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => handleDeleteExperience(exp.id)}
                                style={{ 
                                  backgroundColor: 'var(--danger-color)', 
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '0.25rem 0.5rem',
                                  cursor: 'pointer',
                                  fontSize: '0.875rem'
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                        
                        <div style={{ marginBottom: '1rem' }}>
                          <p style={{ margin: '0 0 0.25rem 0', fontWeight: 'bold' }}>Responsibilities & Achievements:</p>
                          <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{exp.responsibilities}</p>
                          {exp.achievements && (
                            <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>Achievements:</p>
                          )}
                          {exp.achievements && (
                            <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{exp.achievements}</p>
                          )}
                        </div>
                        
                        {exp.skills && exp.skills.length > 0 && (
                          <div>
                            <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Skills:</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                              {exp.skills.map((skill, skillIndex) => (
                                <span 
                                  key={skillIndex}
                                  style={{
                                    backgroundColor: 'var(--light-color)',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '4px',
                                    fontSize: '0.875rem'
                                  }}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </>
            )}
            
            {/* Internship Details Modal */}
            {showInternshipDetails && selectedInternship && (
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
                  maxWidth: '800px',
                  width: '90%',
                  maxHeight: '90vh',
                  overflow: 'auto',
                  padding: '2rem',
                  position: 'relative'
                }}>
                  <button 
                    onClick={closeInternshipDetails}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer'
                    }}
                  >
                    ×
                  </button>
                  
                  <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <h2 style={{ margin: '0 0 0.5rem 0', color: '#2196F3' }}>Internship Details</h2>
                    <div style={{ 
                      display: 'inline-block',
                      backgroundColor: '#2196F3', 
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      marginBottom: '1rem'
                    }}>
                      Internship Complete
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ margin: '0 0 1rem 0' }}>{selectedInternship.title}</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
                      <div style={{ flex: '1 1 300px' }}>
                        <p style={{ margin: '0 0 0.5rem 0' }}><strong>Company:</strong> {selectedInternship.company}</p>
                        {selectedInternship.location && (
                          <p style={{ margin: '0 0 0.5rem 0' }}><strong>Location:</strong> {selectedInternship.location}</p>
                        )}
                        <p style={{ margin: '0 0 0.5rem 0' }}>
                          <strong>Duration:</strong> {
                            `${new Date(selectedInternship.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} - 
                            ${new Date(selectedInternship.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`
                          }
                        </p>
                        <p style={{ margin: '0 0 0.5rem 0' }}>
                          <strong>Total Duration:</strong> {
                            (() => {
                              const start = new Date(selectedInternship.startDate);
                              const end = new Date(selectedInternship.endDate);
                              const diffTime = Math.abs(end - start);
                              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                              const months = Math.floor(diffDays / 30);
                              const days = diffDays % 30;
                              return months > 0 
                                ? `${months} month${months !== 1 ? 's' : ''}${days > 0 ? ` and ${days} day${days !== 1 ? 's' : ''}` : ''}`
                                : `${days} day${days !== 1 ? 's' : ''}`;
                            })()
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Responsibilities</h4>
                    <p style={{ whiteSpace: 'pre-line' }}>{selectedInternship.responsibilities}</p>
                  </div>
                  
                  {selectedInternship.achievements && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Achievements</h4>
                      <p style={{ whiteSpace: 'pre-line' }}>{selectedInternship.achievements}</p>
                    </div>
                  )}
                  
                  {selectedInternship.skills && selectedInternship.skills.length > 0 && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Skills Acquired</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
                        {selectedInternship.skills.map((skill, index) => (
                          <span 
                            key={index}
                            style={{
                              backgroundColor: '#e3f2fd',
                              color: '#2196F3',
                              padding: '0.5rem 0.75rem',
                              borderRadius: '20px',
                              fontSize: '0.9rem',
                              fontWeight: 'bold'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button
                      onClick={closeInternshipDetails}
                      className="btn-primary"
                      style={{ padding: '0.5rem 2rem' }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="activities">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>College Activities</h3>
              {isEditing && !showAddActivity && (
                <button 
                  className="btn-primary"
                  onClick={() => {
                    setEditingActivity(null);
                    setActivityForm({
                      title: '',
                      organization: '',
                      startDate: '',
                      endDate: '',
                      description: '',
                      role: '',
                      achievements: ''
                    });
                    setShowAddActivity(true);
                  }}
                >
                  Add Activity
                </button>
              )}
            </div>

            {showAddActivity ? (
              <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                <h3>{editingActivity ? 'Edit Activity' : 'Add New Activity'}</h3>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="activityTitle">Activity Title</label>
                  <input
                    type="text"
                    id="activityTitle"
                    name="title"
                    placeholder="e.g., Web Development Club Leader"
                    value={activityForm.title}
                    onChange={handleActivityFormChange}
                    className={formErrors.activityTitle ? 'error' : ''}
                  />
                  {formErrors.activityTitle && <div className="error-message">{formErrors.activityTitle}</div>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="organization">Organization/Club</label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    placeholder="e.g., Cairo University"
                    value={activityForm.organization}
                    onChange={handleActivityFormChange}
                    className={formErrors.organization ? 'error' : ''}
                  />
                  {formErrors.organization && <div className="error-message">{formErrors.organization}</div>}
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label htmlFor="activityStartDate">Start Date</label>
                    <input
                      type="date"
                      id="activityStartDate"
                      name="startDate"
                      value={activityForm.startDate}
                      onChange={handleActivityFormChange}
                      className={formErrors.activityStartDate ? 'error' : ''}
                    />
                    {formErrors.activityStartDate && <div className="error-message">{formErrors.activityStartDate}</div>}
                  </div>
                  <div>
                    <label htmlFor="activityEndDate">End Date (leave empty if current)</label>
                    <input
                      type="date"
                      id="activityEndDate"
                      name="endDate"
                      value={activityForm.endDate}
                      onChange={handleActivityFormChange}
                    />
                  </div>
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    rows="4"
                    placeholder="Describe your involvement and achievements in this activity"
                    value={activityForm.description}
                    onChange={handleActivityFormChange}
                    className={formErrors.description ? 'error' : ''}
                  ></textarea>
                  {formErrors.description && <div className="error-message">{formErrors.description}</div>}
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="role">Role (optional)</label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    placeholder="e.g., President, Team Leader"
                    value={activityForm.role}
                    onChange={handleActivityFormChange}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="achievements">Achievements (optional)</label>
                  <textarea
                    id="achievements"
                    name="achievements"
                    rows="2"
                    placeholder="Describe your achievements"
                    value={activityForm.achievements}
                    onChange={handleActivityFormChange}
                  ></textarea>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      setShowAddActivity(false);
                      setEditingActivity(null);
                      setFormErrors({});
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    className="btn-primary"
                    onClick={handleSaveActivity}
                  >
                    {editingActivity ? 'Update Activity' : 'Add Activity'}
                  </button>
                </div>
              </div>
            ) : (
              profile.activities.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                  <p>No college activities added yet.</p>
                  {isEditing && (
                    <button 
                      className="btn-primary"
                      style={{ marginTop: '1rem' }}
                      onClick={() => setShowAddActivity(true)}
                    >
                      Add Activity
                    </button>
                  )}
                </div>
              ) : (
                profile.activities.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className="card"
                    style={{ marginBottom: '1.5rem', padding: '1.5rem' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 0.5rem 0' }}>{activity.title}</h3>
                        <p style={{ margin: '0 0 0.25rem 0', color: 'var(--text-secondary)' }}>
                          {activity.organization}
                        </p>
                        <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                          {activity.startDate === 'Present' 
                            ? 'Present'
                            : `${new Date(activity.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })} - ${activity.endDate === 'Present' ? 'Present' : new Date(activity.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}`
                          }
                        </p>
                      </div>
                      
                      {isEditing && (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            onClick={() => handleEditActivity(activity)}
                            style={{ 
                              backgroundColor: 'var(--info-color)', 
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.25rem 0.5rem',
                              cursor: 'pointer',
                              fontSize: '0.875rem'
                            }}
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteActivity(activity.id)}
                            style={{ 
                              backgroundColor: 'var(--danger-color)', 
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.25rem 0.5rem',
                              cursor: 'pointer',
                              fontSize: '0.875rem'
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <p>{activity.description}</p>
                      {activity.role && (
                        <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>Role:</p>
                      )}
                      {activity.role && (
                        <p style={{ margin: 0 }}>{activity.role}</p>
                      )}
                      {activity.achievements && (
                        <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>Achievements:</p>
                      )}
                      {activity.achievements && (
                        <p style={{ margin: 0 }}>{activity.achievements}</p>
                      )}
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        )}

        {/* Assessment Scores Tab */}
        {activeTab === 'assessments' && (
          <div className="assessments">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>My Assessment Scores</h3>
            </div>

            {profile.assessmentScores.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                <p>No public assessment scores yet.</p>
                <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  Take an assessment and choose to make your score public to display it here.
                </p>
              </div>
            ) : (
              profile.assessmentScores.map((assessment) => (
                <div 
                  key={assessment.id} 
                  className="card"
                  style={{ marginBottom: '1.5rem', padding: '1.5rem' }}
                >
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0' }}>{assessment.title}</h3>
                      <p style={{ 
                        margin: '0 0 0.5rem 0', 
                        color: assessment.score >= 80 ? '#4CAF50' : '#2196F3',
                        fontSize: '1.2rem',
                        fontWeight: 'bold'
                      }}>
                        Score: {assessment.correctCount}/{assessment.totalQuestions} ({assessment.score}%)
                      </p>
                      <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
                        Completed on: {assessment.date.toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <div style={{
                      backgroundColor: assessment.score >= 80 ? '#e8f5e9' : '#e3f2fd',
                      color: assessment.score >= 80 ? '#4CAF50' : '#2196F3',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      fontWeight: 'bold'
                    }}>
                      {assessment.score >= 80 ? 'Excellent' : 'Good Effort'}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;

