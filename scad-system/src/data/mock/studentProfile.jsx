export const mockStudentProfile = {
  personalInfo: {
    name: "Ahmed Khaled",
    email: "ahmed.khaled@student.edu",
    phoneNumber: "+20 100 123 4567",
    dateOfBirth: "1999-05-15",
    gender: "Male",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  academicInfo: {
    university: "German University in Cairo",
    faculty: "Faculty of Media Engineering and Technology",
    major: "Computer Science and Engineering",
    minors: ["Data Science", "Business Administration"],
    concentrations: ["Software Systems", "Artificial Intelligence"],
    semester: 6,
    graduationYear: "2026",
    gpa: "3.7",
    academicStatus: "Good Standing"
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
  activities: {
    academic: [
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
      }
    ],
    extracurricular: [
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
    ]
  }
}; 