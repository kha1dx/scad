import React from 'react';
import { CardBody, StatusBadge } from '../../../../styles/components';
import { 
  ReportCard, 
  ReportInfo, 
  ReportTitle, 
  StudentDetails, 
  StudentAvatar, 
  CompanyLogo 
} from '../../../../styles/components/ReportsList';

const ReportCardItem = ({ report, onClick }) => {
  // Function to get status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <StatusBadge status="pending">Pending</StatusBadge>;
      case 'flagged':
        return <StatusBadge status="warning">Flagged</StatusBadge>;
      case 'accepted':
        return <StatusBadge status="accepted">Accepted</StatusBadge>;
      case 'rejected':
        return <StatusBadge status="rejected">Rejected</StatusBadge>;
      default:
        return <StatusBadge>Unknown</StatusBadge>;
    }
  };

  return (
    <ReportCard onClick={onClick}>
      <CardBody>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <StudentAvatar style={{ width: '60px', height: '60px', marginRight: '1rem' }}>
            <img src={report.studentImage} alt={report.studentName} />
          </StudentAvatar>
          <ReportInfo>
            <ReportTitle>{report.title}</ReportTitle>
            <StudentDetails>{report.studentName} • {report.studentId} • {report.studentMajor}</StudentDetails>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <CompanyLogo>
                  <img src={report.companyLogo} alt={report.company} />
                </CompanyLogo>
                <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.85rem' }}>
                  {report.company} • {new Date(report.submissionDate).toLocaleDateString()}
                </span>
              </div>
              {getStatusBadge(report.status)}
            </div>
          </ReportInfo>
        </div>
      </CardBody>
    </ReportCard>
  );
};

export default ReportCardItem;
