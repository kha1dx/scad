/**
 * Mock data for the Pro Student Dashboard component
 * Contains all the static data used in the dashboard
 */

export const initialAppointments = [
  { id: 201, from: 'Pro Student', to: 'SCAD Office', status: 'accepted', date: '2025-05-15T10:30', reason: 'Career guidance discussion' }
]; 

export const mockWorkshops = [
  {
    id: 1,
    title: 'Technical Interview Preparation',
    date: 'May 15, 2025',
    location: 'Online (Zoom)',
    description: 'Learn strategies to ace technical interviews in the tech industry.'
  },
  {
    id: 2,
    title: 'Resume Building Workshop',
    date: 'May 22, 2025',
    location: 'Room H14, GUC Campus',
    description: 'Create a standout resume that highlights your skills and experiences.'
  },
  {
    id: 3,
    title: 'Industry Networking Event',
    date: 'June 5, 2025',
    location: 'Grand Hall, Main Campus',
    description: 'Connect with industry professionals and potential employers.'
  }
];

export const counselors = [
  {
    id: 1,
    name: 'Dr. Sarah Ahmed',
    specialty: 'Technology Careers',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Mon-Wed, 10:00 AM - 2:00 PM'
  },
  {
    id: 2,
    name: 'Dr. Mohamed Hassan',
    specialty: 'Engineering Careers',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Tue-Thu, 1:00 PM - 5:00 PM'
  },
  {
    id: 3,
    name: 'Dr. Laila Ibrahim',
    specialty: 'Business & Management',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: 'Wed-Fri, 9:00 AM - 12:00 PM'
  }
];