import { useState, useEffect, useCallback } from 'react';
import { WatchProgressManager } from '../helpers/watchProgress';

interface ContentItem {
  _ID: string;
  name: string;
  title: string;
  thumbnailUrl: string;
  backgroundImageUrl?: string;
  description?: string;
  duration?: string;
  categoryId?: string;
  contentTypeId?: string;
  watchProgress?: number;
}

interface ContinueWatchingItem extends ContentItem {
  watchProgress: number;
  lastWatched: number;
  resumeTime?: number;
}

export const useContinueWatching = (allContent: ContentItem[]) => {
  const [continueWatchingItems, setContinueWatchingItems] = useState<ContinueWatchingItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadContinueWatching = useCallback(async () => {
    try {
      setLoading(true);
      const progressItems = await WatchProgressManager.getContinueWatchingItems();
      
      // Match progress items with content data
      const continueWatchingData: ContinueWatchingItem[] = [];
      
      for (const progressItem of progressItems) {
        const contentItem = allContent.find(item => item._ID === progressItem.contentId);
        if (contentItem) {
          continueWatchingData.push({
            ...contentItem,
            watchProgress: progressItem.progress,
            lastWatched: progressItem.timestamp,
            resumeTime: progressItem.currentTime,
          });
        }
      }
      
      setContinueWatchingItems(continueWatchingData);
    } catch (error) {
      console.error('Error loading continue watching items:', error);
      setContinueWatchingItems([]);
    } finally {
      setLoading(false);
    }
  }, [allContent]);

  const saveWatchProgress = useCallback(async (
    contentId: string, 
    progress: number, 
    currentTime?: number, 
    duration?: number
  ) => {
    try {
      await WatchProgressManager.saveProgress(contentId, progress, currentTime, duration);
      // Reload continue watching items after saving progress
      await loadContinueWatching();
    } catch (error) {
      console.error('Error saving watch progress:', error);
    }
  }, [loadContinueWatching]);

  const removeFromContinueWatching = useCallback(async (contentId: string) => {
    try {
      await WatchProgressManager.removeProgress(contentId);
      await loadContinueWatching();
    } catch (error) {
      console.error('Error removing from continue watching:', error);
    }
  }, [loadContinueWatching]);

  const addMockProgress = useCallback(async () => {
    // Add some mock progress for demo purposes
    if (allContent.length > 0) {
      const mockProgressData = [
        { progress: 25, contentIndex: 0 },
        { progress: 60, contentIndex: 1 },
        { progress: 80, contentIndex: 2 },
      ];

      for (const mock of mockProgressData) {
        if (allContent[mock.contentIndex]) {
          const content = allContent[mock.contentIndex];
          await WatchProgressManager.saveProgress(
            content._ID,
            mock.progress,
            mock.progress * 0.6, // Mock current time
            60 // Mock duration in minutes
          );
        }
      }
      
      await loadContinueWatching();
    }
  }, [allContent, loadContinueWatching]);

  useEffect(() => {
    if (allContent.length > 0) {
      loadContinueWatching();
    }
  }, [allContent, loadContinueWatching]);

  return {
    continueWatchingItems,
    loading,
    saveWatchProgress,
    removeFromContinueWatching,
    refreshContinueWatching: loadContinueWatching,
    addMockProgress, // For demo purposes
  };
};