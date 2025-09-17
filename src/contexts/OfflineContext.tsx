import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import OfflineService, { OfflineState } from '../services/OfflineService';

interface OfflineContextType {
  offlineState: OfflineState;
  isOnline: boolean;
  isOffline: boolean;
  pendingMutations: number;
  syncInProgress: boolean;
  forceSync: () => Promise<void>;
  clearQueue: () => Promise<void>;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

interface OfflineProviderProps {
  children: ReactNode;
}

export const OfflineProvider: React.FC<OfflineProviderProps> = ({ children }) => {
  const [offlineState, setOfflineState] = useState<OfflineState>({
    isOnline: true,
    lastOnlineTime: null,
    pendingMutations: 0,
    syncInProgress: false,
  });

  const offlineService = OfflineService.getInstance();

  useEffect(() => {
    // Subscribe to offline state changes
    const unsubscribe = offlineService.addListener(setOfflineState);

    // Initialize state
    setOfflineState(offlineService.getOfflineState());

    return unsubscribe;
  }, []);

  const forceSync = async () => {
    await offlineService.syncOfflineQueue();
  };

  const clearQueue = async () => {
    await offlineService.clearQueue();
  };

  const value: OfflineContextType = {
    offlineState,
    isOnline: offlineState.isOnline,
    isOffline: !offlineState.isOnline,
    pendingMutations: offlineState.pendingMutations,
    syncInProgress: offlineState.syncInProgress,
    forceSync,
    clearQueue,
  };

  return (
    <OfflineContext.Provider value={value}>
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = (): OfflineContextType => {
  const context = useContext(OfflineContext);
  if (context === undefined) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};

export default OfflineContext;