import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const NotesContainer = styled.div`
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1rem;
  color: #263238;
`;

const SaveIndicator = styled.div`
  font-size: 0.875rem;
  color: #757575;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TextArea = styled.textarea`
  flex: 1;
  border: none;
  resize: none;
  font-family: inherit;
  line-height: 1.5;
  color: #37474F;
  
  &:focus {
    outline: none;
  }
`;

const Notes = ({ workshopId, onSave, initialValue = '' }) => {
  const [notes, setNotes] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    const savedNotes = localStorage.getItem(`workshop-notes-${workshopId}`);
    if (savedNotes && !initialValue) {
      setNotes(savedNotes);
    }
  }, [workshopId, initialValue]);

  useEffect(() => {
    const saveTimeout = setTimeout(() => {
      if (notes !== initialValue) {
        setIsSaving(true);
        localStorage.setItem(`workshop-notes-${workshopId}`, notes);
        onSave?.(notes);
        setLastSaved(new Date());
        setIsSaving(false);
      }
    }, 1000);

    return () => clearTimeout(saveTimeout);
  }, [notes, workshopId, onSave, initialValue]);

  const formatLastSaved = (date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  };

  return (
    <NotesContainer>
      <Header>
        <Title>Workshop Notes</Title>
        <SaveIndicator>
          {isSaving ? 'Saving...' : lastSaved && `Last saved at ${formatLastSaved(lastSaved)}`}
        </SaveIndicator>
      </Header>
      <TextArea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Take notes here..."
      />
    </NotesContainer>
  );
};

export default Notes;
