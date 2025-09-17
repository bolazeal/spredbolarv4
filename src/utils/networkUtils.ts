import NetInfo from '@react-native-community/netinfo';

export interface NetworkState {
  isConnected: boolean;
  type: string | null;
  isInternetReachable: boolean | null;
}

export class NetworkUtils {
  private static listeners: Array<(state: NetworkState) => void> = [];
  private static currentState: NetworkState = {
    isConnected: false,
    type: null,
    isInternetReachable: null,
  };
  private static isInitialized = false;

  /**
   * Initialize network monitoring
   */
  static initialize() {
    if (this.isInitialized) {
      return;
    }
    
    try {
      // Set up network listener
      NetInfo.addEventListener((state) => {
        const networkState: NetworkState = {
          isConnected: state.isConnected ?? false,
          type: state.type || null,
          isInternetReachable: state.isInternetReachable,
        };
        
        this.currentState = networkState;
        this.notifyListeners(networkState);
      });
      this.isInitialized = true;
    } catch (error) {
      console.warn('Failed to initialize NetworkUtils:', error);
    }
  }

  /**
   * Get current network state
   */
  static async getCurrentNetworkState(): Promise<NetworkState> {
    // Ensure initialization
    this.initialize();
    
    try {
      const state = await NetInfo.fetch();
      const networkState: NetworkState = {
        isConnected: state.isConnected ?? false,
        type: state.type || null,
        isInternetReachable: state.isInternetReachable,
      };
      
      this.currentState = networkState;
      return networkState;
    } catch (error) {
      console.warn('Failed to fetch network state:', error);
      // Return current state or default state
      return this.currentState.isConnected ? this.currentState : {
        isConnected: true, // Default to connected to prevent blocking
        type: 'unknown',
        isInternetReachable: true,
      };
    }
  }

  /**
   * Check if device is connected to internet
   */
  static async isConnected(): Promise<boolean> {
    const state = await this.getCurrentNetworkState();
    return state.isConnected && (state.isInternetReachable !== false);
  }

  /**
   * Add network state listener
   */
  static addNetworkListener(callback: (state: NetworkState) => void) {
    // Ensure initialization
    this.initialize();
    
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  /**
   * Remove all listeners
   */
  static removeAllListeners() {
    this.listeners = [];
  }

  /**
   * Get network type description
   */
  static getNetworkTypeDescription(type: string | null): string {
    switch (type) {
      case 'wifi':
        return 'Wi-Fi';
      case 'cellular':
        return 'Mobile Data';
      case 'ethernet':
        return 'Ethernet';
      case 'bluetooth':
        return 'Bluetooth';
      default:
        return 'Unknown';
    }
  }

  /**
   * Check if connection is metered (cellular)
   */
  static isMeteredConnection(type: string | null): boolean {
    return type === 'cellular';
  }

  private static notifyListeners(state: NetworkState) {
    this.listeners.forEach(listener => {
      try {
        listener(state);
      } catch (error) {
        console.warn('Error in network listener:', error);
      }
    });
  }

  /**
   * Test internet connectivity by making a simple request to multiple endpoints
   * If one fails, try the next one
   */
  static async testInternetConnectivity(timeout: number = 5000): Promise<boolean> {
    const endpoints = [
      'https://www.google.com/generate_204',
      'https://www.cloudflare.com/cdn-cgi/trace',
      'https://httpbin.org/status/200',
      'https://connectivitycheck.gstatic.com/generate_204',
      'https://clients3.google.com/generate_204'
    ];

    console.log('Testing internet connectivity with', endpoints.length, 'endpoints');
    
    for (const endpoint of endpoints) {
      try {
        console.log(`Testing connectivity with: ${endpoint}`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);
        
        const response = await fetch(endpoint, {
          method: 'HEAD',
          signal: controller.signal,
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        
        clearTimeout(timeoutId);
        console.log(`Connectivity test result for ${endpoint}:`, response.status, response.ok);
        
        if (response.ok) {
          console.log(`Connectivity test successful with endpoint: ${endpoint}`);
          return true;
        }
      } catch (error) {
        console.log(`Internet connectivity test failed for ${endpoint}:`, error);
        // Continue to next endpoint
      }
    }
    
    // All endpoints failed
    console.log('All connectivity tests failed');
    return false;
  }

  /**
   * Enhanced error handling for API requests
   */
  static async handleApiError(error: any): Promise<{
    isNetworkError: boolean;
    message: string;
    shouldRetry: boolean;
  }> {
    const isConnected = await this.isConnected();
    
    if (!isConnected) {
      return {
        isNetworkError: true,
        message: 'No internet connection. Please check your network settings and try again.',
        shouldRetry: true,
      };
    }

    // Check if it's a network-related error
    if (error.code === 'NETWORK_ERROR' || 
        error.message?.includes('Network Error') ||
        error.message?.includes('timeout') ||
        !error.response) {
      
      const hasInternet = await this.testInternetConnectivity();
      
      if (!hasInternet) {
        return {
          isNetworkError: true,
          message: 'Internet connection is unstable. Please check your connection and try again.',
          shouldRetry: true,
        };
      }
      
      return {
        isNetworkError: true,
        message: 'Unable to connect to server. Please try again later.',
        shouldRetry: true,
      };
    }

    // Handle specific HTTP error codes
    if (error.response) {
      const status = error.response.status;
      
      switch (status) {
        case 408: // Request Timeout
        case 502: // Bad Gateway
        case 503: // Service Unavailable
        case 504: // Gateway Timeout
          return {
            isNetworkError: true,
            message: 'Server is temporarily unavailable. Please try again later.',
            shouldRetry: true,
          };
        
        case 500: // Internal Server Error
          return {
            isNetworkError: false,
            message: 'Server error occurred. Please try again later.',
            shouldRetry: true,
          };
        
        case 401: // Unauthorized
          return {
            isNetworkError: false,
            message: 'Authentication failed. Please sign in again.',
            shouldRetry: false, // Don't automatically retry, let the app handle re-authentication
          };
        
        case 403: // Forbidden
          return {
            isNetworkError: false,
            message: 'Access denied. You don\'t have permission to access this content.',
            shouldRetry: false,
          };
        
        case 404: // Not Found
          return {
            isNetworkError: false,
            message: 'Content not found.',
            shouldRetry: false,
          };
        
        case 400: // Bad Request
          // Handle specific bad request errors
          const errorMessage = error.response.data?.message || 'Invalid request. Please try again.';
          return {
            isNetworkError: false,
            message: errorMessage,
            shouldRetry: false,
          };
        
        default:
          return {
            isNetworkError: false,
            message: error.response.data?.message || 'An error occurred. Please try again.',
            shouldRetry: status >= 500,
          };
      }
    }

    return {
      isNetworkError: false,
      message: 'An unexpected error occurred. Please try again.',
      shouldRetry: false,
    };
  }
}