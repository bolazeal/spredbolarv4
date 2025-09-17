// Proper network hook using NetInfo and NetworkContext
// Provides real network state monitoring and connectivity testing

export interface UseNetworkReturn {
  isConnected: boolean;
  networkType: string | null;
  isInternetReachable: boolean | null;
  isLoading: boolean;
  error: string | null;
  retry: () => Promise<void>;
  testConnection: () => Promise<boolean>;
}

// Export the context-based implementation for real network functionality
export { useNetworkContext as useNetwork } from '../contexts/NetworkContext';

// Keep the fallback interface type for backward compatibility
export type { UseNetworkReturn };