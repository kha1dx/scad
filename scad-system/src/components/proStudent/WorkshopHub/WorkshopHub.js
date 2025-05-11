import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import WorkshopCard from './components/WorkshopCard';
import WorkshopModal from './components/WorkshopModal';
import LiveWorkshopPanel from './components/LiveWorkshopPanel';
import PreRecordedPanel from './components/PreRecordedPanel';
import { diverseWorkshops } from '../../../data/mock/diverseWorkshops';

const Container = styled.div`
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 32px;
`;

const Title = styled.h1`
  margin: 0 0 8px 0;
  color: #263238;
  font-size: 2rem;
`;

const Description = styled.p`
  margin: 0;
  color: #546E7A;
  font-size: 1.125rem;
`;

const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  border-bottom: 1px solid #E0E0E0;
`;

const Tab = styled.button`
  padding: 12px 24px;
  border: none;
  background: none;
  border-bottom: 2px solid ${props => props.active ? '#2196F3' : 'transparent'};
  color: ${props => props.active ? '#2196F3' : '#546E7A'};
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #2196F3;
  }
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FilterLabel = styled.label`
  color: #546E7A;
  font-size: 0.875rem;
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #E0E0E0;
  background-color: white;
  color: #263238;
  font-size: 0.875rem;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
  }
`;

const WorkshopGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 48px 0;
  color: #546E7A;
  
  h3 {
    margin: 0 0 8px 0;
    color: #263238;
  }
  
  p {
    margin: 0;
  }
