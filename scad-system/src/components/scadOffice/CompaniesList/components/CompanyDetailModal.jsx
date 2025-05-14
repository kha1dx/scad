import React from 'react';
import { CardBody, Grid, GridItem, Flex, Divider } from '../../../../styles/components';
import { 
  CompanyModal, 
  ModalCard, 
  ModalHeader, 
  CloseButton,
  CompanyLogo,
  DetailItem,
  DocumentCard,
  DocumentIcon,
  ActionButton
} from '../../../../styles/components/CompaniesList';
import EnhancedStatusBadge from '../EnhancedStatusBadge';

const CompanyDetailModal = ({ 
  company, 
  onClose, 
  onApprove, 
  onReject 
}) => {
  if (!company) return null;
  
  return (
    <CompanyModal>
      <ModalCard>
        <ModalHeader>
          <h2>{company.name}</h2>
          <CloseButton onClick={onClose}>Close</CloseButton>
        </ModalHeader>
        <CardBody>
          <Flex alignItems="center" gap="1.2rem" marginBottom="1.8rem">
            <CompanyLogo style={{ width: '85px', height: '85px' }}>
              <img src={company.logo} alt={company.name} />
            </CompanyLogo>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{ 
                margin: '0 0 0.5rem 0', 
                color: '#fff', 
                fontSize: '1.4rem', 
                fontWeight: 600,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {company.name}
              </h3>
              <p style={{ 
                margin: 0, 
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.95rem'
              }}>
                {company.industry} • {company.size}
              </p>
            </div>
          </Flex>
          
          <Grid columns={2} mobileColumns={1}>
            <GridItem>
              <DetailItem>
                <strong>Company ID:</strong> <span>{company.id}</span>
              </DetailItem>
              <DetailItem>
                <strong>Email:</strong> <span>{company.email}</span>
              </DetailItem>
              <DetailItem>
                <strong>Application Date:</strong> <span>{new Date(company.applicationDate).toLocaleDateString()}</span>
              </DetailItem>
            </GridItem>
            <GridItem>
              <DetailItem>
                <strong>Industry:</strong> <span>{company.industry}</span>
              </DetailItem>
              <DetailItem>
                <strong>Size:</strong> <span>{company.size}</span>
              </DetailItem>
              <DetailItem>
                <strong>Current Status:</strong> <span><EnhancedStatusBadge status={company.status} /></span>
              </DetailItem>
            </GridItem>
          </Grid>
          
          <Divider style={{ 
            margin: '1.8rem 0', 
            background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.4), rgba(79, 70, 229, 0.2))', 
            height: '2px', 
            borderRadius: '1px' 
          }} />
          
          <h3 style={{ 
            color: '#fff', 
            marginBottom: '1.2rem', 
            fontSize: '1.2rem', 
            position: 'relative', 
            display: 'inline-block' 
          }}>
            Company Description
            <span style={{ 
              position: 'absolute', 
              bottom: '-5px', 
              left: '0', 
              width: '70%', 
              height: '2px', 
              background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.7), transparent)', 
              borderRadius: '1px' 
            }}></span>
          </h3>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            lineHeight: '1.7',
            fontSize: '0.95rem',
            backgroundColor: 'rgba(15, 23, 42, 0.3)',
            padding: '1rem 1.2rem',
            borderRadius: '8px',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            margin: '0 0 1.5rem 0'
          }}>{company.description}</p>
          
          <h3 style={{ 
            color: '#fff', 
            marginTop: '1.8rem', 
            marginBottom: '1.2rem',
            fontSize: '1.2rem', 
            position: 'relative', 
            display: 'inline-block' 
          }}>
            Submitted Documents
            <span style={{ 
              position: 'absolute', 
              bottom: '-5px', 
              left: '0', 
              width: '70%', 
              height: '2px', 
              background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.7), transparent)', 
              borderRadius: '1px' 
            }}></span>
          </h3>
          
          {company.documents.map((doc, index) => (
            <DocumentCard key={index}>
              <DocumentIcon>
                <span>📄</span>
              </DocumentIcon>
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontWeight: 600, 
                  color: 'rgba(255, 255, 255, 0.9)',
                  marginBottom: '0.3rem',
                  fontSize: '0.95rem'
                }}>{doc.name}</div>
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: 'rgba(255, 255, 255, 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ fontWeight: 600 }}>{doc.type}</span> 
                  <span style={{ 
                    width: '4px', 
                    height: '4px', 
                    borderRadius: '50%', 
                    background: 'rgba(255, 255, 255, 0.5)' 
                  }}></span> 
                  <span>{doc.size}</span>
                </div>
              </div>
              <ActionButton size="small" style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}>
                Download
              </ActionButton>
            </DocumentCard>
          ))}
          
          <Divider style={{ 
            margin: '2rem 0', 
            background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.4), rgba(79, 70, 229, 0.2))', 
            height: '2px', 
            borderRadius: '1px',
            position: 'relative'
          }} />
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '1.5rem',
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
            padding: '1rem 1.2rem',
            borderRadius: '10px',
            border: '1px solid rgba(99, 102, 241, 0.2)'
          }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'rgba(99, 102, 241, 0.2)', 
              marginRight: '1rem',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1.1rem'
            }}>ℹ️</div>
            <div>
              <h3 style={{ color: '#fff', marginBottom: '0.3rem', fontSize: '1.2rem' }}>Application Decision</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>Review the company's application and make a decision.</p>
            </div>
          </div>
          
          <Flex gap="1.2rem" marginTop="1.5rem" justifyContent="flex-start" wrap="wrap">
            <ActionButton
              style={{
                background: 'rgba(16, 185, 129, 0.7)',
                borderColor: 'rgba(16, 185, 129, 0.5)'
              }}
              onClick={onApprove}
              disabled={company.status === 'approved'}
            >
              Approve Application
            </ActionButton>
            <ActionButton 
              style={{
                background: 'rgba(239, 68, 68, 0.7)',
                borderColor: 'rgba(239, 68, 68, 0.5)'
              }}
              onClick={onReject}
              disabled={company.status === 'rejected'}
            >
              Reject Application
            </ActionButton>
          </Flex>
        </CardBody>
      </ModalCard>
    </CompanyModal>
  );
};

export default CompanyDetailModal;
