import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(null);
  const [fisIds, setFisIds] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    const storedFisIds = localStorage.getItem('fisIds');

    if (storedToken) setToken(storedToken);
    if (storedUsername) setUsername(storedUsername);
    if (storedFisIds) {
      const parsedFisIds = JSON.parse(storedFisIds);
      setFisIds(parsedFisIds);
    }

    setIsLoading(false);
  }, []);

  const login = (username, authToken, fisIds) => {
    setUsername(username);
    setToken(authToken);
    setFisIds(fisIds || [])
    localStorage.setItem('token', authToken);
    localStorage.setItem('username', username);
    localStorage.setItem('fisIds', JSON.stringify(fisIds));
  };

  const update = (fisId) => {
    const storedFisIds = localStorage.getItem('fisIds');
    let updatedFisIds;
    if (storedFisIds) {
      const parsedFisIds = JSON.parse(storedFisIds);
      updatedFisIds = [...parsedFisIds, fisId];
    } else {
      updatedFisIds = [fisId];
    }
    setFisIds(updatedFisIds);
    localStorage.setItem('fisIds', JSON.stringify(updatedFisIds));
  }

  const removeFisId = (fisId) => {
    const storedFisIds = localStorage.getItem('fisIds');
    let updatedFisIds;
    if (storedFisIds) {
      const parsedFisIds = JSON.parse(storedFisIds);
      updatedFisIds = parsedFisIds.filter(id => id !== fisId);
    }
    setFisIds(updatedFisIds);
    localStorage.setItem('fisIds', JSON.stringify(updatedFisIds));
  }

  const logout = () => {
    setUsername(null);
    setToken(null);
    setFisIds(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('fisIds');
  };

  return (
    <AuthContext.Provider
      value={{
        username,
        token,
        fisIds,
        isLoading,
        login,
        update,
        removeFisId,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};