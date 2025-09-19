import { InteractionManager } from 'react-native';

interface PerformanceMetrics {
  startupTime: number;
  renderTime: number;
  memoryUsage: number;
  fps: number;
  networkLatency: number;
}

interface PerformanceReport {
  timestamp: number;
  metrics: PerformanceMetrics;
  screen: string;
  userId?: string;
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Map<string, number[]> = new Map();
  private reports: PerformanceReport[] = [];
  private isEnabled = __DEV__;

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  enable(): void {
    this.isEnabled = true;
  }

  disable(): void {
    this.isEnabled = false;
  }

  startMeasure(name: string): () => void {
    if (!this.isEnabled) return () => {};

    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (!this.metrics.has(name)) {
        this.metrics.set(name, []);
      }
      
      this.metrics.get(name)?.push(duration);
      
      if (__DEV__) {
        console.log(`Performance: ${name} took ${duration.toFixed(2)}ms`);
      }
    };
  }

  measureRenderTime(componentName: string): () => void {
    return this.startMeasure(`render-${componentName}`);
  }

  measureNetworkRequest(url: string): Promise<{ duration: number; success: boolean }> {
    return new Promise((resolve) => {
      const startTime = performance.now();
      
      const measureEnd = (success: boolean) => {
        const duration = performance.now() - startTime;
        
        if (!this.metrics.has(`network-${url}`)) {
          this.metrics.set(`network-${url}`, []);
        }
        
        this.metrics.get(`network-${url}`)?.push(duration);
        
        resolve({ duration, success });
      };

      // Return a function to call when request completes
      return { complete: (success: boolean) => measureEnd(success) };
    });
  }

  getAverageMetric(name: string): number {
    const values = this.metrics.get(name);
    if (!values || values.length === 0) return 0;
    
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  }

  getMetrics(): Record<string, number> {
    const result: Record<string, number> = {};
    
    this.metrics.forEach((values, key) => {
      result[key] = this.getAverageMetric(key);
    });
    
    return result;
  }

  generateReport(screen: string, userId?: string): PerformanceReport {
    const report: PerformanceReport = {
      timestamp: Date.now(),
      screen,
      userId,
      metrics: {
        startupTime: this.getAverageMetric('startup'),
        renderTime: this.getAverageMetric('render'),
        memoryUsage: 0, // Would need native module for actual memory
        fps: 60, // Would need native module for actual FPS
        networkLatency: this.getAverageMetric('network'),
      },
    };

    this.reports.push(report);
    return report;
  }

  getReports(): PerformanceReport[] {
    return [...this.reports];
  }

  clearMetrics(): void {
    this.metrics.clear();
  }

  clearReports(): void {
    this.reports = [];
  }

  // Performance optimization utilities
  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle = false;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }

  // Memory leak detection
  detectMemoryLeaks(): void {
    if (!__DEV__) return;

    const initialMetrics = this.getMetrics();
    
    setTimeout(() => {
      const currentMetrics = this.getMetrics();
      
      Object.keys(currentMetrics).forEach((key) => {
        if (currentMetrics[key] > initialMetrics[key] * 2) {
          console.warn(`Potential memory leak detected in ${key}`);
        }
      });
    }, 30000); // Check after 30 seconds
  }
}

// Hook for easy usage
export const usePerformanceMonitor = () => {
  return PerformanceMonitor.getInstance();
};

// React Native specific optimizations
import React from 'react';

export const withPerformanceMonitoring = <P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) => {
  const MonitoredComponent = React.memo((props: P) => {
    const monitor = usePerformanceMonitor();
    const endMeasure = monitor.measureRenderTime(componentName);
    
    React.useEffect(() => {
      return endMeasure;
    }, []);
    
    return React.createElement(Component, props);
  });
  
  return MonitoredComponent;
};

export const measureRender = PerformanceMonitor.getInstance().measureRenderTime;
export const trackNetworkRequest = PerformanceMonitor.getInstance().measureNetworkRequest;
export const trackNetworkResponse = PerformanceMonitor.getInstance().measureNetworkRequest;
export const trackCacheHit = PerformanceMonitor.getInstance().startMeasure;
export const trackCacheMiss = PerformanceMonitor.getInstance().startMeasure;