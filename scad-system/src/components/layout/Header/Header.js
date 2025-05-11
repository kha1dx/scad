import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import NotificationSystem from '../../common/NotificationSystem/NotificationSystem';
import styled from 'styled-components';
import { FaBell } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background-color: rgba(13, 18, 30, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15), 
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 0.75rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  height: 64px;
  display: flex;
  align-items: center;
  
  &:hover {
    background-color: rgba(15, 23, 42, 0.85);
    box-shadow: 0 6px 30px rgba(0, 0, 0, 0.25), 
                inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #7EB6FF;
  font-weight: 700;
  font-size: 1.5rem;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
  letter-spacing: 0.5px;
  
  &:hover {
    transform: translateY(-2px);
    text-shadow: 0 0 15px rgba(126, 182, 255, 0.5);
  }
  
  span {
    color: rgba(255, 255, 255, 0.95);
  }
`;

const LogoImage = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #396AFC 0%, #2948FF 100%);
  border-radius: 12px;
  margin-right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  box-shadow: 0 4px 15px rgba(41, 72, 255, 0.3),
              inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: -10px;
    left: -10px;
    right: -10px;
    bottom: -10px;
    background: linear-gradient(45deg, #396AFC, transparent, #2948FF, transparent);
    background-size: 400% 400%;
    opacity: 0;
    transition: opacity 0.8s ease;
    z-index: -1;
    animation: none;
  }
  
  &:hover {
    transform: rotate(5deg) scale(1.05);
    box-shadow: 0 8px 25px rgba(41, 72, 255, 0.45),
                inset 0 0 0 1px rgba(255, 255, 255, 0.2);
  }
  
  &:hover:before {
    opacity: 1;
    animation: shimmer 3s linear infinite;
  }
  
  @keyframes shimmer {
    0% { background-position: 0% 0%; }
    50% { background-position: 100% 100%; }
    100% { background-position: 0% 0%; }
  }
`;

const Nav = styled.nav`
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background-color: rgba(13, 18, 30, 0.95);
    backdrop-filter: blur(20px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    padding: 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    animation: ${props => props.isOpen ? 'slideDown 0.3s forwards' : 'none'};
  }
  
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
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
    gap: 1.5rem;
  }
`;

const NavItem = styled.li`
  position: relative;
  white-space: nowrap;
`;

const NavLink = styled(Link)`
  color: ${props => props.active ? '#7EB6FF' : 'rgba(255, 255, 255, 0.75)'};
  text-decoration: none;
  font-weight: ${props => props.active ? '600' : '500'};
  padding: 0.5rem 0.75rem;
  transition: all 0.3s ease;
  display: inline-block;
  position: relative;
  border-radius: 8px;
  font-size: 0.95rem;
  letter-spacing: 0.3px;
  
  &:hover {
    color: #7EB6FF;
    background-color: rgba(126, 182, 255, 0.08);
    transform: translateY(-2px);
    text-shadow: 0 0 8px rgba(126, 182, 255, 0.3);
  }
  
  &:after {
    content: '';
    position: absolute;
    width: ${props => props.active ? '30%' : '0'};
    height: 2px;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(90deg, transparent, #7EB6FF, transparent);
    transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    border-radius: 2px;
  }
  
  &:hover:after {
    width: 70%;
  }
`;

const LogoutButton = styled.button`
  background-color: rgba(126, 182, 255, 0.05);
  color: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(126, 182, 255, 0.2);
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  z-index: 1;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.7s ease;
    z-index: -1;
  }
  
  &:hover {
    background-color: rgba(126, 182, 255, 0.15);
    color: #7EB6FF;
    border-color: rgba(126, 182, 255, 0.5);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1), 
                0 0 0 1px rgba(126, 182, 255, 0.2);
    transform: translateY(-2px);
  }
  
  &:hover:before {
    left: 100%;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  
  &:hover {
    background-color: rgba(126, 182, 255, 0.1);
    color: #7EB6FF;
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const NotificationWrapper = styled.div`
  position: relative;
`;

const GlowDot = styled.span`
  display: inline-block;
  width: 6px;
  height: 6px;
  background-color: #7EB6FF;
  border-radius: 50%;
  margin-right: 8px;
  box-shadow: 0 0 8px #7EB6FF;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(126, 182, 255, 0.7); }
    70% { box-shadow: 0 0 0 6px rgba(126, 182, 255, 0); }
    100% { box-shadow: 0 0 0 0 rgba(126, 182, 255, 0); }
  }
`;

const NotificationBell = () => {
  return (
    <div style={{ position: 'relative', cursor: 'pointer' }}>
      <FaBell color="#7EB6FF" size={20} />
      <span style={{
        position: 'absolute',
        top: '-5px',
        right: '-5px',
        background: 'red',
        color: 'white',
        borderRadius: '50%',
        width: '15px',
        height: '15px',
        fontSize: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>3</span>
    </div>
  );
};

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setTimeout(() => {
      navigate('/login');
    }, 10);
  };

  return (
    <HeaderContainer style={scrolled ? { height: '58px', backgroundColor: 'rgba(10, 15, 25, 0.85)' } : {}}>
      <HeaderContent>
        <Logo to="/">
          <LogoImage>IC</LogoImage>
          <span>Inter<strong>Connect</strong></span>
        </Logo>

        <nav>
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            gap: '1.5rem',
            alignItems: 'center'
          }}>
            {user ? (
              <>
                <NavItem>
                  <NavLink to="/dashboard" active={isActive('/dashboard')}>
                    <GlowDot />Dashboard
                  </NavLink>
                </NavItem>

                <li>
                  <Link to="/internships" style={{ color: 'white', textDecoration: 'none' }}>Internships</Link>
                </li>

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
                      <NavLink to="/reports" active={isActive('/reports')}>
                        Reports & Evaluations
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

                {/* Pro Student specific links */}
                {user.role === 'proStudent' && (
                  <>
                    <li>
                      <Link to="/workshops" style={{ color: 'white', textDecoration: 'none' }}>Workshops</Link>
                    </li>
                    <li>
                      <Link to="/assessments" style={{ color: 'white', textDecoration: 'none' }}>Online Assessment</Link>
                    </li>
                  </>
                )}                    {/* Company specific links */}
                {user.role === 'company' && (
                  <>
                    <li>
                      <Link to="/job-posts" style={{ color: 'white', textDecoration: 'none' }}>Job Posts</Link>
                    </li>
                    <li>
                      <Link to="/applications" style={{ color: 'white', textDecoration: 'none' }}>Applications</Link>
                    </li>
                  </>
                )}
                
                {user.role === 'proStudent' && (
                  <li style={{ position: 'relative' }}>
                    <NotificationBell />
                  </li>
                )}

                {/* SCAD Office specific links */}
                {user.role === 'scadOffice' && (
                  <>
                    <li>
                      <Link to="/companies" style={{ color: 'white', textDecoration: 'none' }}>Companies</Link>
                    </li>
                    <li>
                      <Link to="/reports" style={{ color: 'white', textDecoration: 'none' }}>Reports</Link>
                    </li>
                  </>
                )}

                {/* Faculty specific links */}
                {user.role === 'faculty' && (
                  <li>
                    <Link to="/student-reports" style={{ color: 'white', textDecoration: 'none' }}>Student Reports</Link>
                  </li>
                )}

                <li>
                  <button 
                    onClick={handleLogout}
                    style={{
                      backgroundColor: 'transparent',
                      color: 'white',
                      border: '1px solid white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
                </li>
                <li>
                  <Link to="/company-register" style={{ color: 'white', textDecoration: 'none' }}>Company Register</Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;