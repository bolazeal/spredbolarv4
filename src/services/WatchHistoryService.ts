import { getDataJson, storeDataJson } from '../helpers/api/Asyncstorage';

interface WatchHistoryItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  watchedAt: number;
  progress: number;
  duration: string;
  genre: string;
  rating?: number;
  resumeTime?: number;
}

interface FavoriteItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  addedAt: number;
  genre: string;
  rating?: number;
  duration: string;
  category: 'movies' | 'series' | 'documentaries' | 'all';
  type: string;
}

class WatchHistoryService {
  private static instance: WatchHistoryService;

  static getInstance(): WatchHistoryService {
    if (!WatchHistoryService.instance) {
      WatchHistoryService.instance = new WatchHistoryService();
    }
    return WatchHistoryService.instance;
  }

  // Watch History Methods
  async addToHistory(item: Omit<WatchHistoryItem, 'watchedAt'>) {
    try {
      const history = await this.getWatchHistory();
      const existingIndex = history.findIndex(h => h.id === item.id);
      
      const historyItem: WatchHistoryItem = {
        ...item,
        watchedAt: Date.now(),
      };

      if (existingIndex >= 0) {
        // Update existing item
        history[existingIndex] = historyItem;
      } else {
        // Add new item to beginning
        history.unshift(historyItem);
      }

      // Keep only last 100 items
      const trimmedHistory = history.slice(0, 100);
      await storeDataJson('WatchHistory', trimmedHistory);
      
      return trimmedHistory;
    } catch (error) {
      console.log('Error adding to watch history:', error);
      return [];
    }
  }

  async getWatchHistory(): Promise<WatchHistoryItem[]> {
    try {
      const history = await getDataJson('WatchHistory');
      return history || [];
    } catch (error) {
      console.log('Error getting watch history:', error);
      return [];
    }
  }

  async updateProgress(id: string, progress: number, resumeTime?: number) {
    try {
      const history = await this.getWatchHistory();
      const itemIndex = history.findIndex(h => h.id === id);
      
      if (itemIndex >= 0) {
        history[itemIndex].progress = progress;
        history[itemIndex].watchedAt = Date.now();
        if (resumeTime !== undefined) {
          history[itemIndex].resumeTime = resumeTime;
        }
        
        await storeDataJson('WatchHistory', history);
      }
    } catch (error) {
      console.log('Error updating progress:', error);
    }
  }

  async removeFromHistory(id: string) {
    try {
      const history = await this.getWatchHistory();
      const filtered = history.filter(h => h.id !== id);
      await storeDataJson('WatchHistory', filtered);
      return filtered;
    } catch (error) {
      console.log('Error removing from history:', error);
      return [];
    }
  }

  async clearHistory() {
    try {
      await storeDataJson('WatchHistory', []);
    } catch (error) {
      console.log('Error clearing history:', error);
    }
  }

  async getWatchStats() {
    try {
      const history = await this.getWatchHistory();
      const totalWatched = history.length;
      const completedCount = history.filter(item => item.progress >= 90).length;
      const inProgressCount = history.filter(item => item.progress < 90 && item.progress > 0).length;
      
      // Calculate total watch time (approximate)
      const totalMinutes = history.reduce((total, item) => {
        const duration = item.duration;
        const minutes = this.parseDuration(duration);
        return total + (minutes * (item.progress / 100));
      }, 0);

      return {
        totalWatched,
        completedCount,
        inProgressCount,
        totalWatchTime: Math.round(totalMinutes),
      };
    } catch (error) {
      console.log('Error getting watch stats:', error);
      return {
        totalWatched: 0,
        completedCount: 0,
        inProgressCount: 0,
        totalWatchTime: 0,
      };
    }
  }

  // Favorites Methods
  async addToFavorites(item: Omit<FavoriteItem, 'addedAt'>) {
    try {
      const favorites = await this.getFavorites();
      const exists = favorites.find(f => f.id === item.id);
      
      if (!exists) {
        const favoriteItem: FavoriteItem = {
          ...item,
          addedAt: Date.now(),
        };
        
        favorites.unshift(favoriteItem);
        await storeDataJson('Favorites', favorites);
      }
      
      return favorites;
    } catch (error) {
      console.log('Error adding to favorites:', error);
      return [];
    }
  }

