import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const NotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
`;

const NotesHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid #E0E0E0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  h3 {
    margin: 0;
    font-size: 1rem;
    color: #263238;
  }
`;

const TextArea = styled.textarea`
  flex: 1;
  padding: 1rem;
  border: none;
  resize: none;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #37474F;
  
  &:focus {
    outline: none;
  }
`;

const ButtonsContainer = styled.div`
  padding: 1rem;
  border-top: 1px solid #E0E0E0;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;
  
  &.primary {
    background: #2196F3;
    color: white;
    border: none;
    
    &:hover {
      background: #1976D2;
    }
  }
  
  &.secondary {
    background: white;
    color: #37474F;
    border: 1px solid #E0E0E0;
    
    &:hover {
      background: #F5F5F5;
    }
  }
`;

const AutoSaveIndicator = styled.div`
  font-size: 0.75rem;
  color: #757575;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 1rem;
`;

const Notes = ({ workshopId, onSave }) => {
  const [notes, setNotes] = useState('');
  const [lastSaved, setLastSaved] = useState(null);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving', 'error'

  useEffect(() => {
    // Load saved notes from localStorage
    const savedNotes = localStorage.getItem(`workshop-notes-${workshopId}`);
    if (savedNotes) {
      setNotes(savedNotes);
      setLastSaved(new Date());
    }
  }, [workshopId]);

  useEffect(() => {
    const saveTimer = setTimeout(async () => {
      if (notes.trim()) {
        try {
          setSaveStatus('saving');
          // Save to localStorage (in a real app, this would be an API call)
          localStorage.setItem(`workshop-notes-${workshopId}`, notes);
          setSaveStatus('saved');
          setLastSaved(new Date());
          onSave?.(notes);
        } catch (error) {
          setSaveStatus('error');
        }
      }
    }, 1000);

    return () => clearTimeout(saveTimer);
  }, [notes, workshopId, onSave]);

  const handleExport = () => {
    const blob = new Blob([notes], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workshop-notes-${workshopId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <NotesContainer>
      <NotesHeader>
        <h3>Workshop Notes</h3>
      </NotesHeader>
      
      <TextArea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Take notes during the workshop..."
      />
      
      <AutoSaveIndicator>
        {saveStatus === 'saving' && 'Saving...'}
        {saveStatus === 'saved' && lastSaved && 
          `Last saved: ${lastSaved.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}`
        }
        {saveStatus === 'error' && 'Error saving notes'}
      </AutoSaveIndicator>
      
      <ButtonsContainer>
        <Button className="secondary" onClick={handleExport}>
          Export Notes
        </Button>
      </ButtonsContainer>
    </NotesContainer>
  );
};

export default Notes;
