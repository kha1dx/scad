import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the authentication context
export const AuthContext = createContext();

// Custom hook for easier context usage
export const useAuth = () => useContext(AuthContext);

// Auth Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Check if user data exists in localStorage
    const savedUser = localStorage.getItem('scadUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Update localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('scadUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('scadUser');
    }
  }, [user]);

  const login = (email, role) => {
    // Simulating login without actual backend authentication
    const userData = { email, role };
    setUser(userData);
    localStorage.setItem('scadUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('scadUser');
  };

  // Value to be provided to consumers
  const authValue = {
    user,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;