import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from './ApiService';
import environmentService from '../config/environment';

class AuthService {
  private static instance: AuthService;

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async login(email: string, password: string): Promise<boolean> {
    try {
      if (environmentService.appConfig.debugMode) {
        console.log('🔑 AuthService.login called with email:', email);
      }
      
      // Validate environment configuration
      if (!environmentService.canUseAPI()) {
        console.error('❌ AuthService: Cannot login - missing API configuration');
        
        // In development, provide more detailed error information
        if (__DEV__) {
          const envConfig = environmentService.apiConfig;
          console.error('🔧 Missing required API configuration:', {
            hasMobileAppPass: !!envConfig.headers.mobileAppByPassIVAndKey,
            hasUsername: !!envConfig.headers.username,
            hasPassword: !!envConfig.headers.password,
            canUseAPI: environmentService.canUseAPI(),
            isProduction: environmentService.appConfig.isProduction,
            enableDemoMode: environmentService.appConfig.enableDemoMode
          });
        }
        
        // Check if demo mode is enabled
        if (environmentService.appConfig.enableDemoMode && !environmentService.appConfig.isProduction) {
          console.warn('🔓 DEMO MODE: Using demo authentication (development only)');
          return this.createDemoUser(email);
        }
        
        throw new Error('Authentication service not properly configured. Please check your environment variables.');
      }

      if (environmentService.appConfig.debugMode) {
        console.log('🔑 Attempting login for:', email);
      }
      
      const apiConfig = environmentService.apiConfig;
      
      // Try primary and backup API endpoints
      const endpoints = [
        `${apiConfig.baseUrl}/Authentication/UserAuthentication/login-user`,
        `${apiConfig.backupUrl}/Authentication/UserAuthentication/login-user`,
        `${apiConfig.baseUrl}/auth/login`,
        `${apiConfig.backupUrl}/auth/login`
      ];
      
      for (const loginUrl of endpoints) {
        if (environmentService.appConfig.debugMode) {
          console.log('🌐 Trying endpoint:', loginUrl);
        }
        
        try {
          const response = await fetch(loginUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'mobileAppByPassIVAndKey': apiConfig.headers.mobileAppByPassIVAndKey,
              'username': apiConfig.headers.username,
              'password': apiConfig.headers.password,
            },
            body: JSON.stringify({ email, password }),
          });
      
          const responseText = await response.text();
          
          if (environmentService.appConfig.debugMode) {
            console.log('📡 Status:', response.status, 'URL:', loginUrl);
            console.log('📡 Response:', responseText.substring(0, 200));
          }
          
          if (response.ok) {
            try {
              const data = JSON.parse(responseText);
              
              if (data.success && data.data) {
                const { user, token } = data.data;
                
                const userData = {
                  id: user.id || user._id,
                  email: user.email,
                  displayName: user.displayName || user.name || `${user.firstName} ${user.lastName}`.trim(),
                  username: user.username,
                  avatar: user.avatar,
                  token: token,
                  isGuest: false,
                  createdAt: user.createdAt,
                  lastLoginAt: new Date().toISOString()
                };
                
                await AsyncStorage.setItem('userToken', token);
                await AsyncStorage.setItem('userData', JSON.stringify(userData));
                
                if (environmentService.appConfig.debugMode) {
                  console.log('✅ Login successful!');
                }
                return true;
              } else {
                console.log('❌ API response indicates login failed:', data.message || 'Unknown error');
              }
            } catch (parseError) {
              if (environmentService.appConfig.debugMode) {
                console.log('❌ Parse error:', parseError);
              }
            }
          } else {
            console.log('❌ API request failed with status:', response.status);
            console.log('❌ Response text:', responseText);
          }
        } catch (fetchError) {
          if (environmentService.appConfig.debugMode) {
            console.log('❌ Fetch error for', loginUrl, ':', fetchError.message);
          }
        }
      }
      
      console.log('❌ All authentication endpoints failed');
      
      // SECURITY: Demo mode only allowed in development and when explicitly enabled
      if (environmentService.appConfig.enableDemoMode && !environmentService.appConfig.isProduction) {
        console.warn('🔓 DEMO MODE: Using demo authentication (development only)');
        const demoResult = await this.createDemoUser(email);
        console.log('🔧 Demo user creation result:', demoResult);
        return demoResult;
      }
      
