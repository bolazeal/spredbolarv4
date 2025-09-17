import React, { createContext, useContext, ReactNode } from 'react';
import { useFigma } from '../hooks/useFigma';
import { FigmaFile, FigmaComponent, FigmaComment } from '../services/figma/figmaApi';

interface FigmaContextType {
  file: FigmaFile | null;
  components: FigmaComponent[];
  comments: FigmaComment[];
  loading: boolean;
  error: string | null;
  refreshFile: () => Promise<void>;
  refreshComponents: () => Promise<void>;
  refreshComments: () => Promise<void>;
  postComment: (message: string, nodeId?: string) => Promise<void>;
  resolveComment: (commentId: string) => Promise<void>;
  isConfigured: boolean;
}

const FigmaContext = createContext<FigmaContextType | undefined>(undefined);

interface FigmaProviderProps {
  children: ReactNode;
}

export const FigmaProvider: React.FC<FigmaProviderProps> = ({ children }) => {
  const figmaHook = useFigma();
  
  return (
    <FigmaContext.Provider value={figmaHook}>
      {children}
    </FigmaContext.Provider>
  );
};

export const useFigmaContext = (): FigmaContextType => {
  const context = useContext(FigmaContext);
  if (context === undefined) {
    throw new Error('useFigmaContext must be used within a FigmaProvider');
  }
  return context;
};