import axios from 'axios';
import { api } from '../helpers/api/api';
import { customHeaders } from '../helpers/api/apiConfig';
import { storeDataJson, getDataJson } from '../helpers/api/Asyncstorage';
import { store } from '../store';
import { loginSuccess, logout } from '../store/auth';

/**
 * AuthValidation utility for validating and refreshing authentication tokens
 */
export class AuthValidation {
  /**
   * Validate if the current token is still valid by making a test API call
   */
  static async validateToken(): Promise<boolean> {
    try {
      const state = store.getState();
      const token = state.auth?.token;
      const userId = state.auth?.userData?.id;
      
      if (!token || !userId) {
        return false;
      }
      
      const config = {
        headers: {
          ...customHeaders(token),
        },
      };
      
      // Make a lightweight API call to validate the token
      await axios.get(`${api.getUserDetails}/${userId}/get-a-user-by-userId`, config);
      return true;
    } catch (error: any) {
      console.log('Token validation failed:', error?.response?.status, error?.message);
      return false;
    }
  }
  
  /**
   * Attempt to refresh the authentication token
   */
  static async refreshToken(): Promise<boolean> {
    try {
      const storedUser = await getDataJson('User');
      if (!storedUser?.refreshToken) {
        return false;
      }
      
      const response = await axios.post(
        api.refreshToken,
        { refreshToken: storedUser.refreshToken },
        { headers: customHeaders(null) }
      );
      
      if (response?.data?.data?.token) {
        const newToken = response.data.data.token;
        
        // Update stored user data with new token
        const updatedUser = {
          ...storedUser,
          token: newToken
        };
        
        await storeDataJson('User', updatedUser);
        
        // Update Redux store
        store.dispatch(loginSuccess({
          token: newToken,
          userData: updatedUser,
          rememberMe: true,
        }));
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.log('Token refresh failed:', error);
      return false;
    }
  }
  
  /**
   * Perform a complete authentication check and refresh if needed
   */
  static async checkAndRefreshAuth(): Promise<boolean> {
    // First check if current token is valid
    const isValid = await this.validateToken();
    if (isValid) {
      return true;
    }
    
    // If not valid, try to refresh the token
    const refreshed = await this.refreshToken();
    if (refreshed) {
      return true;
    }
    
    // If refresh failed, clear auth data and logout
    store.dispatch(logout());
    return false;
  }
}