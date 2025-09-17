/**
 * Environment Configuration
 * 
 * Centralized configuration management for environment variables.
 * This file provides secure access to environment variables with validation and fallbacks.
 */

// Import environment variables using @env
import {
  SPRED_BASE_URL,
  SPRED_BACKUP_URL,
  CUSTOM_HEADER_MOBILE_APP_PASS,
  CUSTOM_HEADER_USERNAME,
  CUSTOM_HEADER_PASSWORD,
  FIGMA_TOKEN,
  FIGMA_FILE_ID,
  APP_ENV,
  DEBUG_MODE,
  ENABLE_DEMO_MODE,
  ENCRYPTION_KEY,
  JWT_SECRET
} from '@env';

interface EnvironmentConfig {
  // API Configuration
  SPRED_BASE_URL: string;
  SPRED_BACKUP_URL: string;
  
  // API Authentication
  CUSTOM_HEADER_MOBILE_APP_PASS: string;
  CUSTOM_HEADER_USERNAME: string;
  CUSTOM_HEADER_PASSWORD: string;
  
  // Figma Integration
  FIGMA_TOKEN: string;
  FIGMA_FILE_ID: string;
  
  // App Configuration
  APP_ENV: 'development' | 'staging' | 'production';
  DEBUG_MODE: boolean;
  ENABLE_DEMO_MODE: boolean;
  
  // Security
  ENCRYPTION_KEY: string;
  JWT_SECRET: string;
}

class EnvironmentService {
  private static instance: EnvironmentService;
  private config: EnvironmentConfig;
  private isValidated: boolean = false;

  private constructor() {
    this.config = this.loadConfiguration();
    this.validateConfiguration();
  }

  static getInstance(): EnvironmentService {
    if (!EnvironmentService.instance) {
      EnvironmentService.instance = new EnvironmentService();
    }
    return EnvironmentService.instance;
  }

  private loadConfiguration(): EnvironmentConfig {
    // Debug log environment variables
    console.log('Loading environment configuration...');
    const config = {
      // API Configuration with secure fallbacks
      SPRED_BASE_URL: SPRED_BASE_URL || 'https://api.spred.cc/api',
      SPRED_BACKUP_URL: SPRED_BACKUP_URL || 'https://spred.cc/api',
      
      // API Authentication - NO HARDCODED FALLBACKS FOR SECURITY
      CUSTOM_HEADER_MOBILE_APP_PASS: CUSTOM_HEADER_MOBILE_APP_PASS || '',
      CUSTOM_HEADER_USERNAME: CUSTOM_HEADER_USERNAME || '',
      CUSTOM_HEADER_PASSWORD: CUSTOM_HEADER_PASSWORD || '',
      
      // Figma Integration
      FIGMA_TOKEN: FIGMA_TOKEN || '',
      FIGMA_FILE_ID: FIGMA_FILE_ID || '',
      
      // App Configuration
      APP_ENV: (APP_ENV as 'development' | 'staging' | 'production' | undefined) || 'development',
      DEBUG_MODE: DEBUG_MODE === 'true' || __DEV__,
      ENABLE_DEMO_MODE: ENABLE_DEMO_MODE === 'true',
      
      // Security
      ENCRYPTION_KEY: ENCRYPTION_KEY || '',
      JWT_SECRET: JWT_SECRET || '',
    };

    // Log configuration (masking sensitive values)
    console.log('Environment configuration loaded:', {
      ...config,
      CUSTOM_HEADER_MOBILE_APP_PASS: config.CUSTOM_HEADER_MOBILE_APP_PASS ? '***' : 'MISSING',
      CUSTOM_HEADER_USERNAME: config.CUSTOM_HEADER_USERNAME ? '***' : 'MISSING',
      CUSTOM_HEADER_PASSWORD: config.CUSTOM_HEADER_PASSWORD ? '***' : 'MISSING',
      JWT_SECRET: config.JWT_SECRET ? '***' : 'MISSING'
    });

    return config;
  }

