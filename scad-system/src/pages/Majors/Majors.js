import React from 'react';
import MajorsList from '../../components/proStudent/MajorsList/MajorsList';
import { Container, PageContainer } from '../../styles/components/Layout';
import styled from 'styled-components';

const MajorsPageTitle = styled.h1`
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.textPrimary};
  font-size: 2rem;
  font-weight: 600;
`;

const MajorsPageDescription = styled.p`
  margin-bottom: 2rem;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1.1rem;
  max-width: 800px;
`;

const MajorsPage = () => {
  return (
    <PageContainer>
      <Container>
        <MajorsPageTitle>Academic Majors</MajorsPageTitle>
        <MajorsPageDescription>
          Explore various academic majors and their details to help you make informed decisions about your educational path.
        </MajorsPageDescription>
        <MajorsList />
      </Container>
    </PageContainer>
  );
};

export default MajorsPage;