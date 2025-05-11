import React from 'react';
import { 
  ModalOverlay, 
  ModalContent 
} from '../../../../styles/components/InternshipListing';
import InternshipApplication from '../../InternshipApplication/InternshipApplication';

const ApplicationModal = ({ internship, onClose }) => {
  return (
    <ModalOverlay>
      <ModalContent>
        <InternshipApplication 
          internship={internship} 
          onClose={onClose} 
        />
      </ModalContent>
    </ModalOverlay>
  );
};

export default ApplicationModal;
