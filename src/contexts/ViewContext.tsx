import React, { createContext, useContext, useState, ReactNode } from 'react';

type ViewMode = 'admin' | 'tenant';

interface ViewContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const ViewContext = createContext<ViewContextType | undefined>(undefined);

export const ViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ViewMode>('admin');

  return (
    <ViewContext.Provider value={{ mode, setMode }}>
      {children}
    </ViewContext.Provider>
  );
};

export const useViewMode = () => {
  const context = useContext(ViewContext);
  if (context === undefined) {
    throw new Error('useViewMode must be used within a ViewProvider');
  }
  return context;
};
