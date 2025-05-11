/**
 * Mock data for workshops in the SCAD system with diverse topics
 * Centralizes workshop data for the WorkshopHub component
 */

const currentDate = new Date('2025-05-11');

export const diverseWorkshops = [
  // Live Now Workshops
  {
    id: 'WS-2025-001',
    title: 'Digital Marketing Analytics',
    category: 'Marketing',
    description: 'Master digital marketing analytics tools and metrics. Learn to create data-driven marketing strategies and measure campaign success.',
    date: '2025-05-11',
    time: '10:00 - 12:00',
    duration: '2 hours',
    type: 'live',
    price: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    maxAttendees: 40,
    currentAttendees: 35,
    presenter: 'Sarah Johnson',
    presenterImage: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e',
    presenterBio: 'Digital Marketing Director with 10+ years experience in analytics and campaign optimization.',
    prerequisites: ['Basic marketing knowledge', 'Familiarity with analytics tools'],
    materials: ['Analytics Dashboard Guide', 'ROI Calculator Template'],
    meetingLink: 'https://meeting.workshop/digital-marketing',
    chatEnabled: true,
    rating: 4.8,
    reviews: []
  },
  // ...11 more workshops as in the previous content...
];

// Mock data for completed workshops
export const completedWorkshops = [
  {
    id: 'WS-2025-003',
    title: 'AI in Architectural Design',
    date: '2025-05-11',
    presenter: 'Prof. Elena Rodriguez',
    status: 'completed',
    certificate: 'CERT-2025-003',
    rating: 5,
    feedback: 'Excellent workshop! Really helped me understand AI applications in architecture.'
  }
];
