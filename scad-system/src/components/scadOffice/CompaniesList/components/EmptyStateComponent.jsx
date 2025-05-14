import React from 'react';
import { CardBody } from '../../../../styles/components';
import { EmptyCard } from '../../../../styles/components/CompaniesList';

const EmptyStateComponent = () => {
  return (
    <EmptyCard>
      <CardBody>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h3 style={{ color: 'rgba(255, 255, 255, 0.9)', textShadow: '0 0 8px rgba(99, 102, 241, 0.4)' }}>
            No companies found
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            Try adjusting your search filters
          </p>
        </div>
      </CardBody>
    </EmptyCard>
  );
};

export default EmptyStateComponent;
