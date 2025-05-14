import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Card, 
  glassDeep,
  Textarea
} from '../../../../styles/components';

const NotesContainer = styled(Card)`
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  height: 100%;
  ${glassDeep}
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SaveIndicator = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const TextArea = styled(Textarea)`
  flex: 1;
  resize: none;
  line-height: ${({ theme }) => theme.typography.lineHeight.normal};
  color: ${({ theme }) => theme.colors.textPrimary};
  background: transparent;
  
  &:focus {
    outline: none;
  }
`;

const Notes = ({ workshopId, onSave, initialValue = '', ...props }) => {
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
    <NotesContainer {...props}>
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
