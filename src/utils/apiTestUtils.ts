import { api, testAndSelectBestDomain } from '../helpers/api/api';
import { customHeaders } from '../helpers/api/apiConfig';
import { apiConfig } from '../helpers/api/apiConfig';
import { store } from '../store';

export class ApiTestUtils {
  /**
   * Test if the API server is reachable
   */
  static async testApiReachability(timeout: number = 8000): Promise<{
    success: boolean;
    endpoint: string | null;
    error: string | null;
  }> {
    // Get current token if available
    const state = store.getState();
    const token = state.auth?.token || '';
    
    // First try to find the best domain
    const foundWorkingDomain = await testAndSelectBestDomain();
    if (foundWorkingDomain) {
      return {
        success: true,
        endpoint: api.getAllCategories,
        error: null
      };
    }
    
    // If automatic domain selection didn't work, try each domain manually with our full testing logic
    for (let i = 0; i < apiConfig.domains.length; i++) {
      const domain = apiConfig.domains[i];
      const endpointUrl = `https://${domain}/api/Catalogue/Category/get-all-Categories`;
      
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);
        
        const response = await fetch(endpointUrl, {
          method: 'HEAD',
          signal: controller.signal,
          headers: {
            ...customHeaders(token),
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok || response.status === 401) {
          // This domain works
          return {
            success: true,
            endpoint: endpointUrl,
            error: null
          };
        }
      } catch (error: any) {
        console.log(`API test failed for domain ${domain}:`, error?.message || 'Unknown error');
        // Continue to next domain
      }
    }
    
    // All domains failed
    return {
      success: false,
      endpoint: null,
      error: 'Could not connect to any Spred server domain. The service may be temporarily unavailable.'
    };
  }

  /**
   * Test if API is working by making a simple request to get categories
   */
  static async testApiEndpoint(): Promise<{
    success: boolean;
    data: any | null;
    error: string | null;
  }> {
    // Get current token if available
    const state = store.getState();
    const token = state.auth?.token || '';
    
    console.log('Testing API endpoint with token:', token ? 'Present' : 'Absent');
    
    // Try multiple endpoints for better reliability
    const endpoints = [
      api.getAllCategories,
      api.getAllContentTypes
    ];
    
    for (const endpoint of endpoints) {
      try {
        console.log(`Testing API endpoint: ${endpoint}`);
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: customHeaders(token)
        });
        
        console.log(`API test result for ${endpoint}:`, response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log(`API test successful for ${endpoint}`);
          return {
            success: true,
            data,
            error: null
          };
        } else if (response.status === 401) {
          // Authentication failed, but connection is working
          console.log(`API test successful but requires authentication for ${endpoint}`);
          return {
            success: true,
            data: null,
            error: 'Authentication required'
          };
        } else {
          console.log(`API test failed for ${endpoint} with status:`, response.status);
        }
      } catch (error) {
        console.log(`API test failed for ${endpoint}:`, error);
        // Continue to next endpoint
      }
    }
    
    console.log('All API tests failed');
    return {
      success: false,
      data: null,
      error: 'All API endpoints failed'
    };
  }
}