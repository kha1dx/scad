import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { useAuth } from '../../../contexts/AuthContext';
import styled from 'styled-components';

const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
`;

const Main = styled.main`
  flex: 1;
  padding: 2rem 0;
`;

const Layout = ({ children }) => {
  const { user } = useAuth();
  
  return (
    <LayoutContainer>
      {user && <Header />}
      <Main>
        {children}
      </Main>
      <Footer />
    </LayoutContainer>
  );
};

export default Layout;