import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY = 'abtalks-progress';

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export function AppProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const [dashboardState, setDashboardState] = useState('active');

  const getDayProgress = useCallback(
    (day) => progress[day] || { taskComplete: false, proofSubmitted: false, github: '', linkedin: '', requirements: {} },
    [progress]
  );

  const markTaskComplete = useCallback((day) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [day]: { ...prev[day], taskComplete: true },
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const submitProof = useCallback((day, { github, linkedin }) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [day]: {
          ...prev[day],
          taskComplete: true,
          proofSubmitted: true,
          github,
          linkedin,
        },
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleRequirement = useCallback((day, reqId) => {
    setProgress((prev) => {
      const dayData = prev[day] || {};
      const requirements = { ...dayData.requirements, [reqId]: !dayData.requirements?.[reqId] };
      const next = { ...prev, [day]: { ...dayData, requirements } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        progress,
        dashboardState,
        setDashboardState,
        getDayProgress,
        markTaskComplete,
        submitProof,
        toggleRequirement,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
