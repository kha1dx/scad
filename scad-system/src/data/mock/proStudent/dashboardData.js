/**
 * Mock data for the Pro Student Dashboard component
 * Contains all the static data used in the dashboard
 */

import { scadWorkshops } from '../scadOffice/workshopsData';

export const initialAppointments = [
  { id: 201, from: 'Pro Student', to: 'SCAD Office', status: 'accepted', date: '2025-05-15T10:30', reason: 'Career guidance discussion' }
]; 

// Transform SCAD workshop data into a format suitable for Pro Student dashboard
export const mockWorkshops = scadWorkshops.map(workshop => ({
  id: workshop.id,
  title: workshop.title,
  startDateTime: workshop.startDateTime,
  endDateTime: workshop.endDateTime,
  date: new Date(workshop.startDateTime).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  location: workshop.location,
  description: workshop.shortDescription,
  speakerBio: workshop.speakers.length > 0 ? workshop.speakers[0].bio : '',
  agenda: workshop.agenda.map(item => `${item.time} - ${item.activity}`),
  status: workshop.status
}));

// Export an initial empty array for the workshop management state
export const initialWorkshopsState = {
  workshops: [...mockWorkshops],
  loading: false,
  error: null
};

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