import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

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
    <div className="container">
      <div className="card" style={{ maxWidth: '500px', margin: '100px auto' }}>
        <h2 className="text-center">Login to SCAD System</h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="userType">Login As</label>
            <select 
              id="userType" 
              value={userType} 
              onChange={(e) => setUserType(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="proStudent">PRO Student</option>
              <option value="company">Company</option>
              <option value="scadOffice">SCAD Office</option>
              <option value="faculty">Faculty Member</option>
            </select>
          </div>
          <button type="submit" style={{ width: '100%' }}>Login</button>
        </form>
        <p className="text-center" style={{ marginTop: '1rem' }}>
          Are you a company looking to register? <Link to="/company-register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;