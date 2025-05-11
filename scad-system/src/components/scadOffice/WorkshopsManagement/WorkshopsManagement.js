import React, { useState, useEffect } from 'react';
import { PageHeader, Grid, GridItem } from '../../../styles/components';
import { SpacePageContainer, GlassContainer, GlowingPageTitle } from '../../../styles/components/CompaniesList';
import { useNotifications } from '../../../contexts/NotificationContext';
import { scadWorkshops as initialWorkshops } from '../../../data/mock/scadOffice/workshopsData';
import WorkshopsList from './WorkshopsList';
import WorkshopForm from './WorkshopForm';
import WorkshopDetails from './WorkshopDetails';

const WorkshopsManagement = () => {
  // State for workshops data
  const [workshops, setWorkshops] = useState(initialWorkshops);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const { addNotification } = useNotifications();

  // Filter workshops based on search text and status
  const filteredWorkshops = workshops.filter(workshop => {
    const matchesText = workshop.title.toLowerCase().includes(filterText.toLowerCase()) ||
                        workshop.shortDescription.toLowerCase().includes(filterText.toLowerCase());
    const matchesStatus = filterStatus === 'all' || workshop.status === filterStatus;
    
    return matchesText && matchesStatus;
  });

  // Handle workshop selection
  const handleSelectWorkshop = (workshop) => {
    setSelectedWorkshop(workshop);
    setIsViewOpen(true);
    setIsFormOpen(false);
  };

  // Handle creating a new workshop
  const handleCreateWorkshop = () => {
    setSelectedWorkshop(null);
    setIsEditing(false);
    setIsFormOpen(true);
    setIsViewOpen(false);
  };

  // Handle editing a workshop
  const handleEditWorkshop = (workshop) => {
    setSelectedWorkshop(workshop);
    setIsEditing(true);
    setIsFormOpen(true);
    setIsViewOpen(false);
  };

  // Handle saving a workshop (create or update)
  const handleSaveWorkshop = (workshopData) => {
    if (isEditing) {
      // Update existing workshop
      const updatedWorkshops = workshops.map(workshop => 
        workshop.id === workshopData.id ? workshopData : workshop
      );
      setWorkshops(updatedWorkshops);
      addNotification({
        title: 'Success',
        message: `Workshop "${workshopData.title}" has been updated.`,
        type: 'success'
      });
    } else {
      // Create new workshop with a generated ID
      const newWorkshop = {
        ...workshopData,
        id: Math.max(...workshops.map(w => w.id), 0) + 1
      };
      setWorkshops([...workshops, newWorkshop]);
      addNotification({
        title: 'Success',
        message: `Workshop "${workshopData.title}" has been created.`,
        type: 'success'
      });
    }
    
    setIsFormOpen(false);
  };

  // Handle deleting a workshop
  const handleDeleteWorkshop = (workshopId) => {
    const workshopToDelete = workshops.find(w => w.id === workshopId);
    
    if (window.confirm(`Are you sure you want to delete the workshop "${workshopToDelete.title}"?`)) {
      const updatedWorkshops = workshops.filter(workshop => workshop.id !== workshopId);
      setWorkshops(updatedWorkshops);
      
      addNotification({
        title: 'Workshop Deleted',
        message: `Workshop "${workshopToDelete.title}" has been deleted.`,
        type: 'info'
      });
      
      if (isViewOpen && selectedWorkshop?.id === workshopId) {
        setIsViewOpen(false);
        setSelectedWorkshop(null);
      }
    }
  };

  // Handle closing the form or details view
  const handleClose = () => {
    setIsFormOpen(false);
    setIsViewOpen(false);
    setSelectedWorkshop(null);
  };

  return (
    <SpacePageContainer>
      <GlassContainer>
        <PageHeader>
          <GlowingPageTitle>Workshops Management</GlowingPageTitle>
        </PageHeader>
        
        <Grid columns={isFormOpen || isViewOpen ? 2 : 1}>
          <GridItem>
            <WorkshopsList 
              workshops={filteredWorkshops}
              onCreateWorkshop={handleCreateWorkshop}
              onSelectWorkshop={handleSelectWorkshop}
              onEditWorkshop={handleEditWorkshop}
              onDeleteWorkshop={handleDeleteWorkshop}
              filterText={filterText}
              setFilterText={setFilterText}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          </GridItem>
          
          {isFormOpen && (
            <GridItem>
              <WorkshopForm 
                workshop={isEditing ? selectedWorkshop : null}
                isEditing={isEditing}
                onSave={handleSaveWorkshop}
                onCancel={handleClose}
              />
            </GridItem>
          )}
          
          {isViewOpen && selectedWorkshop && (
            <GridItem>
              <WorkshopDetails 
                workshop={selectedWorkshop}
                onEdit={() => handleEditWorkshop(selectedWorkshop)}
                onDelete={() => handleDeleteWorkshop(selectedWorkshop.id)}
                onClose={handleClose}
              />
            </GridItem>
          )}
        </Grid>
      </GlassContainer>
    </SpacePageContainer>
  );
};

export default WorkshopsManagement;