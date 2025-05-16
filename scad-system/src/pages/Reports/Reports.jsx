import React from 'react';
import styled from 'styled-components';
import ReportsList from '../../components/scadOffice/ReportsList/ReportsList';
import Layout from '../../components/layout/Layout/Layout';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageTitle = styled.h1`
  color: #ffffff;
  margin-bottom: 2rem;
  font-size: 2rem;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 80px;
    height: 4px;
    background-color: #4285F4;
  }
`;

const Reports = () => {
  return (
    <Layout>
      <PageContainer>
        <PageTitle>Student Internship Reports</PageTitle>
        <ReportsList />
      </PageContainer>
    </Layout>
  );
};

export default Reports;