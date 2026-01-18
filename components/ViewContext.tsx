
import React, { createContext, useContext, useState } from 'react';
import { ActivityType } from '../types';

type ViewMode = 'OVERVIEW' | 'EXTENDED';

interface ViewContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  activityType: ActivityType;
  setActivityType: (type: ActivityType) => void;
  intensity: number; 
  setIntensity: (val: number) => void;
}

const ViewContext = createContext<ViewContextType | undefined>(undefined);

export const ViewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ViewMode>('OVERVIEW');
  const [activityType, setActivityType] = useState<ActivityType>('none');
  const [intensity, setIntensity] = useState(0.2);

  return (
    <ViewContext.Provider value={{ mode, setMode, activityType, setActivityType, intensity, setIntensity }}>
      {children}
    </ViewContext.Provider>
  );
};

export const useViewMode = () => {
  const context = useContext(ViewContext);
  if (!context) throw new Error('useViewMode must be used within ViewProvider');
  return context;
};
