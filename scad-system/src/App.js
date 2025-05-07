import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import './assets/styles/global.css';
import Layout from './components/layout/Layout/Layout';
import Internships from './pages/Internships/Internships';
import Companies from './pages/Companies/Companies';
import JobPosts from './pages/JobPosts/JobPosts';
import MyApplications from './pages/MyApplications/MyApplications';
import Applications from './pages/Applications/Applications';
import SuggestedCompanies from './pages/SuggestedCompanies/SuggestedCompanies';
import Profile from './pages/Profile/Profile';
import Majors from './pages/Majors/Majors';
import MajorSelection from './pages/MajorSelection/MajorSelection';
import { NotificationProvider } from './contexts/NotificationContext';

// Auth Context (will be moved to contexts folder later)
export const AuthContext = React.createContext();

// Placeholder components for different user types
const Login = () => {
  const { login } = React.useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('student');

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
          Are you a company looking to register? <a href="/company-register">Register here</a>
        </p>
      </div>
    </div>
  );
};

// Placeholder for company registration
const CompanyRegister = () => {
  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '700px', margin: '50px auto' }}>
        <h2 className="text-center">Register as a Company</h2>
        <form>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="companyName">Company Name</label>
            <input type="text" id="companyName" required />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="industry">Industry</label>
            <select id="industry" required>
              <option value="">Select an industry</option>
              <option value="technology">Technology</option>
              <option value="finance">Finance</option>
              <option value="healthcare">Healthcare</option>
              <option value="education">Education</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="retail">Retail</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="companySize">Company Size</label>
            <select id="companySize" required>
              <option value="">Select company size</option>
              <option value="small">Small (50 employees or less)</option>
              <option value="medium">Medium (more than 50, less than or equal to 100 employees)</option>
              <option value="large">Large (more than 100, less than or equal to 500 employees)</option>
              <option value="corporate">Corporate (more than 500 employees)</option>
            </select>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email">Official Company Email</label>
            <input type="email" id="email" required />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" required />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="logo">Company Logo</label>
            <input type="file" id="logo" accept="image/*" />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="documents">Tax Documents</label>
            <input type="file" id="documents" multiple accept=".pdf,.doc,.docx" />
            <small style={{ display: 'block', marginTop: '0.25rem' }}>
              Please upload documents proving your company is legitimate (such as tax documents)
            </small>
          </div>
          <button type="submit" style={{ width: '100%' }}>Register</button>
        </form>
        <p className="text-center" style={{ marginTop: '1rem' }}>
          Already registered? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
};

// Dashboard placeholders for different user types
const StudentDashboard = () => (
  <div className="container">
    <h1>Student Dashboard</h1>
    <div className="card">
      <h2>Welcome to SCAD System</h2>
      <p>Find internships that match your interests and skills.</p>
    </div>
    <div className="card">
      <h3>Suggested Internships</h3>
      <p>Based on your interests and major.</p>
      {/* Placeholder for internship list */}
    </div>
  </div>
);

const ProStudentDashboard = () => (
  <div className="container">
    <h1>PRO Student Dashboard</h1>
    <div className="card">
      <h2>Welcome to SCAD System</h2>
      <p>Enhance your career with additional resources as a PRO Student.</p>
    </div>
    <div className="card">
      <h3>Upcoming Workshops</h3>
      <p>Build skills for your career journey.</p>
      {/* Placeholder for workshops list */}
    </div>
    <div className="card">
      <h3>Career Guidance</h3>
      <p>Schedule appointments with career counselors.</p>
      {/* Placeholder for appointment scheduling */}
    </div>
  </div>
);

