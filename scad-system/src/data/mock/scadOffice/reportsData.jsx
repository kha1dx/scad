/**
 * Mock data for SCAD Office reports in the SCAD system
 * Centralized data source for reports submitted to SCAD Office
 */

export const scadOfficeReportsData = [
  {
    id: 'R-2025-001',
    title: 'Frontend Development Internship Report',
    studentName: 'Ahmed Mohamed',
    studentId: 'S-2025-001',
    studentMajor: 'Computer Science',
    company: 'Tech Solutions Inc.',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-04-15',
    status: 'pending',
    type: 'internship',
    supervisor: {
      name: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      email: 'sarah.j@techsolutions.com',
      phone: '+20 123 456 7890',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2025-01-15',
      endDate: '2025-04-15'
    },
    evaluationScore: 85,
    skills: ['React', 'JavaScript', 'CSS', 'UI/UX Design']
  },
  {
    id: 'R-2025-002',
    title: 'Data Analysis Project Report',
    studentName: 'Sara Ahmed',
    studentId: 'S-2025-002',
    studentMajor: 'Data Science',
    company: 'Data Insights Co.',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-04-10',
    status: 'accepted',
    type: 'internship',
    supervisor: {
      name: 'Michael Chen',
      position: 'Lead Data Scientist',
      email: 'm.chen@datainsights.com',
      phone: '+20 123 456 7891',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2025-01-10',
      endDate: '2025-04-10'
    },
    evaluationScore: 92,
    skills: ['Python', 'SQL', 'Data Visualization', 'Machine Learning']
  },
  {
    id: 'R-2025-003',
    title: 'Mobile App Development Experience',
    studentName: 'Omar Ibrahim',
    studentId: 'S-2025-003',
    studentMajor: 'Computer Science',
    company: 'App Innovators',
    companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-04-05',
    status: 'flagged',
    type: 'internship',
    supervisor: {
      name: 'Alex Rodriguez',
      position: 'Mobile Development Manager',
      email: 'alex@appinnovators.com',
      phone: '+20 123 456 7892',
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2025-01-05',
      endDate: '2025-04-05'
    },
    evaluationScore: 75,
    skills: ['Flutter', 'Dart', 'Firebase', 'Git']
  },
  {
    id: 'R-2025-004',
    title: 'Marketing Internship Final Report',
    studentName: 'Nour Mahmoud',
    studentId: 'S-2025-004',
    studentMajor: 'Business Administration',
    company: 'Global Marketing',
    companyLogo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-04-01',
    status: 'rejected',
    type: 'internship',
    supervisor: {
      name: 'Emily Watson',
      position: 'Marketing Director',
      email: 'emily@globalmarketing.com',
      phone: '+20 123 456 7893',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2025-01-01',
      endDate: '2025-04-01'
    },
    evaluationScore: 65,
    skills: ['Digital Marketing', 'Social Media', 'Content Creation', 'SEO']
  },
  {
    id: 'R-2025-005',
    title: 'Software Engineering Practices',
    studentName: 'Youssef Ali',
    studentId: 'S-2025-005',
    studentMajor: 'Software Engineering',
    company: 'Software Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-03-28',
    status: 'pending',
    type: 'internship',
    supervisor: {
      name: 'David Miller',
      position: 'CTO',
      email: 'david@softwaresolutions.com',
      phone: '+20 123 456 7894',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2024-12-28',
      endDate: '2025-03-28'
    },
    evaluationScore: 88,
    skills: ['Java', 'Spring Boot', 'Microservices', 'DevOps']
  },
  {
    id: 'R-2025-006',
    title: 'UX/UI Design Internship Report',
    studentName: 'Mariam Hassan',
    studentId: 'S-2025-006',
    studentMajor: 'Design',
    company: 'Design Studio',
    companyLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-03-25',
    status: 'accepted',
    type: 'internship',
    supervisor: {
      name: 'Sophia Lee',
      position: 'Lead UX Designer',
      email: 'sophia@designstudio.com',
      phone: '+20 123 456 7895',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2024-12-25',
      endDate: '2025-03-25'
    },
    evaluationScore: 95,
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research']
  },
  {
    id: 'R-2025-007',
    title: 'Cybersecurity Internship Analysis',
    studentName: 'Khaled Samir',
    studentId: 'S-2025-007',
    studentMajor: 'Information Security',
    company: 'SecureNet Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    studentImage: 'https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    submissionDate: '2025-03-20',
    status: 'under_appeal',
    type: 'internship',
    supervisor: {
      name: 'Rachel Evans',
      position: 'Security Operations Manager',
      email: 'rachel@securenet.com',
      phone: '+20 123 456 7896',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
    },
    internshipDates: {
      startDate: '2024-12-20',
      endDate: '2025-03-20'
    },
    evaluationScore: 78,
    skills: ['Network Security', 'Penetration Testing', 'Threat Analysis', 'Security Protocols'],
    appealMessage: "I believe my report was unfairly rejected. The primary concerns about insufficient technical details have been addressed in my revision. I've added detailed documentation of the security assessment methodologies I used, including the specific network penetration testing tools and results. I've also expanded the incident response section with concrete examples from my internship experience.",
    appealDate: '2025-04-01',
    clarificationComments: [
      {
        id: 1,
        author: "Dr. Ahmed Mostafa",
        authorRole: "Faculty Member",
        date: "2025-03-25",
        comment: "Your report lacks sufficient technical detail on the security assessment methodologies you implemented. The incident response section needs more concrete examples. Please revise with more specific information about your contributions.",
        status: "rejected"
      }
    ]
  }
];

export default scadOfficeReportsData;