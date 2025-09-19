import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthService from '../services/AuthService';
import { NavigationContainerRef } from '@react-navigation/native';

interface User {
  id: string;
  email: string;
  displayName: string;
  username: string;
  avatar?: string;
  token: string;
  isGuest: boolean;
  createdAt: string;
  lastLoginAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setNavigationRef: (ref: NavigationContainerRef<any> | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [navigationRef, setNavigationRef] = useState<NavigationContainerRef<any> | null>(null);
  const authService = AuthService.getInstance();

  const isAuthenticated = !!user;

  useEffect(() => {
    checkAuthState();

    // Force loading to stop after 10 seconds as a safety measure
    const timeout = setTimeout(() => {
      console.log('🔧 Force stopping loading after timeout');
      setIsLoading(false);
    }, 10000);

    return () => clearTimeout(timeout);
  }, []);

  // Handle navigation based on auth state
  useEffect(() => {
    if (!isLoading && navigationRef) {
      if (isAuthenticated) {
        console.log('🧭 Navigating to Main (authenticated)');
        navigationRef.navigate('Main' as any);
      } else {
        console.log('🧭 Navigating to Auth (unauthenticated)');
        navigationRef.navigate('Auth' as any);
      }
    }
  }, [isLoading, isAuthenticated, navigationRef]);

  const checkAuthState = async () => {
    try {
      console.log('🔍 Checking auth state...');
      setIsLoading(true);
      const token = await authService.getStoredToken();
      const userData = await AsyncStorage.getItem('userData');
      
      console.log('🔍 Auth state check - token:', !!token, 'userData:', !!userData);
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        
        // Optionally refresh user data from server
        await refreshUser();
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
      // Clear invalid auth data
      await logout();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log('🔑 Login attempt for:', email);
      setIsLoading(true);
      const success = await authService.login(email, password);
      
      console.log('🔑 Login result:', success);
      
      if (success) {
        const userData = await AsyncStorage.getItem('userData');
        console.log('🔑 User data from AsyncStorage:', userData);
        if (userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          console.log('✅ User set in state:', parsedUser.email);
        }
      } else {
        console.log('❌ Login failed - authService returned false');
      }
      
      return success;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      console.log('👋 Logging out...');
      setIsLoading(true);
      await authService.logout();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUser = async (): Promise<void> => {
    try {
      const success = await authService.refreshUserData();
      if (success) {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        }
      }
    } catch (error) {
      console.error('Error refreshing user data:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    refreshUser,
    setNavigationRef,
  };

  console.log('🔧 AuthContext state - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated, 'user:', user?.email);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;