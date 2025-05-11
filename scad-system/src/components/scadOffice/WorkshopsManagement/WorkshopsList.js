import React, { useState } from 'react';
import styled from 'styled-components';
import { Card, Button, Input } from '../../../styles/components';

const WorkshopsContainer = styled(Card)`
  padding: 1.5rem;
  margin-bottom: 1rem;
`;

const WorkshopsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
`;

const TableHeader = styled.th`
  text-align: left;
  padding: 0.75rem;
  background-color: ${({ theme }) => theme.colors.backgroundLight};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: ${({ theme }) => theme.colors.backgroundLight};
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.backgroundHover};
  }
`;

const TableCell = styled.td`
  padding: 0.75rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
`;

const ActionCell = styled(TableCell)`
  text-align: right;
  white-space: nowrap;
`;

const TitleCell = styled(TableCell)`
  font-weight: 500;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const SearchInput = styled(Input)`
  flex: 1;
  min-width: 200px;
`;

const StatusFilter = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const StatusButton = styled.button`
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  border: 1px solid ${({ theme, active }) => active ? theme.colors.primary : theme.colors.borderColor};
  background-color: ${({ theme, active }) => active ? theme.colors.primaryLight : 'transparent'};
  color: ${({ theme, active }) => active ? theme.colors.primary : theme.colors.textSecondary};
  cursor: pointer;
  font-size: 0.85rem;
  
  &:hover {
    background-color: ${({ theme, active }) => active ? theme.colors.primaryLight : theme.colors.backgroundHover};
  }
`;

const NoWorkshopsMessage = styled.div`
  padding: 2rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ActionButton = styled(Button)`
  margin-left: 0.5rem;
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.85rem;
  background-color: ${({ status, theme }) => 
    status === 'upcoming' 
      ? theme.colors.infoLight 
      : status === 'in-progress' 
        ? theme.colors.warningLight 
        : status === 'completed' 
          ? theme.colors.successLight 
          : theme.colors.dangerLight};
  color: ${({ status, theme }) => 
    status === 'upcoming' 
      ? theme.colors.info 
      : status === 'in-progress' 
        ? theme.colors.warning 
        : status === 'completed' 
          ? theme.colors.success 
          : theme.colors.danger};
`;

// Format date for display
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const WorkshopsList = ({ 
  workshops, 
  onCreateWorkshop, 
  onSelectWorkshop,
  onEditWorkshop, 
  onDeleteWorkshop,
  filterText,
  setFilterText,
  filterStatus,
  setFilterStatus
}) => {
  
  // Handle search input change
  const handleSearchChange = (e) => {
    setFilterText(e.target.value);
  };
  
  // Handle status filter change
  const handleStatusFilterChange = (status) => {
    setFilterStatus(status);
  };
  
  return (
    <WorkshopsContainer>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Workshop Management</h2>
        <Button onClick={onCreateWorkshop}>+ Create New Workshop</Button>
      </div>
      
      <FilterContainer>
        <SearchInput
          type="text"
          placeholder="Search workshops by title or description..."
          value={filterText}
          onChange={handleSearchChange}
        />
        
        <StatusFilter>
          <StatusButton 
            active={filterStatus === 'all'} 
            onClick={() => handleStatusFilterChange('all')}
          >
            All
          </StatusButton>
          <StatusButton 
            active={filterStatus === 'upcoming'} 
            onClick={() => handleStatusFilterChange('upcoming')}
          >
            Upcoming
          </StatusButton>
          <StatusButton 
            active={filterStatus === 'in-progress'} 
            onClick={() => handleStatusFilterChange('in-progress')}
          >
            In Progress
          </StatusButton>
          <StatusButton 
            active={filterStatus === 'completed'} 
            onClick={() => handleStatusFilterChange('completed')}
          >
            Completed
          </StatusButton>
          <StatusButton 
            active={filterStatus === 'cancelled'} 
            onClick={() => handleStatusFilterChange('cancelled')}
          >
            Cancelled
          </StatusButton>
        </StatusFilter>
      </FilterContainer>
      
      {workshops.length > 0 ? (
        <WorkshopsTable>
          <thead>
            <tr>
              <TableHeader>Workshop</TableHeader>
              <TableHeader>Date & Time</TableHeader>
              <TableHeader>Location</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Participants</TableHeader>
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {workshops.map(workshop => (
              <TableRow key={workshop.id}>
                <TitleCell onClick={() => onSelectWorkshop(workshop)} style={{ cursor: 'pointer' }}>
                  {workshop.title}
                </TitleCell>
                <TableCell>
                  {formatDate(workshop.startDateTime)}
                </TableCell>
                <TableCell>{workshop.location}</TableCell>
                <TableCell>
                  <StatusBadge status={workshop.status}>
                    {workshop.status === 'upcoming'
                      ? 'Upcoming'
                      : workshop.status === 'in-progress'
                        ? 'In Progress'
                        : workshop.status === 'completed'
                          ? 'Completed'
                          : 'Cancelled'}
                  </StatusBadge>
                </TableCell>
                <TableCell>
                  {workshop.currentParticipants || 0}/{workshop.maxParticipants || 'unlimited'}
                </TableCell>
                <ActionCell>
                  <ActionButton variant="secondary" size="small" onClick={() => onSelectWorkshop(workshop)}>
                    View
                  </ActionButton>
                  <ActionButton variant="secondary" size="small" onClick={() => onEditWorkshop(workshop)}>
                    Edit
                  </ActionButton>
                  <ActionButton variant="danger" size="small" onClick={() => onDeleteWorkshop(workshop.id)}>
                    Delete
                  </ActionButton>
                </ActionCell>
              </TableRow>
            ))}
          </tbody>
        </WorkshopsTable>
      ) : (
        <NoWorkshopsMessage>
          No workshops found. {filterText || filterStatus !== 'all' ? 'Try adjusting your filters.' : 'Create a new workshop to get started.'}
        </NoWorkshopsMessage>
      )}
    </WorkshopsContainer>
  );
};

export default WorkshopsList;