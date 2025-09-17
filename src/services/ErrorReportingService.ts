import AsyncStorage from '@react-native-async-storage/async-storage';

interface ErrorReport {
  id: string;
  message: string;
  stack?: string;
  timestamp: Date;
  userId?: string;
  appVersion: string;
  platform: string;
}

class ErrorReportingService {
  private static instance: ErrorReportingService;

  static getInstance(): ErrorReportingService {
    if (!ErrorReportingService.instance) {
      ErrorReportingService.instance = new ErrorReportingService();
    }
    return ErrorReportingService.instance;
  }

  async reportError(error: Error, userId?: string): Promise<void> {
    const report: ErrorReport = {
      id: Date.now().toString(),
      message: error.message,
      stack: error.stack,
      timestamp: new Date(),
      userId,
      appVersion: '1.0.0',
      platform: 'react-native',
    };

    const reports = await this.getReports();
    reports.push(report);
    
    // Keep only last 50 reports
    if (reports.length > 50) {
      reports.splice(0, reports.length - 50);
    }

    await AsyncStorage.setItem('error_reports', JSON.stringify(reports));
    console.error('Error reported:', report);
  }

  async getReports(): Promise<ErrorReport[]> {
    try {
      const stored = await AsyncStorage.getItem('error_reports');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  async clearReports(): Promise<void> {
    await AsyncStorage.removeItem('error_reports');
  }

  setupGlobalErrorHandler(): void {
    try {
      // Check if ErrorUtils is available (React Native specific)
      if (typeof ErrorUtils !== 'undefined') {
        const originalHandler = ErrorUtils.getGlobalHandler();
        
        ErrorUtils.setGlobalHandler((error, isFatal) => {
          this.reportError(error);
          originalHandler(error, isFatal);
        });
      } else {
        console.warn('ErrorUtils not available - global error handler not set');
      }
    } catch (error) {
      console.warn('Failed to setup global error handler:', error);
    }
  }
}

export default ErrorReportingService;