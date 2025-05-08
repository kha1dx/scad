import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoginAnimation from '../../components/three/LoginAnimation';
import styled from 'styled-components';

// Styled components for the login page
const LoginContainer = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
  position: relative;
  font-family: 'Inter', 'Roboto', sans-serif;
`;

const ContentWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  z-index: 1;
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
`;

const LoginPanel = styled.div`
  width: 500px;
  background-color: rgba(30, 30, 30, 0.8);
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(66, 133, 244, 0.2);
  max-width: 90%;
  position: relative;
  z-index: 5;
`;

const LoginHeading = styled.h2`
  font-size: 1.8rem;
  color: #ffffff;
  margin-bottom: 1.5rem;
  font-weight: 600;
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #e0e0e0;
  font-weight: 500;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 0.9rem;
  background-color: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(66, 133, 244, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  color: #ffffff;
  transition: all 0.3s;
  
  &:focus {
    outline: none;
    border-color: #4285F4;
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.3);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.9rem;
  background-color: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(66, 133, 244, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  color: #ffffff;
  transition: all 0.3s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%234285F4' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1em;
  
  &:focus {
    outline: none;
    border-color: #4285F4;
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.3);
  }
  
  option {
    background-color: #1E1E1E;
    color: #ffffff;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 1rem;
  background-color: #4285F4;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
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
    background-color: #3367D6;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    
    &:before {
      transform: translateX(100%);
    }
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Footer = styled.p`
  margin-top: 1.8rem;
  font-size: 0.9rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  
  a {
    color: #4285F4;
    text-decoration: none;
    font-weight: 500;
    position: relative;
    
    &:after {
      content: '';
      position: absolute;
      width: 0;
      height: 1px;
      bottom: -2px;
      left: 0;
      background-color: #4285F4;
      transition: width 0.3s;
    }
    
    &:hover:after {
      width: 100%;
    }
  }
`;

const PageTitle = styled.h1`
  color: #ffffff;
  position: absolute;
  top: 2rem;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 2;
`;

const TechBadge = styled.div`
  position: absolute;
  top: -12px;
  right: -12px;
  background-color: #F4B400;
  color: #1E1E1E;
  font-weight: bold;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('student');

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, userType);
  };

  return (
    <LoginContainer>
      <LoginAnimation />
      <ContentWrapper>
        <PageTitle>InterConnect</PageTitle>
        <MainContent>
          <LoginPanel>
            <TechBadge>Internship</TechBadge>
            <LoginHeading>Access Your Portal</LoginHeading>
            
            <form onSubmit={handleLogin}>
              <FormGroup>
                <Label htmlFor="email">Email Address</Label>
                <StyledInput 
                  type="email" 
                  id="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  placeholder="your.email@domain.com"
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="password">Password</Label>
                <StyledInput 
                  type="password" 
                  id="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  placeholder="Enter your secure password"
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="userType">Account Type</Label>
                <Select 
                  id="userType" 
                  value={userType} 
                  onChange={(e) => setUserType(e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="proStudent">PRO Student</option>
                  <option value="company">Company</option>
                  <option value="scadOffice">SCAD Office</option>
                  <option value="faculty">Faculty Member</option>
                </Select>
              </FormGroup>
              
              <Button type="submit">Connect Now</Button>
            </form>
            
            <Footer>
              Company looking to hire interns? <Link to="/company-register">Register your company</Link>
            </Footer>
          </LoginPanel>
        </MainContent>
      </ContentWrapper>
    </LoginContainer>
  );
};

export default Login;