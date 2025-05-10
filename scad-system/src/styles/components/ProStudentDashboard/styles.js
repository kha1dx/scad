import styled from 'styled-components';

// Dashboard Container and Layout Components
export const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
  font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
`;

export const WelcomeSection = styled.div`
  margin-bottom: 30px;
  
  h1 {
    margin-bottom: 20px;
    color: #333;
  }
`;

export const WelcomeCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  h2 {
    color: #2196f3;
    margin-top: 0;
  }
  
  p {
    color: #666;
    margin-bottom: 0;
  }
`;

export const ConfirmationMessagesContainer = styled.div`
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ConfirmationMessage = styled.div`
  padding: 10px 15px;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => props.type === 'accepted' ? '#d4edda' : '#f8d7da'};
  color: ${props => props.type === 'accepted' ? '#155724' : '#721c24'};
  border: 1px solid ${props => props.type === 'accepted' ? '#c3e6cb' : '#f5c6cb'};
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 0 5px;
  line-height: 1;
`;

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

export const GridColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const DashboardCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  h3 {
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
  }
  
  p {
    color: #666;
    margin-bottom: 20px;
  }
`;

// Workshop Components
export const WorkshopsList = styled.div`
  margin-bottom: 20px;
`;

export const WorkshopItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  position: relative;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f9f9f9;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

export const WorkshopDate = styled.div`
  font-size: 14px;
  color: #2196f3;
  font-weight: bold;
`;

export const WorkshopTitle = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin: 5px 0;
`;

export const WorkshopLocation = styled.div`
  font-size: 14px;
  color: #666;
`;

export const RegisteredBadge = styled.span`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #4caf50;
  color: white;
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 12px;
`;

export const ViewAllButton = styled.button`
  background-color: transparent;
  color: #2196f3;
  border: none;
  padding: 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
`;

// Counselor Components
export const CounselorsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const CounselorItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  background-color: #f5f5f5;
`;

export const CounselorImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
`;

export const CounselorInfo = styled.div`
  flex: 1;
`;

export const CounselorName = styled.div`
  font-weight: bold;
  margin-bottom: 5px;
`;

export const CounselorSpecialty = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 3px;
`;

export const CounselorAvailability = styled.div`
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
`;

export const SuggestedCompaniesCard = styled(DashboardCard)`
  overflow: hidden;
`;

// Button Components
export const Button = styled.button`
  background-color: ${props => props.secondary ? '#f1f1f1' : '#2196f3'};
  color: ${props => props.secondary ? '#333' : 'white'};
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    background-color: ${props => props.secondary ? '#e0e0e0' : '#1976d2'};
  }
  
  &:disabled {
    background-color: #cccccc;
    color: #666666;
    cursor: not-allowed;
  }
`;

export const ScheduleButton = styled(Button)`
  padding: 5px 10px;
`;

// Media Components
export const VideoContainer = styled.div`
  border-radius: 8px;
  overflow: hidden;
  margin-top: 15px;
  
  video {
    display: block;
    border-radius: 8px;
  }
`;

// Company Views Components
export const CompanyViewsList = styled.div`
  margin-top: 15px;
`;

export const CompanyViewItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

export const CompanyViewIcon = styled.div`
  font-size: 24px;
  margin-right: 15px;
`;

export const CompanyViewDetails = styled.div`
  flex: 1;
`;

export const CompanyName = styled.div`
  font-weight: bold;
  margin-bottom: 3px;
`;

export const ViewDate = styled.div`
  font-size: 14px;
  color: #666;
`;

// Appointment Form Components
export const AppointmentRequestForm = styled.div`
  display: ${props => props.isVisible ? 'block' : 'none'};
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  
  h4 {
    margin-top: 0;
    margin-bottom: 15px;
  }
`;

export const FormInputGroup = styled.div`
  margin-bottom: 15px;
  
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 500;
  }
  
  input {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
`;

export const FormButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

export const SectionDivider = styled.hr`
  border: 0;
  height: 1px;
  background-color: #eee;
  margin: 20px 0;
`;

// Appointment List Components
export const AppointmentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const AppointmentItem = styled.div`
  border: 1px solid #ddd;
  border-left: 4px solid ${props => {
    if (props.status === 'accepted') return '#4caf50';
    if (props.status === 'rejected') return '#f44336';
    return '#ff9800';
  }};
  border-radius: 8px;
  padding: 15px;
  background-color: #fafafa;
`;

export const AppointmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-weight: 500;
`;

export const AppointmentStatus = styled.span`
  font-size: 13px;
  font-weight: bold;
  color: ${props => {
    if (props.status === 'accepted') return '#4caf50';
    if (props.status === 'rejected') return '#f44336';
    return '#ff9800';
  }};
`;

export const AppointmentDetails = styled.div`
  margin-bottom: 15px;
  
  p {
    margin: 5px 0;
    font-size: 14px;
  }
`;

export const AppointmentActions = styled.div`
  display: flex;
  gap: 10px;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 20px;
  color: #666;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin: 10px 0;
`;

// Notification Component
export const NotificationBar = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  padding: 12px 20px;
  background-color: ${props => props.type === 'error' ? '#f44336' : '#4caf50'};
  color: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out forwards;
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

// Modal Components
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background-color: white;
  border-radius: 10px;
  width: ${props => props.small ? '400px' : '600px'};
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

export const CallModalContent = styled(ModalContent)`
  width: 800px;
`;

export const ModalHeader = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h3 {
    margin: 0;
  }
`;

export const ModalBody = styled.div`
  padding: 20px;
`;

export const ModalFooter = styled.div`
  padding: 15px 20px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

// Video Call Components
export const CallVideoArea = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background-color: #111;
`;

export const MainVideoFeed = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const VideoPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #333;
  color: white;
  font-size: 18px;
`;

export const SmallVideoFeed = styled.div`
  position: absolute;
  width: 150px;
  height: 100px;
  bottom: 20px;
  right: 20px;
  border: 2px solid white;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const CallControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  padding: 15px;
  background-color: #f5f5f5;
`;

export const CallButton = styled.button`
  background-color: ${props => props.danger ? '#f44336' : '#333'};
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 30px;
  cursor: pointer;
  
  &:hover {
    background-color: ${props => props.danger ? '#d32f2f' : '#555'};
  }
`;

export const CallInfo = styled.div`
  padding: 10px 20px;
  text-align: center;
  font-size: 14px;
  color: #666;
`;

export const CallWarning = styled.div`
  background-color: #fff3cd;
  color: #856404;
  padding: 8px 12px;
  border-radius: 4px;
  margin: 10px 0;
  font-weight: 500;
`;