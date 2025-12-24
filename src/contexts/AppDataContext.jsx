import React, { createContext, useContext, useState } from 'react';

// Create context for app-wide data
const AppDataContext = createContext(undefined);

// Custom hook to use the app data context
export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return context;
};

// Provider component
export const AppDataProvider = ({ children }) => {
  // Add any app-wide state here
  const [appData, setAppData] = useState({});

  const value = {
    appData,
    setAppData,
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
};

export default AppDataContext;