const CompanyDashboard = () => {
  // Mock data for recent applications
  const recentApplications = [
    {
      id: 1,
      studentName: "John Smith",
      jobTitle: "Frontend Developer Intern",
      university: "Stanford University",
      appliedDate: "2025-05-06",
      status: "pending"
    },
    {
      id: 2,
      studentName: "Emily Johnson",
      jobTitle: "UI/UX Design Intern",
      university: "MIT",
      appliedDate: "2025-05-05",
      status: "reviewing"
    },
    {
      id: 3,
      studentName: "Michael Brown",
      jobTitle: "Backend Developer Intern",
      university: "Harvard University",
      appliedDate: "2025-05-04",
      status: "interview"
    }
  ];

  // Mock data for current interns
  const currentInterns = [
    {
      id: 101,
      studentName: "Sarah Wilson",
      jobTitle: "Frontend Developer Intern",
      university: "UC Berkeley",
      startDate: "2025-03-15",
      endDate: "2025-06-15",
      supervisor: "Alex Thompson",
      status: "current intern"
    },
    {
      id: 102,
      studentName: "David Lee",
      jobTitle: "Data Science Intern",
      university: "Columbia University",
      startDate: "2025-02-01",
      endDate: "2025-07-31",
      supervisor: "Jennifer Garcia",
      status: "current intern"
    },
    {
      id: 103,
      studentName: "Jessica Martinez",
      jobTitle: "Marketing Intern",
      university: "UCLA",
      startDate: "2025-01-10",
      endDate: "2025-05-10",
      supervisor: "Robert Chen",
      status: "internship complete"
    }
  ];

  return (
    <div className="container">
      <h1>Company Dashboard</h1>
      <div className="card">
        <h2>Welcome to SCAD System</h2>
        <p>Manage your internship postings and applications.</p>
      </div>
      
      {/* Recent Applications */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Recent Applications</h3>
          <a href="/applications" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            View All Applications →
          </a>
        </div>
        
        {recentApplications.length === 0 ? (
          <p>No recent applications.</p>
        ) : (
          <div>
            {recentApplications.map(application => (
              <div key={application.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{application.studentName}</h4>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>Position:</strong> {application.jobTitle}
                  </p>
                  <p style={{ margin: '0', fontSize: '0.9rem' }}>
                    <strong>University:</strong> {application.university} | <strong>Applied:</strong> {application.appliedDate}
                  </p>
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    backgroundColor: 
                      application.status === 'pending' ? 'var(--warning-color)' :
                      application.status === 'reviewing' ? 'var(--info-color)' :
                      application.status === 'interview' ? 'var(--success-light-color)' :
                      application.status === 'accepted' ? 'var(--success-color)' :
                      'var(--danger-color)',
                    color: 'white'
                  }}>
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Current Interns */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Current Interns</h3>
          <a href="/applications?status=current_intern" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            View All Interns →
          </a>
        </div>
        
        {currentInterns.length === 0 ? (
          <p>No current interns.</p>
        ) : (
          <div>
            {currentInterns.map(intern => (
              <div key={intern.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{intern.studentName}</h4>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>Position:</strong> {intern.jobTitle}
                  </p>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                    <strong>University:</strong> {intern.university}
                  </p>
                  <p style={{ margin: '0', fontSize: '0.9rem' }}>
                    <strong>Period:</strong> {intern.startDate} to {intern.endDate}
                  </p>
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    backgroundColor: intern.status === 'current intern' ? '#2e7d32' : '#9e9e9e',
                    color: 'white'
                  }}>
                    {intern.status === 'current intern' ? 'Active' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ScadOfficeDashboard = () => (
  <div className="container">
    <h1>SCAD Office Dashboard</h1>
    <div className="card">
      <h2>Welcome to SCAD System</h2>
      <p>Manage the SCAD system and monitor activities.</p>
    </div>
    <div className="card">
      <h3>Pending Company Applications</h3>
      <p>Review and approve company registrations.</p>
      {/* Placeholder for company applications list */}
    </div>
    <div className="card">
      <h3>Internship Reports</h3>
      <p>Review student internship reports.</p>
      {/* Placeholder for reports list */}
    </div>
    <div className="card">
      <h3>System Statistics</h3>
      <p>View system statistics and analytics.</p>
      {/* Placeholder for statistics */}
    </div>
  </div>
);

const FacultyDashboard = () => (
  <div className="container">
    <h1>Faculty Dashboard</h1>
    <div className="card">
      <h2>Welcome to SCAD System</h2>
      <p>Review student reports and monitor internship activities.</p>
    </div>
    <div className="card">
      <h3>Student Reports</h3>
      <p>Review and evaluate student internship reports.</p>
      {/* Placeholder for reports list */}
    </div>
    <div className="card">
      <h3>Department Statistics</h3>
      <p>View statistics related to your department.</p>
      {/* Placeholder for statistics */}
    </div>
  </div>
);

// Unauthorized access page
const Unauthorized = () => (
  <div className="container text-center" style={{ marginTop: '100px' }}>
    <h2>Unauthorized Access</h2>
    <p>You don't have permission to access this page.</p>
    <a href="/dashboard">Return to Dashboard</a>
  </div>
);

function App() {
  const [user, setUser] = useState(null);

  const login = (email, role) => {
    // Simulating login without actual backend authentication
    setUser({ email, role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <NotificationProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
              <Route path="/company-register" element={<CompanyRegister />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
              
              <Route 
                path="/dashboard" 
                element={
                  user ? (
                    user.role === 'student' ? <StudentDashboard /> :
                    user.role === 'proStudent' ? <ProStudentDashboard /> :
                    user.role === 'company' ? <CompanyDashboard /> :
                    user.role === 'scadOffice' ? <ScadOfficeDashboard /> :
                    user.role === 'faculty' ? <FacultyDashboard /> :
                    <Navigate to="/login" />
                  ) : <Navigate to="/login" />
                } 
              />
              
              {/* Internships Route */}
              <Route 
                path="/internships" 
                element={user ? <Internships /> : <Navigate to="/login" />} 
              />
              
              {/* Companies Route - Only accessible by SCAD Office */}
              <Route 
                path="/companies" 
                element={
                  user && user.role === 'scadOffice' 
                    ? <Companies /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Job Posts Route - Only accessible by companies */}
              <Route 
                path="/job-posts" 
                element={
                  user && user.role === 'company' 
                    ? <JobPosts /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* My Applications Route - Only accessible by students and pro students */}
              <Route 
                path="/my-applications" 
                element={
                  user && (user.role === 'student' || user.role === 'proStudent')
                    ? <MyApplications /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Applications Management Route - Only accessible by companies */}
              <Route 
                path="/applications" 
                element={
                  user && user.role === 'company'
                    ? <Applications /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Profile Route - Accessible by students and pro students */}
              <Route 
                path="/profile" 
                element={
                  user && (user.role === 'student' || user.role === 'proStudent')
                    ? <Profile /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Suggested Companies Route - Accessible by both students and pro students */}
              <Route 
                path="/suggested-companies" 
                element={
                  user && (user.role === 'student' || user.role === 'proStudent')
                    ? <SuggestedCompanies /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Majors List Route - Accessible by students and pro students */}
              <Route 
                path="/majors" 
                element={
                  user && (user.role === 'student' || user.role === 'proStudent')
                    ? <Majors /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              {/* Major Selection Route - Accessible by students and pro students */}
              <Route 
                path="/major-selection" 
                element={
                  user && (user.role === 'student' || user.role === 'proStudent')
                    ? <MajorSelection /> 
                    : <Navigate to="/unauthorized" />
                } 
              />
              
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </Layout>
        </Router>
      </NotificationProvider>
    </AuthContext.Provider>
  );
}

export default App;
