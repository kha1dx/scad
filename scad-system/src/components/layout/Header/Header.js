import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import NotificationSystem from '../../common/NotificationSystem/NotificationSystem';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.75rem 0;
  position: sticky;
  top: 0;
  z-index: 5;
  transition: all 0.3s ease;
  height: 60px;
  display: flex;
  align-items: center;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.95);
  }
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: 1.5rem;
  transition: transform 0.3s ease;
  white-space: nowrap;
  
  &:hover {
    transform: translateY(-2px);
  }
  
  span {
    color: ${props => props.theme.colors.textPrimary};
  }
`;

const LogoImage = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  border-radius: 12px;
  margin-right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  box-shadow: 0 4px 12px rgba(63, 81, 181, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: rotate(5deg);
  }
`;

const Nav = styled.nav`
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background-color: white;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 1rem;
  }
`;

const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 1.2rem;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const NavItem = styled.li`
  position: relative;
  white-space: nowrap;
`;

const NavLink = styled(Link)`
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.textSecondary};
  text-decoration: none;
  font-weight: ${props => props.active ? '600' : '500'};
  padding: 0.5rem 0.75rem;
  transition: all 0.3s ease;
  display: inline-block;
  position: relative;
  border-radius: 6px;
  font-size: 0.95rem;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
    background-color: rgba(63, 81, 181, 0.05);
    transform: translateY(-2px);
  }
  
  &:after {
    content: '';
    position: absolute;
    width: ${props => props.active ? '30%' : '0'};
    height: 3px;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    background-color: ${props => props.theme.colors.primary};
    transition: width 0.3s ease;
    border-radius: 3px;
  }
  
  &:hover:after {
    width: 50%;
  }
`;

const LogoutButton = styled.button`
  background-color: transparent;
  color: ${props => props.theme.colors.textSecondary};
  border: 1px solid ${props => props.theme.colors.divider};
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.theme.colors.primaryLight};
    color: ${props => props.theme.colors.primary};
    border-color: ${props => props.theme.colors.primary};
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${props => props.theme.colors.textPrimary};
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const NotificationWrapper = styled.div`
  position: relative;
`;

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    // First log the user out
    logout();
    // Then navigate to login page with a slight delay to ensure state update completes
    setTimeout(() => {
      navigate('/login');
    }, 10);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          <LogoImage>IC</LogoImage>
          <span>Inter<strong>Connect</strong></span>
        </Logo>

        <MobileMenuButton onClick={toggleMenu}>
          {isMenuOpen ? '✕' : '☰'}
        </MobileMenuButton>

        <Nav isOpen={isMenuOpen}>
          <NavList>
            {user ? (
              <>
                <NavItem>
                  <NavLink to="/dashboard" active={isActive('/dashboard')}>
                    Dashboard
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink to="/internships" active={isActive('/internships')}>
                    Internships
                  </NavLink>
                </NavItem>

                {/* Student & Pro Student specific links */}
                {(user.role === 'student' || user.role === 'proStudent') && (
                  <>
                    <NavItem>
                      <NavLink to="/my-applications" active={isActive('/my-applications')}>
                        My Applications
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink to="/profile" active={isActive('/profile')}>
                        My Profile
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink to="/suggested-companies" active={isActive('/suggested-companies')}>
                        Suggested Companies
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink to="/majors" active={isActive('/majors')}>
                        Majors
                      </NavLink>
                    </NavItem>
                  </>
                )}

                {/* Company specific links */}
                {user.role === 'company' && (
                  <>
                    <NavItem>
                      <NavLink to="/job-posts" active={isActive('/job-posts')}>
                        Job Posts
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink to="/applications" active={isActive('/applications')}>
                        Applications
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NotificationWrapper>
                        <NotificationSystem />
                      </NotificationWrapper>
                    </NavItem>
                  </>
                )}

                {/* SCAD Office specific links */}
                {user.role === 'scadOffice' && (
                  <NavItem>
                    <NotificationWrapper>
                      <NotificationSystem />
                    </NotificationWrapper>
                  </NavItem>
                )}

                {/* Faculty specific links */}
                {user.role === 'faculty' && (
                  <NavItem>
                    <NavLink to="/student-reports" active={isActive('/student-reports')}>
                      Student Reports
                    </NavLink>
                  </NavItem>
                )}

                <NavItem>
                  <LogoutButton onClick={handleLogout}>
                    Logout
                  </LogoutButton>
                </NavItem>
              </>
            ) : (
              <>
                <NavItem>
                  <NavLink to="/login" active={isActive('/login')}>
                    Login
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink to="/company-register" active={isActive('/company-register')}>
                    Company Register
                  </NavLink>
                </NavItem>
              </>
            )}
          </NavList>
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;