import AsyncStorage from '@react-native-async-storage/async-storage';

const WATCH_PROGRESS_KEY = 'WATCH_PROGRESS';

export interface WatchProgressItem {
  contentId: string;
  progress: number; // 0-100
  timestamp: number;
  duration?: number; // Total duration in seconds
  currentTime?: number; // Current playback time in seconds
}

export class WatchProgressManager {
  // Get all watch progress items
  static async getAllProgress(): Promise<WatchProgressItem[]> {
    try {
      const data = await AsyncStorage.getItem(WATCH_PROGRESS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting watch progress:', error);
      return [];
    }
  }

  // Get progress for a specific content item
  static async getProgress(contentId: string): Promise<WatchProgressItem | null> {
    try {
      const allProgress = await this.getAllProgress();
      return allProgress.find(item => item.contentId === contentId) || null;
    } catch (error) {
      console.error('Error getting progress for content:', error);
      return null;
    }
  }

  // Save or update progress for a content item
  static async saveProgress(
    contentId: string, 
    progress: number, 
    currentTime?: number, 
    duration?: number
  ): Promise<void> {
    try {
      const allProgress = await this.getAllProgress();
      const existingIndex = allProgress.findIndex(item => item.contentId === contentId);
      
      const progressItem: WatchProgressItem = {
        contentId,
        progress: Math.min(100, Math.max(0, progress)), // Clamp between 0-100
        timestamp: Date.now(),
        currentTime,
        duration,
      };

      if (existingIndex >= 0) {
        allProgress[existingIndex] = progressItem;
      } else {
        allProgress.push(progressItem);
      }

      // Sort by timestamp (most recent first)
      allProgress.sort((a, b) => b.timestamp - a.timestamp);

      // Keep only the most recent 50 items to prevent storage bloat
      const trimmedProgress = allProgress.slice(0, 50);

      await AsyncStorage.setItem(WATCH_PROGRESS_KEY, JSON.stringify(trimmedProgress));
    } catch (error) {
      console.error('Error saving watch progress:', error);
    }
  }

  // Remove progress for a content item (when finished watching)
  static async removeProgress(contentId: string): Promise<void> {
    try {
      const allProgress = await this.getAllProgress();
      const filteredProgress = allProgress.filter(item => item.contentId !== contentId);
      await AsyncStorage.setItem(WATCH_PROGRESS_KEY, JSON.stringify(filteredProgress));
    } catch (error) {
      console.error('Error removing watch progress:', error);
    }
  }

  // Get continue watching items (items with progress > 5% and < 95%)
  static async getContinueWatchingItems(): Promise<WatchProgressItem[]> {
    try {
      const allProgress = await this.getAllProgress();
      return allProgress
        .filter(item => item.progress > 5 && item.progress < 95) // Only partially watched content
        .sort((a, b) => b.timestamp - a.timestamp) // Most recent first
        .slice(0, 10); // Limit to 10 items
    } catch (error) {
      console.error('Error getting continue watching items:', error);
      return [];
    }
  }

  // Clear all watch progress (for testing or user preference)
  static async clearAllProgress(): Promise<void> {
    try {
      await AsyncStorage.removeItem(WATCH_PROGRESS_KEY);
    } catch (error) {
      console.error('Error clearing watch progress:', error);
    }
  }
}