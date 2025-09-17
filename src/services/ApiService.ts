import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../helpers/api/api';
import environmentService from '../config/environment';
import CacheService from './CacheService';
import {
  trackNetworkRequest,
  trackNetworkResponse,
  trackCacheHit,
  trackCacheMiss
} from '../utils/PerformanceMonitor';


class ApiService {
  private static instance: ApiService;
  private axiosInstance: AxiosInstance;
  private cacheService: CacheService;

  private constructor() {
    // Validate environment configuration before initializing
    if (!environmentService.canUseAPI()) {
      console.error('❌ API Service: Missing required environment variables');
      if (environmentService.appConfig.isProduction) {
        throw new Error('API Service cannot initialize: Missing required environment variables');
      }
    }

    // Initialize cache service
    this.cacheService = CacheService.getInstance();

    const apiConfig = environmentService.apiConfig;

    // Shorter timeout in development to avoid slow network warnings
    const timeout = __DEV__ ? 5000 : 15000;

    this.axiosInstance = axios.create({
      baseURL: apiConfig.baseUrl,
      timeout,
      headers: {
        'Content-Type': 'application/json',
        'mobileAppByPassIVAndKey': apiConfig.headers.mobileAppByPassIVAndKey,
        'username': apiConfig.headers.username,
        'password': apiConfig.headers.password,
      },
    });

    this.setupInterceptors();

    if (environmentService.appConfig.debugMode) {
      console.log('🌐 API Service initialized with base URL:', apiConfig.baseUrl);
    }
  }

  static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  private setupInterceptors() {
    this.axiosInstance.interceptors.request.use(
      async (config) => {
        // Try to get token from storage
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Production logging - minimal
        if (__DEV__) {
          console.log('🌐 API Request:', config.method?.toUpperCase(), config.url);
          console.log('🔑 Auth token present:', !!token);
        }
        
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.axiosInstance.interceptors.response.use(
      (response) => {
        if (__DEV__) {
          console.log('✅ API Response:', response.status, response.config.url);
        }
        return response;
      },
      async (error) => {
        if (__DEV__) {
          console.log('❌ API Error:', error.response?.status, error.config?.url);
          console.log('🔍 Error details:', error.message);
        }
        
        if (error.response?.status === 401) {
          if (__DEV__) {
            console.log('🚫 401 Unauthorized - clearing stored auth data');
          }
          await AsyncStorage.removeItem('userToken');
          await AsyncStorage.removeItem('userData');
        }
        return Promise.reject(error);
      }
    );
  }

  private getCacheKey(url: string, params?: any): string {
    return `${url}_${JSON.stringify(params || {})}`;
  }


  private async getCachedData(key: string): Promise<any | null> {
    const cached = this.cacheService.get(key);
    if (cached) {
      trackCacheHit();
      return cached;
    }
    trackCacheMiss();
    return null;
  }

  private async setCachedData(key: string, data: any, customExpiry?: number): Promise<void> {
    await this.cacheService.set(key, data, customExpiry || 5 * 60 * 1000); // 5 minutes
  }

  async request<T = any>(
    config: AxiosRequestConfig,
    useCache: boolean = true,
    retries: number = 3
  ): Promise<T> {
    const cacheKey = this.getCacheKey(config.url || '', config.params);

    // Track network request
    trackNetworkRequest(config.url || '', config.method);

    if (useCache) {
      const cachedData = await this.getCachedData(cacheKey);
      if (cachedData) {
        trackNetworkResponse(config.url || '', config.method, 200);
        return cachedData;
      }
    }

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response: AxiosResponse<T> = await this.axiosInstance(config);

        // Track successful response
        trackNetworkResponse(config.url || '', config.method, response.status);

        if (useCache && response.data) {
          await this.setCachedData(cacheKey, response.data);
        }

        return response.data;
      } catch (error: any) {
        // Track error response
        trackNetworkResponse(config.url || '', config.method, error.response?.status);

        if (attempt === retries) {
          throw error;
        }

        const delay = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    throw new Error('Max retries exceeded');
  }

  async getAllMovies(useCache: boolean = true): Promise<any[]> {
    try {
      const data = await this.request({
        method: 'GET',
        url: api.getAllMovies,
      }, useCache);
      
      return data?.data || [];
    } catch (error: any) {
      if (error.response?.status === 401) {
        if (__DEV__) {
          console.log('🚫 Movies API requires authentication - returning empty array');
        }
        return [];
      }
      throw error;
    }
  }

  async getAllCategories(useCache: boolean = true): Promise<any[]> {
    try {
      const data = await this.request({
        method: 'GET',
        url: api.getAllCategories,
      }, useCache);
      
      return data?.data || [];
    } catch (error: any) {
      if (error.response?.status === 401) {
        if (__DEV__) {
          console.log('🚫 Categories API requires authentication - returning empty array');
        }
        return [];
      }
      throw error;
    }
  }

  async getAllContentTypes(useCache: boolean = true): Promise<any[]> {
    try {
      const data = await this.request({
        method: 'GET',
        url: api.getAllContentTypes,
      }, useCache);
      
      return data?.data || [];
    } catch (error: any) {
      if (error.response?.status === 401) {
        if (__DEV__) {
          console.log('🚫 Content Types API requires authentication - returning empty array');
        }
        return [];
      }
      throw error;
    }
  }

  clearCache(): void {
    this.cacheService.clear();
  }

  clearExpiredCache(): void {
    // CacheService automatically handles expired entries
    // No manual cleanup needed
  }
}

export default ApiService;