      // In production or when demo mode is disabled, fail authentication
      return false;
    } catch (error) {
      if (environmentService.appConfig.debugMode) {
        console.error('❌ Login error:', error);
      }
      return false;
    }
  }

  private async createDemoUser(email: string): Promise<boolean> {
    try {
      console.log('🔧 Creating demo user for email:', email);
      
      const demoUserData = {
        id: 'demo-user-' + Date.now(),
        email: email,
        displayName: email.split('@')[0], // Use email username part instead of 'Demo User'
        username: email.split('@')[0],
        avatar: null,
        token: 'demo-token-' + Date.now(),
        isGuest: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      
      await AsyncStorage.setItem('userToken', demoUserData.token);
      await AsyncStorage.setItem('userData', JSON.stringify(demoUserData));
      
      console.log('💾 Demo user data stored successfully');
      return true;
    } catch (error) {
      console.error('❌ Error creating demo user:', error);
      return false;
    }
  }

  async getStoredToken(): Promise<string | null> {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (__DEV__) {
        console.log('🔍 Stored token check:', !!token);
      }
      return token;
    } catch (error) {
      if (__DEV__) {
        console.error('❌ Error getting stored token:', error);
      }
      return null;
    }
  }

  async ensureAuthentication(): Promise<boolean> {
    try {
      const token = await this.getStoredToken();
      return !!token;
    } catch (error) {
      if (__DEV__) {
        console.error('❌ Authentication check failed:', error);
      }
      return false;
    }
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      const token = await this.getStoredToken();
      const userData = await AsyncStorage.getItem('userData');
      console.log('🔧 isLoggedIn check - token:', !!token, 'userData:', !!userData);
      return !!(token && userData);
    } catch (error) {
      return false;
    }
  }

  async fetchUserFromServer(): Promise<any | null> {
    try {
      // Validate environment configuration
      if (!environmentService.canUseAPI()) {
        console.error('❌ AuthService: Cannot fetch user - missing API configuration');
        return null;
      }

      if (environmentService.appConfig.debugMode) {
        console.log('🌐 Fetching user data from server...');
      }

      const apiConfig = environmentService.apiConfig;

      // Create AbortController for timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

      const response = await fetch(`${apiConfig.baseUrl}/UserManagement/User`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'mobileAppByPassIVAndKey': apiConfig.headers.mobileAppByPassIVAndKey,
          'username': apiConfig.headers.username,
          'password': apiConfig.headers.password,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (data && data.data) {
          const user = data.data;
          return {
            id: user.id || user._id || `server_${Date.now()}`,
            email: user.email || 'user@spred.cc',
            displayName: user.displayName || user.name || user.firstName + ' ' + user.lastName || 'Spred User',
            username: user.username || user.email?.split('@')[0] || 'user',
            avatar: user.avatar || user.profileImage,
            token: `server_token_${Date.now()}`,
            isGuest: false,
            createdAt: user.createdAt || new Date().toISOString(),
            lastLoginAt: new Date().toISOString()
          };
        }
      }

      if (environmentService.appConfig.debugMode) {
        console.log('⚠️ Server user data not available');
      }
      return null;
    } catch (error) {
      if (environmentService.appConfig.debugMode) {
        console.log('⚠️ Server fetch failed:', error.message);
      }
      return null;
    }
  }

  async refreshUserData(): Promise<boolean> {
    try {
      const serverUserData = await this.fetchUserFromServer();
      if (serverUserData) {
        await AsyncStorage.setItem('userData', JSON.stringify(serverUserData));
        if (__DEV__) {
          console.log('✅ User data refreshed from server');
        }
        return true;
      }
      return false;
    } catch (error) {
      if (__DEV__) {
        console.error('❌ Failed to refresh user data:', error);
      }
      return false;
    }
  }

  async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      if (environmentService.appConfig.debugMode) {
        console.log('👋 User logged out');
      }
    } catch (error) {
      if (environmentService.appConfig.debugMode) {
        console.error('❌ Logout error:', error);
      }
    }
  }
}

export default AuthService;