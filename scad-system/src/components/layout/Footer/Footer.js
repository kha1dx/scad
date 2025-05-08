import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: ${props => props.theme.colors.secondaryDark};
  color: white;
  padding: 3rem 0 1.5rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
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
      background-color: ${props => props.theme.colors.primary};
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
  width: 40px;
  height: 40px;
  background-color: ${props => props.theme.colors.primary};
  border-radius: 8px;
  margin-right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
`;

const LogoText = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  
  span {
    color: ${props => props.theme.colors.primary};
  }
`;

const FooterList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterListItem = styled.li`
  margin-bottom: 0.75rem;
`;

const FooterLink = styled(Link)`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.2s;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
  }
`;

const ExternalLink = styled.a`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.2s;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
  }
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
            <FooterList>
              <FooterListItem>
                <FooterLink to="/">Home</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/internships">Internships</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/company-register">Company Registration</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/dashboard">Dashboard</FooterLink>
              </FooterListItem>
            </FooterList>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Resources</h3>
            <FooterList>
              <FooterListItem>
                <FooterLink to="/faq">FAQ</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/guidelines">Internship Guidelines</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
              </FooterListItem>
              <FooterListItem>
                <FooterLink to="/terms">Terms of Service</FooterLink>
              </FooterListItem>
            </FooterList>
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