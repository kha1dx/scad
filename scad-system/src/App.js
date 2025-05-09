import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './assets/styles/global.css';
import Layout from './components/layout/Layout/Layout';
import { NotificationProvider } from './contexts/NotificationContext';
import AuthProvider, { useAuth } from './contexts/AuthContext';
import { appRoutes, getRouteElement } from './routes';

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
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Layout>
            <AppRoutes />
          </Layout>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
  
}

export default App;
