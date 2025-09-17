import { apiConfig } from './apiConfig';
import { customHeaders } from './apiConfig';
import { store } from '../../store';
import environmentService from '../../config/environment';

// Get base URL from secure environment service
let baseURL = environmentService.apiConfig.baseUrl;

// Domain selection utility function to help with domain switching
export const switchToDomain = (domainIndex: number) => {
  if (domainIndex >= 0 && domainIndex < apiConfig.domains.length) {
    const domain = apiConfig.domains[domainIndex];
    baseURL = `https://${domain}/api`;
    if (environmentService.appConfig.debugMode) {
      console.log(`API domain switched to: ${domain}`);
    }
    return true;
  }
  return false;
};

// Test all domains and select the first one that responds
export const testAndSelectBestDomain = async (): Promise<boolean> => {
  // Use secure headers from environment service
  const apiHeaders = environmentService.apiConfig.headers;
  
  for (let i = 0; i < apiConfig.domains.length; i++) {
    const domain = apiConfig.domains[i];
    const url = `https://${domain}/api/Catalogue/Category/get-all-Categories`;
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(url, {
        method: 'HEAD',
        signal: controller.signal,
        headers: {
          'mobileAppByPassIVAndKey': apiHeaders.mobileAppByPassIVAndKey,
          'username': apiHeaders.username,
          'password': apiHeaders.password,
        },
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok || response.status === 401) {
        // This domain works
        switchToDomain(i);
        return true;
      }
    } catch (error) {
      if (environmentService.appConfig.debugMode) {
        console.log(`Domain ${domain} test failed:`, error);
      }
      // Continue to next domain
    }
  }
  
  // None of the domains worked
  return false;
};

export const api = {
  register: `${baseURL}/Authentication/UserAuthentication/register-user`,
  login: `${baseURL}/Authentication/UserAuthentication/login-user`,
  confirmEmail: `${baseURL}/Authentication/UserAuthentication/confirm-user-email`,
  resentOTP: `${baseURL}/Authentication/UserAuthentication/resend-user-otp`,
  forgotPassword: `${baseURL}/Authentication/UserAuthentication/forget-user-password`,
  resetPassword: `${baseURL}/Authentication/UserAuthentication/reset-user-password`,
  refreshToken: `${baseURL}/Authentication/UserAuthentication/refresh-token`, // Add refresh token endpoint
  getAllMovies: `${baseURL}/Catalogue/Video/get-all-videos`,
  getAllCategories: `${baseURL}/Catalogue/Category/get-all-Categories`,
  getAllContentTypes: `${baseURL}/Catalogue/ContentType/get-all-ContentTypes`,
  fecthAccountBalance: `${baseURL}/Payment/Enquiry/get-accountBalance`,
  fetchVirtualAccount: `${baseURL}/Payment/Enquiry/get-users-virtualaccount-bywalletref`,
  getWalletDetails: `${baseURL}/Payment/Enquiry/get-wallet-byuserid`,
  downloadDebitWallet: `${baseURL}/ContentManager/Content/download-content`,
  getUserDetails: `${baseURL}/UserManagement/User`,
  getProfileId: `${baseURL}/UserManagement/Profile`,
  uploadImage: `${baseURL}/UserManagement/Image`,
};
