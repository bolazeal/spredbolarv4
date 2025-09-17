export function customHeaders(token: any) {
  const headers: any = {
    mobileAppByPassIVAndKey: process.env.CUSTOM_HEADER_MOBILE_APP_PASS || 'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
    Username: process.env.CUSTOM_HEADER_USERNAME || 'SpredMediaAdmin',
    Password: process.env.CUSTOM_HEADER_PASSWORD || 'SpredMediaLoveSpreding@2023',
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  // Only add Authorization header if token exists
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  return headers;
}

export const apiConfig = {
  // Default timeout in milliseconds
  timeout: 15000,
  
  // Retry configuration
  retry: {
    maxRetries: 3,
    initialDelayMs: 1000,
    backoffFactor: 2
  },
  
  // Production server domains
  domains: [
    'api.spred.cc',
    'spred.cc',
    'mobile.spred.cc'
  ]
};