import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './assets/styles/global.css';
import Layout from './components/layout/Layout/Layout';
import { NotificationProvider } from './contexts/NotificationContext';
import AuthProvider, { useAuth } from './contexts/AuthContext';
import { appRoutes, getRouteElement } from './routes';
import ThemeProvider from './styles/ThemeProvider';

// Create a component that will handle the routes after auth is available
const AppRoutes = () => {
  const { user } = useAuth();
  
  return (
    <Routes>
      {appRoutes.map((route, index) => (
        <Route
          key={index}
          path={route.path}
          element={getRouteElement(route, user)}
        />
      ))}
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <NotificationProvider>
            <Layout>
              <AppRoutes />
            </Layout>
          </NotificationProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
  
}

export default App;
