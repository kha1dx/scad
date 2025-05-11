import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const NotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  overflow: hidden;
`;

const NotesHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid #E0E0E0;
  background: #FAFAFA;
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

const AutoSaveIndicator = styled.div`
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  color: #757575;
  border-top: 1px solid #E0E0E0;
`;

const ButtonsContainer = styled.div`
  padding: 0.5rem;
  border-top: 1px solid #E0E0E0;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  
  &.primary {
    background: #2196F3;
    color: white;
    
    &:hover {
      background: #1976D2;
    }
  }
  
  &.secondary {
    background: #E0E0E0;
    color: #37474F;
    
    &:hover {
      background: #BDBDBD;
    }
  }
`;

const Notes = ({ workshopId, initialValue = '', onSave }) => {
  const [notes, setNotes] = useState(initialValue);
  const [saveStatus, setSaveStatus] = useState('');
  const [lastSaved, setLastSaved] = useState(null);
  const [autoSaveTimeout, setAutoSaveTimeout] = useState(null);

  useEffect(() => {
    // Load saved notes on component mount
    const savedNotes = localStorage.getItem(`workshop-notes-${workshopId}`);
    if (savedNotes && !initialValue) {
      setNotes(savedNotes);
    }
  }, [workshopId, initialValue]);

  const handleChange = (e) => {
    setNotes(e.target.value);
    setSaveStatus('typing');
    
    // Clear existing timeout
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
    }
    
    // Set new timeout for auto-save
    const timeoutId = setTimeout(() => {
      handleSave(e.target.value);
    }, 1000);
    
    setAutoSaveTimeout(timeoutId);
  };

  const handleSave = async (value) => {
    try {
      setSaveStatus('saving');
      await onSave(value);
      localStorage.setItem(`workshop-notes-${workshopId}`, value);
      setSaveStatus('saved');
      setLastSaved(new Date());
    } catch (error) {
      console.error('Failed to save notes:', error);
      setSaveStatus('error');
    }
  };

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
        onChange={handleChange}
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
