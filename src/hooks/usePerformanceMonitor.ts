import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  componentName: string;
  renderCount: number;
  lastRenderTime: number;
  averageRenderTime: number;
}

const performanceMetrics = new Map<string, PerformanceMetrics>();

export const usePerformanceMonitor = (componentName: string) => {
  const renderCountRef = useRef(0);
  const renderStartTimeRef = useRef(0);
  const renderTimesRef = useRef<number[]>([]);

  useEffect(() => {
    renderCountRef.current += 1;
    renderStartTimeRef.current = performance.now();
  });

  useEffect(() => {
    const renderTime = performance.now() - renderStartTimeRef.current;
    renderTimesRef.current.push(renderTime);

    // Keep only last 10 render times for average calculation
    if (renderTimesRef.current.length > 10) {
      renderTimesRef.current.shift();
    }

    const averageRenderTime = renderTimesRef.current.reduce((a, b) => a + b, 0) / renderTimesRef.current.length;

    performanceMetrics.set(componentName, {
      componentName,
      renderCount: renderCountRef.current,
      lastRenderTime: renderTime,
      averageRenderTime,
    });

    // Log performance metrics in development
    if (__DEV__ && renderCountRef.current % 5 === 0) {
      console.log(`🔧 Performance [${componentName}]:`, {
        renderCount: renderCountRef.current,
        lastRenderTime: `${renderTime.toFixed(2)}ms`,
        averageRenderTime: `${averageRenderTime.toFixed(2)}ms`,
      });
    }
  });

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      performanceMetrics.delete(componentName);
    };
  }, [componentName]);

  return {
    renderCount: renderCountRef.current,
    getMetrics: () => performanceMetrics.get(componentName),
    getAllMetrics: () => Array.from(performanceMetrics.values()),
  };
};

// Global performance monitoring functions
export const getPerformanceMetrics = () => Array.from(performanceMetrics.values());

export const logPerformanceReport = () => {
  const metrics = getPerformanceMetrics();
  console.log('🔧 Performance Report:', metrics);

  const slowComponents = metrics.filter(m => m.averageRenderTime > 16); // 16ms = 60fps
  if (slowComponents.length > 0) {
    console.warn('⚠️ Slow rendering components:', slowComponents);
  }
};