/**
 * Mock data for SCAD Office workshops
 * Enhanced with additional fields for comprehensive workshop management
 */

export const scadWorkshops = [
  {
    id: 1,
    title: 'Technical Interview Preparation',
    startDateTime: '2025-05-15T10:00:00',
    endDateTime: '2025-05-15T12:30:00',
    location: 'Online (Zoom)',
    meetingLink: 'https://zoom.us/j/123456789',
    shortDescription: 'Learn strategies to ace technical interviews in the tech industry.',
    longDescription: 'Join us for an intensive workshop designed to prepare you for technical interviews in the software engineering field. You will learn how to approach algorithm questions, system design challenges, and behavioral interviews through practical exercises and mock interview sessions.',
    maxParticipants: 50,
    currentParticipants: 32,
    registrationDeadline: '2025-05-14T23:59:59',
    status: 'upcoming',
    speakers: [
      {
        name: 'Dr. Ahmed Mostafa',
        title: 'Senior Engineering Manager at Google',
        bio: 'Dr. Ahmed has over 15 years of experience in the tech industry and has conducted more than 500 technical interviews. He specializes in algorithms, data structures, and system design.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      {
        name: 'Laila Kamal',
        title: 'Tech Recruiter at Microsoft',
        bio: 'Laila has helped hundreds of engineers land their dream jobs at top tech companies. She provides insights into what recruiters look for in technical candidates.',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      }
    ],
    agenda: [
      { time: '10:00 - 10:15', activity: 'Welcome and Introduction' },
      { time: '10:15 - 11:00', activity: 'Technical Interview Fundamentals' },
      { time: '11:00 - 11:15', activity: 'Break' },
      { time: '11:15 - 12:00', activity: 'Mock Interview Demonstrations' },
      { time: '12:00 - 12:30', activity: 'Q&A and Closing Remarks' }
    ],
    materials: [
      { name: 'Interview Preparation Guide', link: '/materials/interview-prep-guide.pdf' },
      { name: 'Algorithm Cheat Sheet', link: '/materials/algorithm-cheatsheet.pdf' }
    ],
    tags: ['career development', 'interview skills', 'technical']
  },
  {
    id: 2,
    title: 'Resume Building Workshop',
    startDateTime: '2025-05-22T13:00:00',
    endDateTime: '2025-05-22T15:00:00',
    location: 'Room H14, GUC Campus',
    meetingLink: null,
    shortDescription: 'Create a standout resume that highlights your skills and experiences.',
    longDescription: 'This hands-on workshop will guide you through creating an effective resume that catches employers\' attention. Learn how to showcase your skills, experiences, and education in a compelling way. Bring your laptop and current resume for personalized feedback.',
    maxParticipants: 30,
    currentParticipants: 25,
    registrationDeadline: '2025-05-21T23:59:59',
    status: 'upcoming',
    speakers: [
      {
        name: 'Mona Hady',
        title: 'Career Development Specialist',
        bio: 'Mona has helped over 1,000 students craft compelling resumes that led to internship and job offers. She specializes in personal branding and career narrative development.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      }
    ],
    agenda: [
      { time: '13:00 - 13:15', activity: 'Introduction to Resume Building' },
      { time: '13:15 - 13:45', activity: 'Resume Structure and Content' },
      { time: '13:45 - 14:30', activity: 'Hands-on Resume Building Session' },
      { time: '14:30 - 15:00', activity: 'Peer Review and Expert Feedback' }
    ],
    materials: [
      { name: 'Resume Template Package', link: '/materials/resume-templates.zip' },
      { name: 'Action Verbs for Resumes', link: '/materials/action-verbs.pdf' }
    ],
    tags: ['career development', 'resume', 'personal branding']
  },
  {
    id: 3,
    title: 'Industry Networking Event',
    startDateTime: '2025-06-05T17:00:00',
    endDateTime: '2025-06-05T19:30:00',
    location: 'Grand Hall, Main Campus',
    meetingLink: null,
    shortDescription: 'Connect with industry professionals and potential employers.',
    longDescription: 'This networking event brings together students and professionals from various industries for meaningful connections. Representatives from top companies will be present to discuss internship and job opportunities. Dress code is business casual.',
    maxParticipants: 100,
    currentParticipants: 78,
    registrationDeadline: '2025-06-04T23:59:59',
    status: 'upcoming',
    speakers: [
      {
        name: 'Tarek Mansour',
        title: 'CEO of TechFuture',
        bio: 'Tarek is a serial entrepreneur with three successful startups in his portfolio. He is passionate about connecting young talent with opportunities in the tech industry.',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      {
        name: 'Dalia Naguib',
        title: 'HR Director at GlobalBank',
        bio: 'Dalia oversees recruitment and talent development at one of Egypt\'s largest financial institutions. She has extensive experience in identifying and nurturing top talent.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      },
      {
        name: 'Omar Hassan',
        title: 'Lead Engineer at Amazon',
        bio: 'Omar is a GUC alumnus who now leads engineering teams at Amazon. He is passionate about mentoring students and helping them navigate tech careers.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
      }
    ],
    agenda: [
      { time: '17:00 - 17:30', activity: 'Registration and Welcome Reception' },
      { time: '17:30 - 18:00', activity: 'Opening Remarks and Industry Panel' },
      { time: '18:00 - 19:00', activity: 'Open Networking Session' },
      { time: '19:00 - 19:30', activity: 'Closing Remarks and Next Steps' }
    ],
    materials: [
      { name: 'Participating Companies Guide', link: '/materials/company-profiles.pdf' },
      { name: 'Networking Tips Sheet', link: '/materials/networking-tips.pdf' }
    ],
    tags: ['networking', 'career opportunities', 'professional development']
  }
];

export default scadWorkshops;