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
  }
];

export default completedInternshipsData; 