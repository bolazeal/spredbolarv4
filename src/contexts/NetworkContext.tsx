import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NetworkUtils, NetworkState } from '../utils/networkUtils';
import { ApiTestUtils } from '../utils/apiTestUtils';
import { testAndSelectBestDomain } from '../helpers/api/api';
import NetInfo from '@react-native-community/netinfo';

export interface UseNetworkReturn {
  isConnected: boolean;
  networkType: string | null;
  isInternetReachable: boolean | null;
  isLoading: boolean;
  error: string | null;
  retry: () => Promise<void>;
  testConnection: () => Promise<boolean>;
}

interface NetworkContextType extends UseNetworkReturn {}

const defaultNetworkState: NetworkContextType = {
  isConnected: true, // Default to connected to prevent blocking
  networkType: null,
  isInternetReachable: null,
  isLoading: false,
  error: null,
  retry: async () => {},
  testConnection: async () => true,
};

const NetworkContext = createContext<NetworkContextType>(defaultNetworkState);

interface NetworkProviderProps {
  children: ReactNode;
}

export const NetworkProvider: React.FC<NetworkProviderProps> = ({ children }) => {
  const [networkState, setNetworkState] = useState<NetworkState>({
    isConnected: true,
    type: null,
    isInternetReachable: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const previousConnectionState = React.useRef<boolean>(true);

  const updateNetworkState = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const state = await NetworkUtils.getCurrentNetworkState();
      setNetworkState(state);
    } catch (err) {
      console.warn('Failed to get network state:', err);
      setError('Failed to check network connection');
      // Keep previous state or default state
    } finally {
      setIsLoading(false);
    }
  };

  const retry = async () => {
    await updateNetworkState();
  };

  const testConnection = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Step 1: Test basic internet connectivity
      const isConnected = await NetworkUtils.testInternetConnectivity(8000);
      
      if (!isConnected) {
        setError('Internet connection is not stable');
        setNetworkState(prev => ({
          ...prev,
          isInternetReachable: false
        }));
        setIsLoading(false);
        return false;
      }
      
      // Step 2: Update network state to show we have internet
      setNetworkState(prev => ({
        ...prev,
        isConnected: true,
        isInternetReachable: true
      }));
      
      // Step 3: Try to find the best API domain
      const apiDomainFound = await testAndSelectBestDomain();
      
      if (!apiDomainFound) {
        // Step 4: If automatic domain selection failed, try a more thorough test
        const apiTest = await ApiTestUtils.testApiReachability();
        
        if (!apiTest.success) {
          setError('Connected to internet, but server is unreachable');
          setIsLoading(false);
          return false;
        }
      }
      
      // Clear any errors as we have connectivity
      setError(null);
      setIsLoading(false);
      return true;
    } catch (err) {
      console.warn('Connection test failed:', err);
      setError('Connection test failed');
      setIsLoading(false);
      return false;
    }
  };

  useEffect(() => {
    let mounted = true;
    let unsubscribe: (() => void) | null = null;

    const initializeNetwork = async () => {
      try {
        // Ensure NetworkUtils is initialized
        NetworkUtils.initialize();
        
        // Initial network state check
        await updateNetworkState();

        // Set up network listener with proper error handling
        unsubscribe = NetInfo.addEventListener((state) => {
          if (mounted) {
            const networkState: NetworkState = {
              isConnected: state.isConnected ?? false,
              type: state.type || null,
              isInternetReachable: state.isInternetReachable,
            };
            
            setNetworkState(networkState);
            setIsLoading(false);
            
            // Clear error when connection is restored
            if (state.isConnected && state.isInternetReachable !== false) {
              setError(null);
              
              // Test API connection when network is restored
              if (previousConnectionState.current === false && state.isConnected) {
                testConnection().catch(console.error);
              }
            } else if (!state.isConnected) {
              setError('No internet connection');
            }
            
            // Keep track of previous connection state for reconnection detection
            previousConnectionState.current = state.isConnected ?? false;
          }
        });

        setIsInitialized(true);
      } catch (error) {
        console.warn('Failed to initialize network monitoring:', error);
        // Use fallback state
        setNetworkState({
          isConnected: true,
          type: 'unknown',
          isInternetReachable: true,
        });
        setIsLoading(false);
      }
    };

    initializeNetwork();

    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (error) {
          console.warn('Failed to cleanup network listener:', error);
        }
      }
    };
  }, []);

  const contextValue: NetworkContextType = {
    isConnected: networkState.isConnected && networkState.isInternetReachable !== false,
    networkType: networkState.type,
    isInternetReachable: networkState.isInternetReachable,
    isLoading,
    error,
    retry,
    testConnection,
  };

  return (
    <NetworkContext.Provider value={contextValue}>
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetworkContext = (): NetworkContextType => {
  const context = useContext(NetworkContext);
  if (!context) {
    console.warn('useNetworkContext must be used within NetworkProvider, using default state');
    return defaultNetworkState;
  }
  return context;
};

// Export for backward compatibility
export const useNetwork = useNetworkContext;