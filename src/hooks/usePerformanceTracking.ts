import { useEffect, useRef, useCallback } from 'react';
import { usePerformanceMonitor } from '../utils/PerformanceMonitor';
import { useAnalytics } from '../utils/Analytics';

interface UsePerformanceTrackingOptions {
  componentName?: string;
  screenName?: string;
  trackRender?: boolean;
  trackMount?: boolean;
  trackUnmount?: boolean;
  customMetrics?: Record<string, any>;
}

export const usePerformanceTracking = (options: UsePerformanceTrackingOptions = {}) => {
  const {
    componentName,
    screenName,
    trackRender = true,
    trackMount = false,
    trackUnmount = false,
    customMetrics = {},
  } = options;

  const monitor = usePerformanceMonitor();
  const analytics = useAnalytics();
  const mountTime = useRef<number>(Date.now());
  const renderCount = useRef<number>(0);

  // Track component mount
  useEffect(() => {
    if (trackMount) {
      analytics.trackEvent('component_mount', {
        component: componentName,
        screen: screenName,
        ...customMetrics,
      });
    }

    return () => {
      if (trackUnmount) {
        const duration = Date.now() - mountTime.current;
        analytics.trackEvent('component_unmount', {
          component: componentName,
          screen: screenName,
          duration,
          render_count: renderCount.current,
          ...customMetrics,
        });
      }
    };
  }, [componentName, screenName, trackMount, trackUnmount, customMetrics, analytics]);

  // Track render performance
  const trackRender = useCallback(() => {
    if (!trackRender) return;

    renderCount.current++;
    const endMeasure = monitor.measureRenderTime(componentName || 'Unknown');
    
    return endMeasure;
  }, [monitor, componentName, trackRender]);

  // Track screen view with timing
  const trackScreenView = useCallback((duration?: number) => {
    analytics.trackScreen(screenName || componentName || 'Unknown', undefined, {
      duration,
      render_count: renderCount.current,
      ...customMetrics,
    });
  }, [analytics, screenName, componentName, customMetrics]);

  // Track user interaction
  const trackInteraction = useCallback((action: string, properties?: Record<string, any>) => {
    analytics.trackUserAction(action, {
      component: componentName,
      screen: screenName,
      ...properties,
      ...customMetrics,
    });
  }, [analytics, componentName, screenName, customMetrics]);

  return {
    trackRender,
    trackScreenView,
    trackInteraction,
    renderCount: renderCount.current,
    sessionDuration: Date.now() - mountTime.current,
  };
};

// Hook for tracking network performance
export const useNetworkTracking = () => {
  const monitor = usePerformanceMonitor();
  const analytics = useAnalytics();

  const trackRequest = useCallback(async <T>(
    requestFn: () => Promise<T>,
    endpoint: string,
    method: string = 'GET'
  ): Promise<T> => {
    const startTime = Date.now();
    const endMeasure = monitor.startMeasure(`network-${endpoint}`);
    
    try {
      const result = await requestFn();
      const duration = Date.now() - startTime;
      
      endMeasure();
      
      analytics.trackTiming('network_request', duration, {
        endpoint,
        method,
        success: true,
      });
      
      return result;
    } catch (error) {
      const duration = Date.now() - startTime;
      
      endMeasure();
      
      analytics.trackTiming('network_request', duration, {
        endpoint,
        method,
        success: false,
        error: error instanceof Error ? error.message : String(error),
      });
      
      throw error;
    }
  }, [monitor, analytics]);

  return { trackRequest };
};

// Hook for tracking video performance
export const useVideoTracking = () => {
  const analytics = useAnalytics();

  const trackVideoEvent = useCallback((
    event: string,
    videoId: string,
    properties?: Record<string, any>
  ) => {
    analytics.trackVideoEvent(event, videoId, properties);
  }, [analytics]);

  const trackVideoProgress = useCallback((
    videoId: string,
    progress: number,
    duration: number,
    properties?: Record<string, any>
  ) => {
    analytics.trackVideoEvent('progress', videoId, {
      progress_percent: Math.round((progress / duration) * 100),
      current_time: Math.round(progress),
      duration: Math.round(duration),
      ...properties,
    });
  }, [analytics]);

  return { trackVideoEvent, trackVideoProgress };
};

// Hook for tracking search performance
export const useSearchTracking = () => {
  const analytics = useAnalytics();
  const monitor = usePerformanceMonitor();

  const trackSearch = useCallback(async <T>(
    searchFn: () => Promise<T>,
    query: string,
    properties?: Record<string, any>
  ): Promise<T> => {
    const startTime = Date.now();
    const endMeasure = monitor.startMeasure(`search-${query}`);
    
    try {
      const results = await searchFn();
      const duration = Date.now() - startTime;
      
      endMeasure();
      
      analytics.trackSearch(query, Array.isArray(results) ? results.length : 1, {
        duration,
        ...properties,
      });
      
      return results;
    } catch (error) {
      const duration = Date.now() - startTime;
      
      endMeasure();
      
      analytics.trackSearch(query, 0, {
        duration,
        error: error instanceof Error ? error.message : String(error),
        ...properties,
      });
      
      throw error;
    }
  }, [analytics, monitor]);

  return { trackSearch };
};