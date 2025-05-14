/**
 * Mock data for career counselors
 * This file contains mock data for career counselors in the SCAD system
 */

export const counselors = [
  {
    id: 1,
    name: 'Dr. Sarah Ahmed',
    specialty: 'Technology Careers',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: [
      { day: 'Monday', time: '10:00 AM - 2:00 PM' },
      { day: 'Wednesday', time: '1:00 PM - 5:00 PM' },
      { day: 'Friday', time: '9:00 AM - 1:00 PM' }
    ],
    rating: 4.8,
    reviews: 24
  },
  {
    id: 2,
    name: 'Dr. Mohamed Hassan',
    specialty: 'Engineering Careers',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    availability: [
      { day: 'Tuesday', time: '9:00 AM - 1:00 PM' },
      { day: 'Thursday', time: '2:00 PM - 6:00 PM' },
      { day: 'Saturday', time: '10:00 AM - 2:00 PM' }
    ],
    rating: 4.9,
    reviews: 31
  }
]; 