  async getFavorites(): Promise<FavoriteItem[]> {
    try {
      const favorites = await getDataJson('Favorites');
      return favorites || [];
    } catch (error) {
      console.log('Error getting favorites:', error);
      return [];
    }
  }

  async removeFromFavorites(id: string) {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter(f => f.id !== id);
      await storeDataJson('Favorites', filtered);
      return filtered;
    } catch (error) {
      console.log('Error removing from favorites:', error);
      return [];
    }
  }

  async isFavorite(id: string): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(f => f.id === id);
    } catch (error) {
      console.log('Error checking favorite status:', error);
      return false;
    }
  }

  async clearFavorites() {
    try {
      await storeDataJson('Favorites', []);
    } catch (error) {
      console.log('Error clearing favorites:', error);
    }
  }

  async getFavoritesByCategory(category: 'movies' | 'series' | 'documentaries' | 'all') {
    try {
      const favorites = await this.getFavorites();
      if (category === 'all') {
        return favorites;
      }
      return favorites.filter(f => f.category === category);
    } catch (error) {
      console.log('Error getting favorites by category:', error);
      return [];
    }
  }

  // Continue Watching Methods
  async getContinueWatching(): Promise<WatchHistoryItem[]> {
    try {
      const history = await this.getWatchHistory();
      // Return items with progress between 5% and 90%
      return history
        .filter(item => item.progress >= 5 && item.progress < 90)
        .slice(0, 10); // Limit to 10 items
    } catch (error) {
      console.log('Error getting continue watching:', error);
      return [];
    }
  }

  // Utility Methods
  private parseDuration(duration: string): number {
    // Parse duration strings like "2h 15m", "1h 30m", "45m"
    const hourMatch = duration.match(/(\d+)h/);
    const minuteMatch = duration.match(/(\d+)m/);
    
    const hours = hourMatch ? parseInt(hourMatch[1]) : 0;
    const minutes = minuteMatch ? parseInt(minuteMatch[1]) : 0;
    
    return hours * 60 + minutes;
  }

  // Recently Watched (last 7 days)
  async getRecentlyWatched(): Promise<WatchHistoryItem[]> {
    try {
      const history = await this.getWatchHistory();
      const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      
      return history
        .filter(item => item.watchedAt > sevenDaysAgo)
        .slice(0, 20);
    } catch (error) {
      console.log('Error getting recently watched:', error);
      return [];
    }
  }

  // Get viewing patterns for recommendations
  async getViewingPatterns() {
    try {
      const history = await this.getWatchHistory();
      const favorites = await this.getFavorites();
      
      // Count genres
      const genreCounts: { [key: string]: number } = {};
      
      [...history, ...favorites].forEach(item => {
        const genre = item.genre;
        genreCounts[genre] = (genreCounts[genre] || 0) + 1;
      });
      
      // Sort by count
      const sortedGenres = Object.entries(genreCounts)
        .sort(([,a], [,b]) => b - a)
        .map(([genre]) => genre);
      
      return {
        favoriteGenres: sortedGenres.slice(0, 5),
        totalItems: history.length + favorites.length,
        watchingFrequency: this.calculateWatchingFrequency(history),
      };
    } catch (error) {
      console.log('Error getting viewing patterns:', error);
      return {
        favoriteGenres: [],
        totalItems: 0,
        watchingFrequency: 'low',
      };
    }
  }

  private calculateWatchingFrequency(history: WatchHistoryItem[]): 'low' | 'medium' | 'high' {
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    const recentItems = history.filter(item => item.watchedAt > thirtyDaysAgo);
    
    if (recentItems.length >= 20) return 'high';
    if (recentItems.length >= 10) return 'medium';
    return 'low';
  }
}

export default WatchHistoryService;