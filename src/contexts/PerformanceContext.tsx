import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { usePerformanceMonitor } from '../utils/PerformanceMonitor';
import { useAnalytics } from '../utils/Analytics';

interface PerformanceContextType {
  isMonitoringEnabled: boolean;
  enableMonitoring: () => void;
  disableMonitoring: () => void;
  showPerformanceOverlay: boolean;
  togglePerformanceOverlay: () => void;
  performanceThreshold: number;
  setPerformanceThreshold: (threshold: number) => void;
  getCurrentMetrics: () => Record<string, number>;
  generateReport: (screenName: string) => void;
}

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

interface PerformanceProviderProps {
  children: ReactNode;
  defaultEnabled?: boolean;
  defaultThreshold?: number;
}

export const PerformanceProvider: React.FC<PerformanceProviderProps> = ({
  children,
  defaultEnabled = __DEV__,
  defaultThreshold = 16,
}) => {
  const monitor = usePerformanceMonitor();
  const analytics = useAnalytics();
  
  const [isMonitoringEnabled, setIsMonitoringEnabled] = useState(defaultEnabled);
  const [showPerformanceOverlay, setShowPerformanceOverlay] = useState(false);
  const [performanceThreshold, setPerformanceThreshold] = useState(defaultThreshold);

  useEffect(() => {
    if (isMonitoringEnabled) {
      monitor.enable();
    } else {
      monitor.disable();
    }
  }, [isMonitoringEnabled, monitor]);

  const enableMonitoring = () => {
    setIsMonitoringEnabled(true);
    analytics.trackUserAction('enable_performance_monitoring');
  };

  const disableMonitoring = () => {
    setIsMonitoringEnabled(false);
    analytics.trackUserAction('disable_performance_monitoring');
  };

  const togglePerformanceOverlay = () => {
    const newState = !showPerformanceOverlay;
    setShowPerformanceOverlay(newState);
    analytics.trackUserAction('toggle_performance_overlay', {
      visible: newState,
    });
  };

  const getCurrentMetrics = () => {
    return monitor.getMetrics();
  };

  const generateReport = (screenName: string) => {
    const report = monitor.generateReport(screenName);
    analytics.trackUserAction('generate_performance_report', {
      screen: screenName,
      metrics: report.metrics,
    });
    
    if (__DEV__) {
      console.log('Performance Report:', report);
    }
  };

  const contextValue: PerformanceContextType = {
    isMonitoringEnabled,
    enableMonitoring,
    disableMonitoring,
    showPerformanceOverlay,
    togglePerformanceOverlay,
    performanceThreshold,
    setPerformanceThreshold,
    getCurrentMetrics,
    generateReport,
  };

  return (
    <PerformanceContext.Provider value={contextValue}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformance = () => {
  const context = useContext(PerformanceContext);
  if (context === undefined) {
    throw new Error('usePerformance must be used within a PerformanceProvider');
  }
  return context;
};

// Hook for tracking screen performance
export const useScreenPerformance = (screenName: string) => {
  const { generateReport, isMonitoringEnabled } = usePerformance();
  const monitor = usePerformanceMonitor();
  const analytics = useAnalytics();

  useEffect(() => {
    if (!isMonitoringEnabled) return;

    const mountTime = Date.now();
    const endMeasure = monitor.measureRenderTime(`screen-${screenName}`);

    analytics.trackScreen(screenName);

    return () => {
      if (endMeasure) endMeasure();
      const duration = Date.now() - mountTime;
      
      analytics.trackEvent('screen_duration', {
        screen: screenName,
        duration,
      });
    };
  }, [screenName, isMonitoringEnabled, monitor, analytics]);

  return {
    generateReport: () => generateReport(screenName),
  };
};

// Hook for tracking component performance
export const useComponentPerformance = (
  componentName: string,
  options: {
    trackRender?: boolean;
    trackMount?: boolean;
    trackUnmount?: boolean;
    customProperties?: Record<string, any>;
  } = {}
) => {
  const { isMonitoringEnabled } = usePerformance();
  const monitor = usePerformanceMonitor();
  const analytics = useAnalytics();
  const { trackRender = true, trackMount = false, trackUnmount = false, customProperties = {} } = options;

  useEffect(() => {
    if (!isMonitoringEnabled) return;

    const mountTime = Date.now();

    if (trackMount) {
      analytics.trackEvent('component_mount', {
        component: componentName,
        ...customProperties,
      });
    }

    return () => {
      if (trackUnmount) {
        const duration = Date.now() - mountTime;
        analytics.trackEvent('component_unmount', {
          component: componentName,
          duration,
          ...customProperties,
        });
      }
    };
  }, [componentName, isMonitoringEnabled, trackMount, trackUnmount, customProperties, analytics]);

  const measureRender = () => {
    if (!isMonitoringEnabled || !trackRender) return () => {};
    return monitor.measureRenderTime(componentName);
  };

  return { measureRender };
};

// Hook for performance debugging
export const usePerformanceDebugger = () => {
  const { isMonitoringEnabled, showPerformanceOverlay, togglePerformanceOverlay } = usePerformance();
  const monitor = usePerformanceMonitor();

  const logMetrics = () => {
    if (!isMonitoringEnabled) return;
    
    const metrics = monitor.getMetrics();
    console.log('📊 Current Performance Metrics:', metrics);
  };

  const detectMemoryLeaks = () => {
    if (!isMonitoringEnabled) return;
    
    monitor.detectMemoryLeaks();
  };

  return {
    isMonitoringEnabled,
    showPerformanceOverlay,
    togglePerformanceOverlay,
    logMetrics,
    detectMemoryLeaks,
  };
};