  private validateConfiguration(): void {
    const errors: string[] = [];
    
    // Critical security validations
    if (!this.config.CUSTOM_HEADER_MOBILE_APP_PASS) {
      errors.push('CUSTOM_HEADER_MOBILE_APP_PASS is required for API authentication');
    }
    
    if (!this.config.CUSTOM_HEADER_USERNAME) {
      errors.push('CUSTOM_HEADER_USERNAME is required for API authentication');
    }
    
    if (!this.config.CUSTOM_HEADER_PASSWORD) {
      errors.push('CUSTOM_HEADER_PASSWORD is required for API authentication');
    }
    
    // Production-specific validations
    if (this.config.APP_ENV === 'production') {
      if (!this.config.ENCRYPTION_KEY) {
        errors.push('ENCRYPTION_KEY is required in production');
      }
      
      if (!this.config.JWT_SECRET) {
        errors.push('JWT_SECRET is required in production');
      }
      
      if (this.config.ENABLE_DEMO_MODE) {
        errors.push('Demo mode must be disabled in production');
      }
    }
    
    // Log validation results
    if (errors.length > 0) {
      console.error('❌ Environment Configuration Errors:');
      errors.forEach(error => console.error(`  - ${error}`));
      
      if (this.config.APP_ENV === 'production') {
        throw new Error('Critical environment configuration errors in production');
      } else {
        console.warn('⚠️  Environment configuration issues detected. App may not function correctly.');
      }
    } else {
      console.log('✅ Environment configuration validated successfully');
      this.isValidated = true;
    }
  }

  // Getters for configuration values
  get apiConfig() {
    return {
      baseUrl: this.config.SPRED_BASE_URL,
      backupUrl: this.config.SPRED_BACKUP_URL,
      headers: {
        mobileAppByPassIVAndKey: this.config.CUSTOM_HEADER_MOBILE_APP_PASS,
        username: this.config.CUSTOM_HEADER_USERNAME,
        password: this.config.CUSTOM_HEADER_PASSWORD,
      }
    };
  }

  get figmaConfig() {
    return {
      token: this.config.FIGMA_TOKEN,
      fileId: this.config.FIGMA_FILE_ID,
      isConfigured: !!(this.config.FIGMA_TOKEN && this.config.FIGMA_FILE_ID)
    };
  }

  get appConfig() {
    return {
      environment: this.config.APP_ENV,
      debugMode: this.config.DEBUG_MODE,
      enableDemoMode: this.config.ENABLE_DEMO_MODE,
      isProduction: this.config.APP_ENV === 'production',
      isDevelopment: this.config.APP_ENV === 'development',
    };
  }

  get securityConfig() {
    return {
      encryptionKey: this.config.ENCRYPTION_KEY,
      jwtSecret: this.config.JWT_SECRET,
    };
  }

  // Validation methods
  isConfigurationValid(): boolean {
    return this.isValidated;
  }

  canUseAPI(): boolean {
    return !!(
      this.config.CUSTOM_HEADER_MOBILE_APP_PASS &&
      this.config.CUSTOM_HEADER_USERNAME &&
      this.config.CUSTOM_HEADER_PASSWORD
    );
  }

  canUseFigma(): boolean {
    return !!(this.config.FIGMA_TOKEN && this.config.FIGMA_FILE_ID);
  }

  // Development helpers
  getConfigurationStatus(): {
    api: boolean;
    figma: boolean;
    security: boolean;
    overall: boolean;
  } {
    return {
      api: this.canUseAPI(),
      figma: this.canUseFigma(),
      security: !!(this.config.ENCRYPTION_KEY && this.config.JWT_SECRET),
      overall: this.isValidated
    };
  }

  // Debug method (only in development)
  debugConfiguration(): void {
    if (!this.config.DEBUG_MODE) return;
    
    console.log('🔧 Environment Configuration Debug:');
    console.log('  API Base URL:', this.config.SPRED_BASE_URL);
    console.log('  Backup API URL:', this.config.SPRED_BACKUP_URL);
    console.log('  App Environment:', this.config.APP_ENV);
    console.log('  Debug Mode:', this.config.DEBUG_MODE);
    console.log('  Demo Mode:', this.config.ENABLE_DEMO_MODE);
    console.log('  API Configured:', this.canUseAPI());
    console.log('  Figma Configured:', this.canUseFigma());
    console.log('  Configuration Valid:', this.isValidated);
    
    // Log masked sensitive information
    console.log('  Authentication Headers:', {
      hasMobileAppPass: !!this.config.CUSTOM_HEADER_MOBILE_APP_PASS,
      hasUsername: !!this.config.CUSTOM_HEADER_USERNAME,
      hasPassword: !!this.config.CUSTOM_HEADER_PASSWORD
    });
  }
}

// Export singleton instance
export const environmentService = EnvironmentService.getInstance();
export default environmentService;

// Export types for use in other files
export type { EnvironmentConfig };