`;

const WorkshopHub = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [activeWorkshop, setActiveWorkshop] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [registrationStatus, setRegistrationStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('all');
  const [registeredWorkshops, setRegisteredWorkshops] = useState([]);

  const [completedWorkshops] = useState([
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
  ]);

  const getWorkshopStatus = useCallback((workshop) => {
    const now = new Date();
    
    if (completedWorkshops.some(cw => cw.id === workshop.id)) {
      return 'completed';
    }
    
    if (workshop.type === 'recorded' || workshop.type === 'pre-recorded') {
      return 'recorded';
    }
    
    const [startTime] = workshop.time.split(' - ');
    const workshopDate = new Date(`${workshop.date} ${startTime}`);
    
    if (now < workshopDate) {
      return 'upcoming';
    }
    
    const [endTime] = workshop.time.split(' - ').reverse();
    const workshopEndDate = new Date(`${workshop.date} ${endTime}`);
    
    if (now >= workshopDate && now <= workshopEndDate) {
      return 'live';
    }
    
    return 'completed';
  }, [completedWorkshops]);

  const handleRegister = async (workshop) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setRegisteredWorkshops(prev => {
        if (prev.some(w => w.id === workshop.id)) {
          return prev;
        }
        return [...prev, workshop];
      });

      setActiveTab('registered');
      setSelectedWorkshop(null);
    } catch (error) {
      console.error('Failed to register for workshop:', error);
    }
  };

  const handleJoinLive = (workshop) => {
    setActiveWorkshop({ type: 'live', workshop });
    setSelectedWorkshop(null);
  };

  const handleWatchRecorded = (workshop) => {
    setActiveWorkshop({ type: 'recorded', workshop });
    setSelectedWorkshop(null);
  };

  const handleClosePanel = () => {
    setActiveWorkshop(null);
  };

  const getFilteredWorkshops = () => {
    let workshops = [];

    switch (activeTab) {
      case 'upcoming':
        workshops = diverseWorkshops.filter(w => getWorkshopStatus(w) === 'upcoming');
        break;
      case 'live':
        workshops = diverseWorkshops.filter(w => getWorkshopStatus(w) === 'live');
        break;
      case 'recorded':
        workshops = diverseWorkshops.filter(w => getWorkshopStatus(w) === 'recorded');
        break;
      case 'registered':
        workshops = diverseWorkshops.filter(w => 
          registeredWorkshops.some(rw => rw.id === w.id) && 
          !completedWorkshops.some(cw => cw.id === w.id)
        );
        break;
      case 'completed':
        workshops = diverseWorkshops.filter(w => 
          completedWorkshops.some(cw => cw.id === w.id)
        );
        break;
      default:
        workshops = diverseWorkshops;
    }

    if (registrationStatus !== 'all') {
      workshops = workshops.filter(workshop => {
        const isFull = workshop.currentAttendees >= workshop.maxAttendees;
        return registrationStatus === 'available' ? !isFull : isFull;
      });
    }

    return workshops;
  };

  const filteredWorkshops = getFilteredWorkshops();

  return (
    <Container>
      <Header>
        <Title>Online Workshops</Title>
        <Description>Build your skills with interactive online workshops led by industry experts</Description>
      </Header>

      <Tabs>
        <Tab 
          active={activeTab === 'all'} 
          onClick={() => setActiveTab('all')}
        >
          All Workshops
        </Tab>
        <Tab 
          active={activeTab === 'upcoming'} 
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming
        </Tab>
        <Tab 
          active={activeTab === 'live'} 
          onClick={() => setActiveTab('live')}
        >
          Live Now
        </Tab>
        <Tab 
          active={activeTab === 'recorded'} 
          onClick={() => setActiveTab('recorded')}
        >
          Pre-recorded
        </Tab>
        <Tab 
          active={activeTab === 'registered'} 
          onClick={() => setActiveTab('registered')}
        >
          Registered
        </Tab>
        <Tab 
          active={activeTab === 'completed'} 
          onClick={() => setActiveTab('completed')}
        >
          Completed
        </Tab>
      </Tabs>

      {activeTab === 'all' && (
        <FiltersContainer>
          <FilterGroup>
            <FilterLabel>Registration:</FilterLabel>
            <FilterSelect
              value={registrationStatus}
              onChange={e => setRegistrationStatus(e.target.value)}
            >
              <option value="all">All Workshops</option>
              <option value="available">Available</option>
              <option value="full">Full</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersContainer>
      )}

      {filteredWorkshops.length > 0 ? (
        <WorkshopGrid>
          {filteredWorkshops.map(workshop => (
            <WorkshopCard
              key={workshop.id}
              workshop={workshop}
              onClick={workshop => {
                const status = getWorkshopStatus(workshop);
                switch (status) {
                  case 'live':
                    handleJoinLive(workshop);
                    break;
                  case 'recorded':
                    handleWatchRecorded(workshop);
                    break;
                  case 'upcoming':
                    handleRegister(workshop);
                    break;
                }
              }}
              onViewDetails={() => setSelectedWorkshop(workshop)}
              isRegistered={registeredWorkshops.some(rw => rw.id === workshop.id)}
              isCompleted={completedWorkshops.some(cw => cw.id === workshop.id)}
            />
          ))}
        </WorkshopGrid>
      ) : (
        <EmptyState>
          <h3>No Workshops Found</h3>
          <p>Try adjusting your filters to find more workshops</p>
        </EmptyState>
      )}

      {selectedWorkshop && (
        <WorkshopModal
          workshop={selectedWorkshop}
          onClose={() => setSelectedWorkshop(null)}
          onRegister={handleRegister}
          onJoin={handleJoinLive}
          onWatch={handleWatchRecorded}
          isRegistered={registeredWorkshops.some(w => w.id === selectedWorkshop.id)}
          isCompleted={completedWorkshops.some(w => w.id === selectedWorkshop.id)}
          completedData={completedWorkshops.find(w => w.id === selectedWorkshop.id)}
        />
      )}

      {activeWorkshop && activeWorkshop.type === 'live' && (
        <LiveWorkshopPanel
          workshop={activeWorkshop.workshop}
          onClose={handleClosePanel}
        />
      )}

      {activeWorkshop && activeWorkshop.type === 'recorded' && (
        <PreRecordedPanel
          workshop={activeWorkshop.workshop}
          onClose={handleClosePanel}
        />
      )}
    </Container>
  );
};

export default WorkshopHub;
