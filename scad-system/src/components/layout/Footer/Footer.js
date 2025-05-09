import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, ${props => props.theme.colors.secondaryDark} 0%, #2C3E50 100%);
  color: white;
  padding: 3rem 0 1.5rem;
  margin-top: auto;
  position: relative;
  overflow: hidden;
  z-index: -1; /* Lower z-index to ensure it stays behind modals and forms */
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3), transparent);
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  position: relative;
  z-index: 1;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterColumn = styled.div`
  h3 {
    color: white;
    font-size: 1.2rem;
    margin-bottom: 1.2rem;
    font-weight: 600;
    position: relative;
    
    &:after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 0;
      width: 40px;
      height: 2px;
      background: linear-gradient(to right, ${props => props.theme.colors.primary}, transparent);
    }
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const LogoImage = styled.div`
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  border-radius: 8px;
  margin-right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`;

const LogoText = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  
  span {
    color: ${props => props.theme.colors.primary};
  }
`;

const FooterLink = styled(Link)`
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  display: block;
  margin-bottom: 0.75rem;
  transition: all 0.3s ease;
  position: relative;
  padding-left: 0;
  
  &:before {
    content: '›';
    position: absolute;
    left: -10px;
    opacity: 0;
    transition: all 0.3s ease;
  }
  
  &:hover {
    color: white;
    padding-left: 10px;
    
    &:before {
      opacity: 1;
      left: 0;
    }
  }
`;

const FooterLinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLinkItem = styled.li`
  margin-bottom: 0.5rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.theme.colors.primary};
    transform: translateY(-3px);
  }
`;

const Divider = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 2rem;
  padding-top: 1.5rem;
  text-align: center;
  
  p {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterColumn>
            <FooterLogo>
              <LogoImage>IC</LogoImage>
              <LogoText>
                Inter<span>Connect</span>
              </LogoText>
            </FooterLogo>
            <p>Connecting students with valuable internship opportunities to build their careers and gain real-world experience.</p>
            <p>A platform for universities, companies, and students to collaborate effectively.</p>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Quick Links</h3>
            <FooterLinkList>
              <FooterLinkItem>
                <FooterLink to="/">Home</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/internships">Internships</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/company-register">Company Registration</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/dashboard">Dashboard</FooterLink>
              </FooterLinkItem>
            </FooterLinkList>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Resources</h3>
            <FooterLinkList>
              <FooterLinkItem>
                <FooterLink to="/faq">FAQ</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/guidelines">Internship Guidelines</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/terms">Terms of Service</FooterLink>
              </FooterLinkItem>
            </FooterLinkList>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Contact</h3>
            <p>Email: scad@example.edu</p>
            <p>Phone: +20 (2) 2615-2694</p>
            <p>Address: New Cairo, Cairo Governorate 11835</p>
            <SocialLinks>
              <SocialIcon href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </SocialIcon>
              <SocialIcon href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </SocialIcon>
              <SocialIcon href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </SocialIcon>
              <SocialIcon href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </SocialIcon>
            </SocialLinks>
          </FooterColumn>
        </FooterGrid>
        
        <Divider>
          <p>&copy; {new Date().getFullYear()} InterConnect. All rights reserved.</p>
        </Divider>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;