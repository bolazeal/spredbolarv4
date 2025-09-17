import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
  platform: string;
  version: string;
}

interface UserProperties {
  userId: string;
  deviceId: string;
  platform: string;
  appVersion: string;
  osVersion: string;
  deviceModel: string;
  locale: string;
  timezone: string;
}

interface ScreenViewEvent {
  screenName: string;
  screenClass: string;
  previousScreen?: string;
  duration?: number;
  timestamp: number;
}

interface ErrorEvent {
  message: string;
  stack?: string;
  fatal: boolean;
  timestamp: number;
  screen?: string;
  userId?: string;
}

class AnalyticsManager {
  private static instance: AnalyticsManager;
  private events: AnalyticsEvent[] = [];
  private screenViews: ScreenViewEvent[] = [];
  private errors: ErrorEvent[] = [];
  private userProperties: UserProperties | null = null;
  private sessionId: string;
  private isEnabled = true;
  private batchSize = 50;
  private flushInterval = 30000; // 30 seconds
  private flushTimer?: NodeJS.Timeout;

  private constructor() {
    this.sessionId = this.generateSessionId();
    this.startFlushTimer();
  }

  static getInstance(): AnalyticsManager {
    if (!AnalyticsManager.instance) {
      AnalyticsManager.instance = new AnalyticsManager();
    }
    return AnalyticsManager.instance;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateDeviceId(): string {
    return `device_${Math.random().toString(36).substr(2, 16)}`;
  }

  async initialize(userId?: string): Promise<void> {
    try {
      const deviceId = await AsyncStorage.getItem('deviceId') || this.generateDeviceId();
      
      if (!await AsyncStorage.getItem('deviceId')) {
        await AsyncStorage.setItem('deviceId', deviceId);
      }

      this.userProperties = {
        userId: userId || deviceId,
        deviceId,
        platform: Platform.OS,
        appVersion: '1.0.0', // Would get from package.json
        osVersion: Platform.Version.toString(),
        deviceModel: '', // Would get from device info
        locale: 'en-US', // Would get from device
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      // Track app start
      this.trackEvent('app_start', {
        first_time: !userId,
        platform: Platform.OS,
      });

    } catch (error) {
      console.error('Failed to initialize analytics:', error);
    }
  }

  setUserId(userId: string): void {
    if (this.userProperties) {
      this.userProperties.userId = userId;
    }
  }

  setUserProperties(properties: Partial<UserProperties>): void {
    if (this.userProperties) {
      this.userProperties = { ...this.userProperties, ...properties };
    }
  }

  enable(): void {
    this.isEnabled = true;
  }

  disable(): void {
    this.isEnabled = false;
  }

  trackEvent(name: string, properties?: Record<string, any>): void {
    if (!this.isEnabled) return;

    const event: AnalyticsEvent = {
      name,
      properties,
      timestamp: Date.now(),
      userId: this.userProperties?.userId,
      sessionId: this.sessionId,
      platform: Platform.OS,
      version: this.userProperties?.appVersion || '1.0.0',
    };

    this.events.push(event);

    if (this.events.length >= this.batchSize) {
      this.flushEvents();
    }

    // Log in development
    if (__DEV__) {
      console.log(`[Analytics] ${name}:`, properties);
    }
  }

  trackScreen(screenName: string, screenClass?: string, properties?: Record<string, any>): void {
    const now = Date.now();
    
    // Calculate duration from previous screen
    const lastScreen = this.screenViews[this.screenViews.length - 1];
    if (lastScreen) {
      lastScreen.duration = now - lastScreen.timestamp;
    }

    const screenView: ScreenViewEvent = {
      screenName,
      screenClass: screenClass || screenName,
      previousScreen: lastScreen?.screenName,
      timestamp: now,
    };

    this.screenViews.push(screenView);

    this.trackEvent('screen_view', {
      screen_name: screenName,
      screen_class: screenClass || screenName,
      previous_screen: lastScreen?.screenName,
      ...properties,
    });
  }

  trackError(error: Error, fatal: boolean = false, context?: Record<string, any>): void {
    const errorEvent: ErrorEvent = {
      message: error.message,
      stack: error.stack,
      fatal,
      timestamp: Date.now(),
      ...context,
    };

    this.errors.push(errorEvent);

    this.trackEvent('error', {
      message: error.message,
      fatal,
      stack: error.stack,
      ...context,
    });

    if (fatal) {
      this.flushEvents(); // Flush immediately for fatal errors
    }
  }

  trackTiming(name: string, duration: number, properties?: Record<string, any>): void {
    this.trackEvent('timing', {
      timing_name: name,
      duration,
      ...properties,
    });
  }

  trackUserAction(action: string, properties?: Record<string, any>): void {
    this.trackEvent('user_action', {
      action,
      ...properties,
    });
  }

  trackVideoEvent(event: string, videoId: string, properties?: Record<string, any>): void {
    this.trackEvent('video_event', {
      event_type: event,
      video_id: videoId,
      ...properties,
    });
  }

  trackSearch(query: string, resultCount?: number, properties?: Record<string, any>): void {
    this.trackEvent('search', {
      search_query: query,
      result_count: resultCount,
      ...properties,
    });
  }

  trackPurchase(productId: string, value: number, currency: string = 'USD', properties?: Record<string, any>): void {
    this.trackEvent('purchase', {
      product_id: productId,
      value,
      currency,
      ...properties,
    });
  }

  private startFlushTimer(): void {
    this.flushTimer = setInterval(() => {
      this.flushEvents();
    }, this.flushInterval);
  }

  private async flushEvents(): Promise<void> {
    if (!this.isEnabled || this.events.length === 0) return;

    const eventsToSend = [...this.events];
    const screenViewsToSend = [...this.screenViews];
    const errorsToSend = [...this.errors];

    // Clear local arrays
    this.events = [];
    this.screenViews = [];
    this.errors = [];

    try {
      await this.sendToAnalytics(eventsToSend, screenViewsToSend, errorsToSend);
    } catch (error) {
      console.error('Failed to send analytics:', error);
      
      // Re-add events to queue if sending fails
      this.events.unshift(...eventsToSend);
      this.screenViews.unshift(...screenViewsToSend);
      this.errors.unshift(...errorsToSend);
    }
  }

  private async sendToAnalytics(
    events: AnalyticsEvent[],
    screenViews: ScreenViewEvent[],
    errors: ErrorEvent[]
  ): Promise<void> {
    const payload = {
      events,
      screenViews,
      errors,
      userProperties: this.userProperties,
      sessionId: this.sessionId,
      timestamp: Date.now(),
    };

    // In a real app, this would send to your analytics backend
    if (__DEV__) {
      console.log('📊 Analytics payload:', JSON.stringify(payload, null, 2));
    }

    // Example of sending to a mock endpoint
    try {
      await fetch('https://api.yourapp.com/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      // In production, you might want to retry or store locally
      if (__DEV__) {
        console.warn('Analytics endpoint not configured:', error);
      }
    }
  }

  getSessionStats(): {
    eventsCount: number;
    screenViewsCount: number;
    errorsCount: number;
    sessionId: string;
  } {
    return {
      eventsCount: this.events.length,
      screenViewsCount: this.screenViews.length,
      errorsCount: this.errors.length,
      sessionId: this.sessionId,
    };
  }

  async reset(): Promise<void> {
    this.events = [];
    this.screenViews = [];
    this.errors = [];
    this.sessionId = this.generateSessionId();
    
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }
    
    this.startFlushTimer();
  }

  destroy(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }
    this.flushEvents();
  }
}

// Hook for easy usage
export const useAnalytics = () => {
  return AnalyticsManager.getInstance();
};

// Higher-order component for screen tracking
export const withScreenTracking = <P extends { route?: any; navigation?: any }>(
  Component: React.ComponentType<P>,
  screenName?: string
) => {
  return (props: P) => {
    const analytics = useAnalytics();
    
    React.useEffect(() => {
      const name = screenName || props.route?.name || Component.displayName || Component.name;
      analytics.trackScreen(name);
    }, []);

    return React.createElement(Component, props);
  };
};

export default AnalyticsManager;