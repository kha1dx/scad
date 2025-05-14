/**
 * Mock data for internship reports in the SCAD system
 * Centralized data source to be used across all components
 */

export const completedInternshipsData = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "Tech Solutions Inc.",
    companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2024-05-15",
    endDate: "2024-08-15",
    location: "Cairo, Egypt",
    duration: "3 months",
    description: "Worked on developing responsive user interfaces using React and implemented API integrations.",
    report: null,
    evaluation: null,
    helpfulCourses: []
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "Data Insights Co.",
    companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2023-06-01",
    endDate: "2023-09-01",
    location: "Alexandria, Egypt",
    duration: "3 months",
    description: "Worked with the data science team to analyze customer data and create visualizations.",
    report: {
      id: "R123",
      title: "My Experience as a Data Analyst Intern",
      introduction: "This report summarizes my internship experience at Data Insights Co.",
      body: "During my internship, I worked on several data analysis projects...",
      conclusion: "This internship has greatly enhanced my data analysis skills.",
      isFinalized: true,
      submissionDate: "2023-09-10",
      status: "accepted"
    },
    evaluation: {
      overallRating: 4.2,
      workEnvironment: 4.5,
      learningOpportunities: 4.5,
      mentorship: 3.5,
      workLifeBalance: 4.0,
      recommend: true,
      strengths: "Great learning environment, supportive team, interesting projects",
      improvements: "More structured mentorship program, better documentation",
      otherComments: "Overall a great experience for aspiring data analysts"
    },
    helpfulCourses: [
      { id: "CS301", name: "Database Systems", description: "Database design, SQL, and database management systems" },
      { id: "DS402", name: "Predictive Analytics", description: "Forecasting future outcomes using statistical models" }
    ]
  },
  {
    id: 3,
    title: "Mobile App Development Intern",
    company: "App Innovators",
    companyLogo: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2024-01-05",
    endDate: "2024-04-05",
    location: "Cairo, Egypt",
    duration: "3 months",
    description: "Developed mobile applications using Flutter framework and implemented API integrations.",
    report: {
      id: "R456",
      title: "Mobile Application Development Internship Experience",
      introduction: "This report outlines my experience as a mobile app development intern at App Innovators.",
      body: "Throughout my internship, I participated in the development of cross-platform mobile applications using Flutter...",
      conclusion: "This internship provided me with valuable hands-on experience in mobile app development.",
      isFinalized: true,
      submissionDate: "2024-04-10",
      status: "flagged",
      clarificationComments: [
        {
          id: 1,
          author: "Dr. Sarah Ahmed",
          authorRole: "Faculty Member",
          date: "2024-04-15",
          comment: "The report lacks sufficient technical details about the technologies you used. Please expand the technical sections with more specific information about Flutter widgets, state management, and API integration methods you implemented.",
          status: "flagged"
        }
      ]
    },
    evaluation: {
      overallRating: 3.8,
      workEnvironment: 4.0,
      learningOpportunities: 4.2,
      mentorship: 3.0,
      workLifeBalance: 3.5,
      recommend: true,
      strengths: "Diverse project exposure, good learning environment",
      improvements: "Better code review process, more structured onboarding",
      otherComments: "Good place to start for mobile developers"
    },
    helpfulCourses: [
      { id: "CS305", name: "Mobile App Development", description: "Fundamentals of building mobile applications" },
      { id: "CS402", name: "UI/UX Design", description: "User interface and experience design principles" }
    ]
  },
  {
    id: 4,
    title: "Frontend Developer Intern",
    company: "WebCraft Solutions",
    companyLogo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    startDate: "2023-12-01",
    endDate: "2024-03-01",
    location: "Cairo, Egypt",
    duration: "3 months",
    description: "Developed responsive web interfaces using React and implemented state management with Redux.",
    report: {
      id: "R789",
      title: "Frontend Development Internship Report",
      introduction: "This report documents my experience as a frontend development intern at WebCraft Solutions.",
      body: "During my internship, I had the opportunity to work on several web development projects using React...",
      conclusion: "The internship has significantly improved my frontend development skills and understanding of modern web technologies.",
      isFinalized: true,
      submissionDate: "2024-03-10",
      status: "rejected",
      clarificationComments: [
        {
          id: 1,
          author: "Dr. Mohamed Hassan",
          authorRole: "Faculty Member",
          date: "2024-03-15",
          comment: "This report does not meet our requirements. It lacks concrete examples of your contributions to projects and does not demonstrate the application of concepts learned in your coursework. Please substantially revise the report with specific project details, code examples, and reflect on how your academic knowledge was applied.",
          status: "rejected"
        }
      ]
    },
    evaluation: {
      overallRating: 4.0,
      workEnvironment: 4.2,
      learningOpportunities: 4.0,
      mentorship: 4.5,
      workLifeBalance: 3.8,
      recommend: true,
      strengths: "Strong mentorship, diverse project exposure",
      improvements: "Project management could be better organized",
      otherComments: "Great place to learn modern web development practices"
    },
    helpfulCourses: [
      { id: "CS304", name: "Web Development", description: "Frontend and backend web development principles" },
      { id: "CS310", name: "User Interface Design", description: "Principles of creating effective user interfaces" }
    ]
  }
];

export default completedInternshipsData;