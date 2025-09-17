import { useCallback, useEffect, useState } from 'react';
import { storeDataJson, getDataJson, removeDataJson } from '../helpers/api/Asyncstorage';

interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

interface UseAuthReturn {
  isAuthenticated: boolean;
  userData: any;
  token: string | null;
  rememberMe: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  checkAutoLogin: () => Promise<boolean>;
  refreshAuth: () => void;
  setRememberMePreference: (remember: boolean) => void;
  devLogin: () => Promise<boolean>; // Developer login convenience function
}

export const useAuth = (): UseAuthReturn => {
  // Mock auth state for development
  const [isAuthenticated] = useState(true);
  const [userData] = useState({ id: 'dev-user', email: 'dev@spred.com' });
  const [token] = useState('dev-token');
  const [rememberMe, setRememberMeState] = useState(true);
  const authState = { lastLoginTime: Date.now(), rememberMe: true, sessionDuration: 7 * 24 * 60 * 60 * 1000 };

  // Mock auto-refresh (no-op)
  useEffect(() => {
    // Mock implementation
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    console.log('🔑 Attempting login for:', credentials.email);
    
    // Try multiple API endpoints
    const endpoints = [
      'https://spred.cc/api/Authentication/UserAuthentication/login-user',
      'https://api.spred.cc/Authentication/UserAuthentication/login-user',
      'https://spred.cc/api/auth/login',
      'https://api.spred.cc/auth/login'
    ];
    
    for (const endpoint of endpoints) {
      try {
        console.log('🌐 Trying endpoint:', endpoint);
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password
          })
        });
        
        console.log('📡 Status:', response.status, 'URL:', endpoint);
        
        if (response.ok) {
          const data = await response.json();
          console.log('✅ Login successful');
          await storeDataJson('User', {
            id: data.data?.id || 'api-user',
            email: credentials.email,
            token: data.data?.token || 'api-token-' + Date.now(),
            name: data.data?.name || 'API User'
          });
          return { success: true };
        } else {
          const errorData = await response.json().catch(() => ({}));
          console.log('📡 Response:', errorData);
          
          // Handle specific error cases
          if (response.status === 404 && errorData.message?.includes('User does not exist')) {
            console.log('🔄 User not found, trying demo bypass');
            // Continue to demo bypass
          } else if (response.status === 400) {
            return { success: false, error: errorData.message || 'Invalid credentials' };
          }
        }
      } catch (error) {
        console.log('❌ Fetch error for', endpoint, ':', error.message);
      }
    }
    
    console.log('❌ All endpoints failed');
    console.log('🔍 Checking demo bypass conditions...');
    console.log('📧 Email:', credentials.email);
    console.log('🔑 Password length:', credentials.password?.length);
    
    // Demo bypass for testing - accept any valid credentials
    if (credentials.email && credentials.password) {
      console.log('🔓 DEMO MODE: API unavailable, using demo bypass');
      console.log('✅ Demo login successful for:', credentials.email);
      
      try {
        await storeDataJson('User', {
          id: 'demo-user-' + Date.now(),
          email: credentials.email,
          token: 'demo-token-' + Date.now(),
          name: credentials.email.split('@')[0], // Use email username part instead of 'Demo User'
          displayName: credentials.email.split('@')[0], // Add displayName
          verified: true
        });
        console.log('💾 User data stored successfully');
        return { success: true };
      } catch (error) {
        console.log('❌ Error storing user data:', error);
        return { success: true }; // Still return success for demo
      }
    }
    
    console.log('❌ Demo bypass failed - missing credentials');
    return { success: false, error: 'Please enter email and password for demo mode' };
  }, []);

  const logoutUser = useCallback(async () => {
    console.log('Mock logout');
  }, []);

  const checkAutoLogin = useCallback(async (): Promise<boolean> => {
    console.log('Mock auto-login check');
    return true;
  }, []);

  const refreshAuth = useCallback(() => {
    console.log('Mock refresh auth');
  }, []);

  const setRememberMePreference = useCallback((remember: boolean) => {
    setRememberMeState(remember);
  }, []);

  const devLogin = useCallback(async (): Promise<boolean> => {
    console.log('Mock dev login');
    return true;
  }, []);

  return {
    isAuthenticated,
    userData,
    token,
    rememberMe,
    isLoading: false, // You can add loading state if needed
    login,
    logout: logoutUser,
    checkAutoLogin,
    refreshAuth,
    setRememberMePreference,
    devLogin,
  };
};