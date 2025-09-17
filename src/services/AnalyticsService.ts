import AsyncStorage from '@react-native-async-storage/async-storage';

interface AnalyticsEvent {
  id: string;
  event: string;
  properties: Record<string, any>;
  timestamp: Date;
  userId?: string;
}

interface UserSession {
  sessionId: string;
  startTime: Date;
  endTime?: Date;
  screenViews: string[];
  actions: string[];
}

class AnalyticsService {
  private static instance: AnalyticsService;
  private currentSession: UserSession | null = null;
  private events: AnalyticsEvent[] = [];

  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  async startSession(userId?: string): Promise<void> {
    this.currentSession = {
      sessionId: Date.now().toString(),
      startTime: new Date(),
      screenViews: [],
      actions: [],
    };

    await this.trackEvent('session_start', {
      sessionId: this.currentSession.sessionId,
      userId,
    });
  }

  async endSession(): Promise<void> {
    if (this.currentSession) {
      this.currentSession.endTime = new Date();
      
      await this.trackEvent('session_end', {
        sessionId: this.currentSession.sessionId,
        duration: this.currentSession.endTime.getTime() - this.currentSession.startTime.getTime(),
        screenViews: this.currentSession.screenViews.length,
        actions: this.currentSession.actions.length,
      });

      this.currentSession = null;
    }
  }

  async trackEvent(event: string, properties: Record<string, any> = {}): Promise<void> {
    const analyticsEvent: AnalyticsEvent = {
      id: Date.now().toString(),
      event,
      properties,
      timestamp: new Date(),
    };

    this.events.push(analyticsEvent);
    await this.saveEvents();
  }

  async trackScreenView(screenName: string): Promise<void> {
    if (this.currentSession) {
      this.currentSession.screenViews.push(screenName);
    }

    await this.trackEvent('screen_view', {
      screen: screenName,
      sessionId: this.currentSession?.sessionId,
    });
  }

  async trackVideoPlay(videoId: string, title: string): Promise<void> {
    await this.trackEvent('video_play', {
      videoId,
      title,
      timestamp: new Date().toISOString(),
    });
  }

  async trackVideoComplete(videoId: string, duration: number): Promise<void> {
    await this.trackEvent('video_complete', {
      videoId,
      duration,
      timestamp: new Date().toISOString(),
    });
  }

  async trackDownload(videoId: string, quality: string): Promise<void> {
    await this.trackEvent('video_download', {
      videoId,
      quality,
      timestamp: new Date().toISOString(),
    });
  }

  async trackShare(videoId: string, method: string): Promise<void> {
    await this.trackEvent('video_share', {
      videoId,
      method,
      timestamp: new Date().toISOString(),
    });
  }

  async trackSearch(query: string, results: number): Promise<void> {
    await this.trackEvent('search', {
      query,
      results,
      timestamp: new Date().toISOString(),
    });
  }

  private async saveEvents(): Promise<void> {
    try {
      await AsyncStorage.setItem('analytics_events', JSON.stringify(this.events));
    } catch (error) {
      console.error('Failed to save analytics events:', error);
    }
  }

  async getEvents(): Promise<AnalyticsEvent[]> {
    try {
      const stored = await AsyncStorage.getItem('analytics_events');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load analytics events:', error);
      return [];
    }
  }

  async clearEvents(): Promise<void> {
    this.events = [];
    await AsyncStorage.removeItem('analytics_events');
  }

  async getSessionStats(): Promise<any> {
    const events = await this.getEvents();
    const sessions = events.filter(e => e.event === 'session_start');
    const screenViews = events.filter(e => e.event === 'screen_view');
    const videoPlays = events.filter(e => e.event === 'video_play');

    return {
      totalSessions: sessions.length,
      totalScreenViews: screenViews.length,
      totalVideoPlays: videoPlays.length,
      averageSessionLength: this.calculateAverageSessionLength(events),
      mostViewedScreens: this.getMostViewedScreens(screenViews),
    };
  }

  private calculateAverageSessionLength(events: AnalyticsEvent[]): number {
    const sessionPairs = new Map();
    
    events.forEach(event => {
      if (event.event === 'session_start') {
        sessionPairs.set(event.properties.sessionId, { start: event.timestamp });
      } else if (event.event === 'session_end') {
        const session = sessionPairs.get(event.properties.sessionId);
        if (session) {
          session.end = event.timestamp;
        }
      }
    });

    const completeSessions = Array.from(sessionPairs.values()).filter(s => s.start && s.end);
    if (completeSessions.length === 0) return 0;

    const totalDuration = completeSessions.reduce((sum, session) => {
      return sum + (new Date(session.end).getTime() - new Date(session.start).getTime());
    }, 0);

    return totalDuration / completeSessions.length;
  }

  private getMostViewedScreens(screenViews: AnalyticsEvent[]): Array<{screen: string, count: number}> {
    const screenCounts = new Map();
    
    screenViews.forEach(event => {
      const screen = event.properties.screen;
      screenCounts.set(screen, (screenCounts.get(screen) || 0) + 1);
    });

    return Array.from(screenCounts.entries())
      .map(([screen, count]) => ({ screen, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }
}

export default AnalyticsService;