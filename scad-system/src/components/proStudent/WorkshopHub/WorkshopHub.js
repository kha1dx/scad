import React, { useState } from 'react';
import styled from 'styled-components';
import WorkshopCard from './components/WorkshopCard';
import WorkshopModal from './components/WorkshopModal';
import LiveWorkshopPanel from './components/LiveWorkshopPanel';
import PreRecordedPanel from './components/PreRecordedPanel';
import { diverseWorkshops } from '../../../data/mock/diverseWorkshops';
import { useNotifications } from '../../../contexts/NotificationContext';

const Container = styled.div`
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  
  h1 {
    margin: 0 0 1rem;
    color: ${({ theme }) => theme.textPrimary};
  }
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  background: ${({ active, theme }) => active ? theme.primary : '#F5F5F5'};
  color: ${({ active }) => active ? 'white' : '#37474F'};
  
  &:hover {
    background: ${({ active, theme }) => active ? theme.primary : '#E0E0E0'};
  }
`;

const WorkshopsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const WorkshopHub = () => {
  const [filter, setFilter] = useState('all');
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showLivePanel, setShowLivePanel] = useState(false);
  const [showPreRecordedPanel, setShowPreRecordedPanel] = useState(false);  const [registeredWorkshops, setRegisteredWorkshops] = useState([]);
  const { addNotification, deleteWorkshopNotifications } = useNotifications();

  const filteredWorkshops = diverseWorkshops.filter(workshop => {
    if (filter === 'registered') {
      return registeredWorkshops.includes(workshop.id);
    }
    if (filter === 'all') return true;
    return workshop.type === filter;
  });

  const handleRegister = async (workshop) => {
    setRegisteredWorkshops(prev => [...prev, workshop.id]);
    
    // Add notification for workshop registration
    addNotification({
      title: 'Workshop Registration',
      message: `You have successfully registered for "${workshop.title}"`,
      type: 'success',
      data: { workshopId: workshop.id }  // Store workshop ID for navigation
    });
  };
  const handleUnregister = (workshop) => {
    setRegisteredWorkshops(prev => prev.filter(id => id !== workshop.id));
    deleteWorkshopNotifications(workshop.id); // Remove all notifications related to this workshop
  };

  const handleViewDetails = (workshop) => {
    setSelectedWorkshop(workshop);
    setShowModal(true);
  };
  const handleWorkshopAction = (workshop) => {
    if (workshop.type === 'live') {
      setSelectedWorkshop(workshop);
      setShowLivePanel(true);
    } else if (workshop.type === 'upcoming') {
      const isRegistered = registeredWorkshops.includes(workshop.id);
      if (isRegistered) {
        handleUnregister(workshop);
      } else {
        setSelectedWorkshop(workshop);
        setShowModal(true);
      }
    } else if (workshop.type === 'pre-recorded') {
      // Show pre-recorded workshop player
      setSelectedWorkshop(workshop);
      setShowPreRecordedPanel(true);
    }
  };

  return (
    <Container>
      <Header>
        <h1>Workshop Hub</h1>
      </Header>

      <FiltersContainer>
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
        >
          All Workshops
        </FilterButton>
        <FilterButton 
          active={filter === 'live'} 
          onClick={() => setFilter('live')}
        >
          Live Now
        </FilterButton>
        <FilterButton 
          active={filter === 'upcoming'} 
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </FilterButton>
        <FilterButton 
          active={filter === 'pre-recorded'} 
          onClick={() => setFilter('pre-recorded')}
        >
          Pre-recorded
        </FilterButton>
        <FilterButton 
          active={filter === 'registered'} 
          onClick={() => setFilter('registered')}
        >
          Registered
        </FilterButton>
      </FiltersContainer>

      <WorkshopsGrid>        {filteredWorkshops.map(workshop => (
          <WorkshopCard
            key={workshop.id}
            workshop={workshop}
            onClick={handleWorkshopAction}
            onViewDetails={handleViewDetails}
            isRegistered={registeredWorkshops.includes(workshop.id)}
          />
        ))}
      </WorkshopsGrid>

      {showModal && selectedWorkshop && (
        <WorkshopModal
          workshop={selectedWorkshop}
          isRegistered={registeredWorkshops.includes(selectedWorkshop.id)}
          onClose={() => {
            setShowModal(false);
            setSelectedWorkshop(null);
          }}
          onRegister={handleRegister}
          onUnregister={handleUnregister}
          onJoin={(workshop) => {
            setShowModal(false);
            setShowLivePanel(true);
          }}
        />
      )}

      {showLivePanel && selectedWorkshop && (
        <LiveWorkshopPanel
          workshop={selectedWorkshop}
          onClose={() => {
            setShowLivePanel(false);
            setSelectedWorkshop(null);
          }}
        />
      )}

      {showPreRecordedPanel && selectedWorkshop && (
        <PreRecordedPanel
          workshop={selectedWorkshop}
          onClose={() => {
            setShowPreRecordedPanel(false);
            setSelectedWorkshop(null);
          }}
        />
      )}
    </Container>
  );
};

export default WorkshopHub;
