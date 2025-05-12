import React, { createContext, useState, useContext } from 'react';

// Create the authentication context
export const AuthContext = createContext();

// Custom hook for easier context usage
export const useAuth = () => useContext(AuthContext);

// Auth Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, role) => {
    // Simulating login without actual backend authentication
    setUser({ email, role });
  };

  const logout = () => {
    setUser(null);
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