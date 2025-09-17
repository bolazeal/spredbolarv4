import AnalyticsService from '../services/AnalyticsService';
import OfflineService from '../services/OfflineService';
import PushNotificationService from '../services/PushNotificationService';
import ContentModerationService from '../services/ContentModerationService';
import CacheService from '../services/CacheService';
import BackupService from '../services/BackupService';
import UpdateService from '../services/UpdateService';

class AppInitializer {
  static async initialize(): Promise<void> {
    try {
      console.log('Initializing app services...');
      
      // Initialize services with individual error handling
      const initPromises = [];
      
      try {
        initPromises.push(AnalyticsService.getInstance().startSession());
      } catch (error) {
        console.warn('Failed to initialize AnalyticsService:', error);
      }
      
      try {
        initPromises.push(OfflineService.getInstance().initialize());
      } catch (error) {
        console.warn('Failed to initialize OfflineService:', error);
      }
      
      try {
        initPromises.push(PushNotificationService.getInstance().initialize());
      } catch (error) {
        console.warn('Failed to initialize PushNotificationService:', error);
      }
      
      try {
        initPromises.push(ContentModerationService.getInstance().initialize());
      } catch (error) {
        console.warn('Failed to initialize ContentModerationService:', error);
      }

      // Wait for all successful initializations
      if (initPromises.length > 0) {
        await Promise.allSettled(initPromises);
      }

      // Clear expired cache
      try {
        CacheService.getInstance().clearExpired();
      } catch (error) {
        console.warn('Failed to clear cache:', error);
      }
      
      // Check for app updates
      try {
        const update = await UpdateService.getInstance().checkForUpdates();
        if (update && !await UpdateService.getInstance().isUpdateSkipped(update.version)) {
          console.log('Update available:', update.version);
        }
      } catch (error) {
        console.warn('Failed to check for updates:', error);
      }

      console.log('App services initialization completed');
    } catch (error) {
      console.error('Critical error during app initialization:', error);
      // Don't throw - allow app to continue
    }
  }

  static async cleanup(): Promise<void> {
    try {
      // Safely cleanup services
      if (AnalyticsService && typeof AnalyticsService.getInstance === 'function') {
        await AnalyticsService.getInstance().endSession();
      }
      
      if (BackupService && typeof BackupService.getInstance === 'function') {
        await BackupService.getInstance().createBackup();
      }
      
      console.log('App cleanup completed');
    } catch (error) {
      console.error('Failed to cleanup app:', error);
    }
  }
}

export default AppInitializer;