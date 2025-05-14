import React from 'react';
import { CardBody } from '../../../../styles/components';
import { CompanyCard, CompanyLogo } from '../../../../styles/components/CompaniesList';
import EnhancedStatusBadge from '../EnhancedStatusBadge';

const CompanyCardItem = ({ company, onClick }) => {
  return (
    <CompanyCard onClick={onClick}>
      <CardBody>
        <div style={{ 
          display: 'flex', 
          alignItems: 'flex-start', 
          gap: '1.2rem',
          position: 'relative'
        }}>
          <CompanyLogo style={{ flexShrink: 0 }}>
            <img src={company.logo} alt={company.name} />
          </CompanyLogo>
          <div style={{ 
            flex: 1, 
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%' 
          }}>
            <div>
              <h3 style={{ 
                margin: '0 0 0.4rem 0', 
                fontWeight: 700, 
                color: 'rgba(255, 255, 255, 0.95)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontSize: '1.1rem',
                letterSpacing: '0.3px'
              }}>
                {company.name}
              </h3>
              <p style={{ 
                margin: '0 0 0.8rem 0', 
                color: 'rgba(255, 255, 255, 0.7)', 
                fontSize: '0.9rem',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span>{company.industry}</span>
                <span style={{ 
                  width: '4px', 
                  height: '4px', 
                  borderRadius: '50%', 
                  background: 'rgba(255, 255, 255, 0.5)',
                  display: 'inline-block'
                }}></span>
                <span>{company.size}</span>
              </p>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.8rem',
              marginTop: 'auto'
            }}>
              <span style={{ 
                color: 'rgba(255, 255, 255, 0.7)', 
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                </svg>
                {new Date(company.applicationDate).toLocaleDateString()}
              </span>
              <div style={{ 
                flexShrink: 0,
                marginLeft: 'auto'
              }}>
                <EnhancedStatusBadge status={company.status} />
              </div>
            </div>
          </div>
        </div>
      </CardBody>
    </CompanyCard>
  );
};

export default CompanyCardItem;
