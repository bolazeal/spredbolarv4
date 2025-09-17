import { createSlice } from '@reduxjs/toolkit';

interface UserData {
  id: string;
  email: string;
  token: string;
  [key: string]: any;
}

interface AuthState {
  token: string | null;
  userData: UserData | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
  lastLoginTime: number | null;
  sessionDuration: number; // in milliseconds
  autoLoginEnabled: boolean;
}

const initialState: AuthState = {
  token: null,
  userData: null,
  isAuthenticated: false,
  rememberMe: true, // Default to true for development convenience
  lastLoginTime: null,
  sessionDuration: 30 * 24 * 60 * 60 * 1000, // 30 days for development
  autoLoginEnabled: true, // Default to true for development
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    setUserData: (state, action) => {
      state.userData = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    loginSuccess: (state, action) => {
      const { token, userData, rememberMe = false } = action.payload;
      state.token = token;
      state.userData = userData;
      state.isAuthenticated = true;
      state.rememberMe = rememberMe;
      state.lastLoginTime = Date.now();
      state.autoLoginEnabled = rememberMe;
    },
    setRememberMe: (state, action) => {
      state.rememberMe = action.payload;
      state.autoLoginEnabled = action.payload;
    },
    updateSessionDuration: (state, action) => {
      state.sessionDuration = action.payload;
    },
    refreshSession: (state) => {
      if (state.isAuthenticated) {
        state.lastLoginTime = Date.now();
      }
    },
    logout: (state) => {
      state.token = null;
      state.userData = null;
      state.isAuthenticated = false;
      state.rememberMe = false;
      state.lastLoginTime = null;
      state.autoLoginEnabled = false;
    },
    clearAuthData: (state) => {
      return { ...initialState };
    },
  },
});

export const { 
  setToken, 
  setUserData, 
  loginSuccess, 
  setRememberMe, 
  updateSessionDuration, 
  refreshSession, 
  logout, 
  clearAuthData 
} = authSlice.actions;

// Selectors
export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectUserData = (state: { auth: AuthState }) => state.auth.userData;
export const selectRememberMe = (state: { auth: AuthState }) => state.auth.rememberMe;
export const selectToken = (state: { auth: AuthState }) => state.auth.token;

// Helper function to check if session is still valid
export const isSessionValid = (authState: AuthState): boolean => {
  if (!authState.isAuthenticated) {
    return false;
  }
  
  // If no token, session is invalid
  if (!authState.token) {
    return false;
  }
  
  // For development, if token exists, consider the session valid
  if (__DEV__ && authState.token) {
    return true;
  }
  
  // In production, check the session age properly
  if (!authState.lastLoginTime) {
    return false;
  }
  
  const currentTime = Date.now();
  const sessionAge = currentTime - authState.lastLoginTime;
  
  // If remember me is enabled, session is valid for the full duration
  // Otherwise, check if it's within session duration
  const maxSessionDuration = authState.rememberMe ? authState.sessionDuration : 24 * 60 * 60 * 1000; // 24 hours default
  return sessionAge < maxSessionDuration;
};

export default authSlice.reducer;
