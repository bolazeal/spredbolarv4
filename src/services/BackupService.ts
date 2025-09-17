import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserService } from './user/UserService';
import WatchHistoryService from './WatchHistoryService';

interface BackupData {
  timestamp: Date;
  user: any;
  watchHistory: any[];
  favorites: any[];
  settings: any;
}

class BackupService {
  private static instance: BackupService;

  static getInstance(): BackupService {
    if (!BackupService.instance) {
      BackupService.instance = new BackupService();
    }
    return BackupService.instance;
  }

  async createBackup(): Promise<string> {
    const user = await UserService.getInstance().getCurrentUser();
    const watchHistory = await WatchHistoryService.getInstance().getHistory();
    const favorites = await WatchHistoryService.getInstance().getFavorites();
    const settings = await AsyncStorage.getItem('app_settings');

    const backup: BackupData = {
      timestamp: new Date(),
      user,
      watchHistory,
      favorites,
      settings: settings ? JSON.parse(settings) : {},
    };

    const backupString = JSON.stringify(backup);
    await AsyncStorage.setItem('latest_backup', backupString);
    return backupString;
  }

  async restoreBackup(backupString: string): Promise<boolean> {
    try {
      const backup: BackupData = JSON.parse(backupString);
      
      if (backup.user) {
        await UserService.getInstance().updateProfile(backup.user);
      }
      
      if (backup.watchHistory) {
        for (const item of backup.watchHistory) {
          await WatchHistoryService.getInstance().addToHistory(item);
        }
      }
      
      if (backup.favorites) {
        for (const item of backup.favorites) {
          await WatchHistoryService.getInstance().addToFavorites(item);
        }
      }
      
      if (backup.settings) {
        await AsyncStorage.setItem('app_settings', JSON.stringify(backup.settings));
      }

      return true;
    } catch (error) {
      console.error('Backup restore failed:', error);
      return false;
    }
  }

  async getLastBackup(): Promise<BackupData | null> {
    try {
      const stored = await AsyncStorage.getItem('latest_backup');
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      return null;
    }
  }
}

export default BackupService;