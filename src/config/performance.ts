// Performance monitoring configuration
export const PERFORMANCE_CONFIG = {
  // Enable performance monitoring in development
  enabled: __DEV__,
  
  // Performance thresholds (in milliseconds)
  thresholds: {
    render: 16,      // 60 FPS target
    navigation: 300,  // Navigation transitions
    network: 3000,    // Network requests
    startup: 3000,    // App startup time
  },
  
  // Batch settings for analytics
  analytics: {
    batchSize: 50,
    flushInterval: 30000, // 30 seconds
    maxRetries: 3,
  },
  
  // Memory leak detection
  memory: {
    checkInterval: 30000, // 30 seconds
    thresholdMultiplier: 2, // Alert if usage doubles
  },
  
  // Performance overlay settings
  overlay: {
    enabled: __DEV__,
    position: 'top-right',
    refreshInterval: 1000,
  },
};

// Feature flags for performance features
export const PERFORMANCE_FEATURES = {
  // Core monitoring
  enableMonitoring: true,
  enableAnalytics: true,
  enableErrorTracking: true,
  
  // Advanced features
  enableMemoryTracking: __DEV__,
  enableNetworkTracking: true,
  enableRenderTracking: true,
  
  // Development tools
  enablePerformanceOverlay: __DEV__,
  enableDevTools: __DEV__,
  enableLogging: __DEV__,
};

// Performance optimization strategies
export const OPTIMIZATION_STRATEGIES = {
  // Image optimization
  images: {
    maxWidth: 1920,
    maxHeight: 1080,
    quality: 0.8,
    formats: ['webp', 'jpeg'],
  },
  
  // List virtualization
  lists: {
    initialNumToRender: 10,
    maxToRenderPerBatch: 10,
    windowSize: 10,
    removeClippedSubviews: true,
  },
  
  // Caching strategies
  cache: {
    ttl: 300000, // 5 minutes
    maxSize: 50 * 1024 * 1024, // 50MB
    strategies: ['memory', 'disk'],
  },
  
  // Bundle optimization
  bundle: {
    codeSplitting: true,
    lazyLoading: true,
    treeShaking: true,
  },
};

// Network performance settings
export const NETWORK_CONFIG = {
  timeouts: {
    request: 30000,
    connection: 5000,
    upload: 60000,
  },
  
  retries: {
    max: 3,
    backoff: 'exponential',
    initialDelay: 1000,
  },
  
  caching: {
    enabled: true,
    maxAge: 300000,
    staleWhileRevalidate: true,
  },
};

// Monitoring endpoints
export const MONITORING_ENDPOINTS = {
  analytics: 'https://api.yourapp.com/analytics',
  performance: 'https://api.yourapp.com/performance',
  errors: 'https://api.yourapp.com/errors',
  
  // Development endpoints
  dev: {
    analytics: 'http://localhost:3001/analytics',
    performance: 'http://localhost:3001/performance',
    errors: 'http://localhost:3001/errors',
  },
};

// Environment-specific configurations
export const getPerformanceConfig = () => {
  const env = process.env.NODE_ENV || 'development';
  
  switch (env) {
    case 'development':
      return {
        ...PERFORMANCE_CONFIG,
        enabled: true,
        thresholds: {
          ...PERFORMANCE_CONFIG.thresholds,
          render: 16,
          network: 1000,
        },
        overlay: {
          ...PERFORMANCE_CONFIG.overlay,
          enabled: true,
        },
      };
      
    case 'staging':
      return {
        ...PERFORMANCE_CONFIG,
        enabled: true,
        thresholds: {
          ...PERFORMANCE_CONFIG.thresholds,
          render: 16,
          network: 2000,
        },
        overlay: {
          ...PERFORMANCE_CONFIG.overlay,
          enabled: false,
        },
      };
      
    case 'production':
      return {
        ...PERFORMANCE_CONFIG,
        enabled: true,
        thresholds: {
          ...PERFORMANCE_CONFIG.thresholds,
          render: 16,
          network: 3000,
        },
        overlay: {
          ...PERFORMANCE_CONFIG.overlay,
          enabled: false,
        },
      };
      
    default:
      return PERFORMANCE_CONFIG;
  }
};

// Performance budgets
export const PERFORMANCE_BUDGETS = {
  bundle: {
    ios: 3 * 1024 * 1024,    // 3MB
    android: 4 * 1024 * 1024, // 4MB
  },
  
  images: {
    maxSize: 500 * 1024,    // 500KB per image
    totalSize: 10 * 1024 * 1024, // 10MB total
  },
  
  api: {
    maxResponseSize: 1 * 1024 * 1024, // 1MB
    maxRequestsPerMinute: 100,
  },
};

// Monitoring categories
export const MONITORING_CATEGORIES = {
  performance: [
    'render',
    'navigation',
    'network',
    'startup',
    'memory',
  ],
  
  user: [
    'screen_view',
    'user_action',
    'video_event',
    'search',
    'purchase',
  ],
  
  error: [
    'javascript_error',
    'network_error',
    'render_error',
    'memory_error',
  ],
};

export default {
  PERFORMANCE_CONFIG,
  PERFORMANCE_FEATURES,
  OPTIMIZATION_STRATEGIES,
  NETWORK_CONFIG,
  MONITORING_ENDPOINTS,
  getPerformanceConfig,
  PERFORMANCE_BUDGETS,
  MONITORING_CATEGORIES,
};