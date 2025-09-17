import { InteractionManager, Platform } from 'react-native';

interface PerformanceMetrics {
  startTime: number;
  endTime?: number;
  duration?: number;
  operation: string;
  metadata?: any;
}

export class PerformanceUtils {
  private static metrics: Map<string, PerformanceMetrics> = new Map();
  private static isEnabled = __DEV__; // Only enable in development

  /**
   * Start measuring performance for an operation
   */
  static startMeasure(operationId: string, operation: string, metadata?: any): void {
    if (!this.isEnabled) return;

    this.metrics.set(operationId, {
      startTime: Date.now(),
      operation,
      metadata,
    });
  }

  /**
   * End measuring performance for an operation
   */
  static endMeasure(operationId: string): number | null {
    if (!this.isEnabled) return null;

    const metric = this.metrics.get(operationId);
    if (!metric) {
      console.warn(`Performance metric not found for operation: ${operationId}`);
      return null;
    }

    const endTime = Date.now();
    const duration = endTime - metric.startTime;

    metric.endTime = endTime;
    metric.duration = duration;

    // Log performance if it's slow
    if (duration > 1000) {
      console.warn(`Slow operation detected: ${metric.operation} took ${duration}ms`, metric.metadata);
    } else if (duration > 500) {
      console.log(`Performance: ${metric.operation} took ${duration}ms`, metric.metadata);
    }

    return duration;
  }

  /**
   * Measure a function execution time
   */
  static async measureAsync<T>(
    operation: string,
    fn: () => Promise<T>,
    metadata?: any
  ): Promise<T> {
    if (!this.isEnabled) return fn();

    const operationId = `${operation}_${Date.now()}_${Math.random()}`;
    this.startMeasure(operationId, operation, metadata);

    try {
      const result = await fn();
      this.endMeasure(operationId);
      return result;
    } catch (error) {
      this.endMeasure(operationId);
      throw error;
    }
  }

  /**
   * Measure synchronous function execution time
   */
  static measure<T>(
    operation: string,
    fn: () => T,
    metadata?: any
  ): T {
    if (!this.isEnabled) return fn();

    const operationId = `${operation}_${Date.now()}_${Math.random()}`;
    this.startMeasure(operationId, operation, metadata);

    try {
      const result = fn();
      this.endMeasure(operationId);
      return result;
    } catch (error) {
      this.endMeasure(operationId);
      throw error;
    }
  }

  /**
   * Run after interactions are complete
   */
  static runAfterInteractions(fn: () => void): void {
    InteractionManager.runAfterInteractions(fn);
  }

  /**
   * Debounce function calls for performance
   */
  static debounce<T extends (...args: any[]) => void>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;
    
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }

  /**
   * Throttle function calls for performance
   */
  static throttle<T extends (...args: any[]) => void>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let lastCall = 0;
    
    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        func(...args);
      }
    };
  }

  /**
   * Get all performance metrics
   */
  static getMetrics(): PerformanceMetrics[] {
    return Array.from(this.metrics.values());
  }

  /**
   * Clear all metrics
   */
  static clearMetrics(): void {
    this.metrics.clear();
  }

  /**
   * Get memory usage (Android only)
   */
  static getMemoryUsage(): Promise<any> {
    if (Platform.OS === 'android') {
      // This would require native module implementation
      return Promise.resolve({ used: 0, total: 0 });
    }
    return Promise.resolve(null);
  }

  /**
   * Log component render performance
   */
  static logRenderPerformance(componentName: string, renderTime: number): void {
    if (!this.isEnabled) return;

    if (renderTime > 16) { // More than one frame at 60fps
      console.warn(`Slow render: ${componentName} took ${renderTime}ms to render`);
    }
  }

  /**
   * Create a performance-aware image loader
   */
  static createImageLoader() {
    const imageCache = new Map<string, boolean>();
    const loadingImages = new Set<string>();

    return {
      async loadImage(uri: string): Promise<boolean> {
        if (imageCache.has(uri)) {
          return imageCache.get(uri)!;
        }

        if (loadingImages.has(uri)) {
          // Wait for existing load
          return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
              if (!loadingImages.has(uri)) {
                clearInterval(checkInterval);
                resolve(imageCache.get(uri) || false);
              }
            }, 50);
          });
        }

        loadingImages.add(uri);

        try {
          const startTime = Date.now();
          
          // Use React Native's Image.prefetch
          const { Image } = require('react-native');
          await Image.prefetch(uri);
          
          const loadTime = Date.now() - startTime;
          
          if (loadTime > 2000) {
            console.warn(`Slow image load: ${uri} took ${loadTime}ms`);
          }

          imageCache.set(uri, true);
          loadingImages.delete(uri);
          return true;
        } catch (error) {
          console.warn(`Failed to load image: ${uri}`, error);
          imageCache.set(uri, false);
          loadingImages.delete(uri);
          return false;
        }
      },

      clearCache(): void {
        imageCache.clear();
        loadingImages.clear();
      },

      getCacheSize(): number {
        return imageCache.size;
      }
    };
  }
}

/**
 * Hook for measuring component render performance
 */
export const useRenderPerformance = (componentName: string) => {
  const startTime = Date.now();

  return () => {
    const renderTime = Date.now() - startTime;
    PerformanceUtils.logRenderPerformance(componentName, renderTime);
  };
};

export default PerformanceUtils;