import styled from 'styled-components';
import { glassDeep, glassHover } from '../common/glassmorphism';
import { Card, CardWithHeader } from '../common/cards';
import { Button as BaseButton, IconButton } from '../common/buttons';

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

export const WelcomeCard = styled(Card)`
  ${glassDeep}
  padding: 20px;
  
  h2 {
    color: #2196f3;
    margin-top: 0;
  }
  
  p {
    color: #666;
    margin-bottom: 0;
  }
`;

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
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

export const DashboardCard = styled(CardWithHeader)`
  ${glassDeep}
  ${glassHover}
`;

// Workshop Components
export const WorkshopsList = styled.div`
  margin-bottom: 20px;
`;

export const WorkshopItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  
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

export const ViewAllButton = styled(BaseButton)`
  background-color: rgba(79, 70, 229, 0.1);
  color: rgba(79, 70, 229, 0.9);
  border: 1px solid rgba(79, 70, 229, 0.2);
  padding: 6px 12px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.25s ease;
  backdrop-filter: blur(4px);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(79, 70, 229, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background-color: rgba(99, 102, 241, 0.15);
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
    text-decoration: underline;
    transform: translateY(-1px);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.3);
  }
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
  margin-bottom: 10px;
`;

export const ScheduleButton = styled(BaseButton)`
  padding: 5px 10px;
  font-size: 14px;
  background: rgba(79, 70, 229, 0.85);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(99, 102, 241, 0.5);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: 0.6s;
  }
  
  &:hover {
    background: rgba(79, 70, 229, 0.95);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px -5px rgba(79, 70, 229, 0.5), 0 0 0 2px rgba(129, 140, 248, 0.3);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:focus {
    animation: pulse 1.5s infinite;
  }
  
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.7); }
    70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
    100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
  }
`;

export const SuggestedCompaniesSection = styled.div`
  width: 100%;
  overflow: hidden;
`;

// Notification Components
export const Notification = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #4CAF50;
  color: white;
  padding: 15px 25px;
  border-radius: 5px;
  z-index: 1000;
  animation: fadeIn 0.3s ease-in-out;
`;

// Call Components
export const CallContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const CallVideoArea = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const MainVideoFeed = styled.div`
  width: 80%;
  height: 70%;
  background-color: #1a1a1a;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    background-color: #1a1a1a;
  }
`;

export const VideoOffMessage = styled.div`
  color: white;
  font-size: 1.2rem;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.5);
  padding: 1rem 2rem;
  border-radius: 8px;
  backdrop-filter: blur(4px);
`;

export const CallControls = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 15px;
`;

export const ControlButton = styled(BaseButton)`
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background-color: #333;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #444;
  }
`;

export const EndCallButton = styled(ControlButton)`
  background-color: #dc3545;
  
  &:hover {
    background-color: #c82333;
  }
`;

export const CallButton = styled(BaseButton)`
  padding: 15px 30px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;

export const CallStatus = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 20px 40px;
  border-radius: 10px;
  font-size: 1.2rem;
`;

export const DashboardContent = styled.div`
  margin-top: 20px;
`;