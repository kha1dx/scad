/**
 * Mock data for student internships in the SCAD system
 * Centralized data source to be used across all components
 */

export const suggestedInternships = [
  {
    id: 'INT-2025-001',
    title: 'Frontend Developer Intern',
    company: 'Tech Solutions Inc.',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    location: 'Cairo, Egypt',
    duration: '3 months',
    deadline: '2025-05-15',
    matchPercentage: 95,
    description: 'Join our engineering team to develop cutting-edge web applications using modern frontend technologies. You will work on real projects under the guidance of experienced mentors.',
    requirements: 'Knowledge of HTML, CSS, and JavaScript. Experience with React is a plus. Strong problem-solving skills and attention to detail.',
    responsibilities: 'Develop and maintain web applications, implement responsive designs, collaborate with the development team, participate in code reviews.',
    paid: true,
    salary: '5000-7000 EGP/month'
  },
  {
    id: 'INT-2025-002',
    title: 'Data Analyst Intern',
    company: 'Data Insights Co.',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    location: 'Alexandria, Egypt',
    duration: '6 months',
    deadline: '2025-05-20',
    matchPercentage: 88,
    description: 'Work with our data science team to analyze business data and develop insights. This internship offers hands-on experience with real-world datasets and analytics tools.',
    requirements: 'Statistics or Computer Science background, knowledge of Python, experience with data analysis libraries (Pandas, NumPy).',
    responsibilities: 'Clean and preprocess data, develop and implement statistical models, create visualizations, collaborate with the analytics team.',
    paid: true,
    salary: '6000-8000 EGP/month'
  },
  {
    id: 'INT-2025-003',
    title: 'Mobile App Developer Intern',
    company: 'App Innovators',
    companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    location: 'Cairo, Egypt',
    duration: '3 months',
    deadline: '2025-05-25',
    matchPercentage: 82,
    description: 'Join our mobile development team to create innovative applications for iOS and Android platforms. You will learn the latest mobile development technologies and best practices.',
    requirements: 'Basic knowledge of mobile development, familiarity with either Swift, Kotlin, or React Native.',
    responsibilities: 'Develop mobile applications, implement UI designs, test and debug applications, collaborate with the design and backend teams.',
    paid: true,
    salary: '5500-7500 EGP/month'
  }
];

export const applicationStatus = [
  {
    id: 'APP-2025-001',
    company: 'Global Marketing',
    position: 'Digital Marketing Intern',
    status: 'Pending',
    appliedDate: '2025-04-10',
    companyLogo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'APP-2025-002',
    company: 'Software Solutions',
    position: 'Backend Developer Intern',
    status: 'Interview',
    appliedDate: '2025-04-05',
    interviewDate: '2025-04-20',
    companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'APP-2025-003',
    company: 'Design Studio',
    position: 'UI/UX Design Intern',
    status: 'Rejected',
    appliedDate: '2025-03-25',
    companyLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
  }
];

export const upcomingDeadlines = [
  {
    id: 'INT-2025-004',
    title: 'Web Developer Intern',
    company: 'Tech Innovate',
    deadline: '2025-05-12',
    daysLeft: 4
  },
  {
    id: 'INT-2025-005',
    title: 'Marketing Assistant',
    company: 'Brand Masters',
    deadline: '2025-05-15',
    daysLeft: 7
  },
  {
    id: 'INT-2025-006',
    title: 'Data Science Intern',
    company: 'Analytics Pro',
    deadline: '2025-05-18',
    daysLeft: 10
  }
];

export const workshops = [
  {
    id: 'WS-2025-001',
    title: 'Resume Building Workshop',
    date: '2025-05-15',
    time: '14:00 - 16:00',
    location: 'Online',
    presenter: 'Career Services'
  },
  {
    id: 'WS-2025-002',
    title: 'Interview Skills',
    date: '2025-05-20',
    time: '13:00 - 15:00',
    location: 'Room 302',
    presenter: 'HR Professionals'
  }
];

const studentInternshipsData = {
  suggestedInternships,
  applicationStatus,
  upcomingDeadlines,
  workshops
};

export default studentInternshipsData;
