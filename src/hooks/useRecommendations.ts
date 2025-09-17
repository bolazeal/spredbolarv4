import { useState, useEffect, useCallback } from 'react';
import { getDataJson, storeDataJson } from '../helpers/api/Asyncstorage';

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

interface ViewingHistory {
  contentId: string;
  timestamp: number;
  watchDuration: number;
  completed: boolean;
  rating?: number; // 1-5 stars
}

interface UserPreferences {
  favoriteCategories: string[];
  favoriteContentTypes: string[];
  viewingPatterns: {
    preferredTimeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
    averageSessionDuration: number;
    preferredGenres: string[];
  };
}

export const useRecommendations = (
  allContent: ContentItem[],
  categories: any[],
  contentTypes: any[]
) => {
  const [recommendedContent, setRecommendedContent] = useState<ContentItem[]>([]);
  const [viewingHistory, setViewingHistory] = useState<ViewingHistory[]>([]);
  const [userPreferences, setUserPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);

  // Safe data retrieval helper
  const getSafeArrayData = async (key: string): Promise<any[]> => {
    try {
      const data = await getDataJson(key);
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.warn(`Failed to get ${key}:`, error);
      return [];
    }
  };

  // Load viewing history and user preferences
  const loadUserData = useCallback(async () => {
    try {
      setLoading(true);
      const [history, preferences] = await Promise.all([
        getSafeArrayData('viewingHistory'),
        getDataJson('userPreferences')
      ]);
      
      setViewingHistory(history);
      setUserPreferences(preferences || null);
    } catch (error) {
      console.error('Error loading user data for recommendations:', error);
      setViewingHistory([]);
      setUserPreferences(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Generate recommendations based on viewing history and preferences
  const generateRecommendations = useCallback(() => {
    if (!allContent?.length || loading) return;

    const recommendations: ContentItem[] = [];
    const safeViewingHistory = viewingHistory || [];
    const viewedContentIds = new Set(safeViewingHistory.map(h => h.contentId));
    const availableContent = allContent.filter(item => !viewedContentIds.has(item._ID));

    // Algorithm 1: Content-based filtering (similar categories)
    if (safeViewingHistory.length > 0) {
      const viewedCategories = safeViewingHistory
        .map(h => {
          const content = allContent.find(c => c._ID === h.contentId);
          return content?.categoryId;
        })
        .filter(Boolean);

      const categoryPreferences = viewedCategories.reduce((acc: any, categoryId) => {
        acc[categoryId!] = (acc[categoryId!] || 0) + 1;
        return acc;
      }, {});

      // Get content from most watched categories
      Object.entries(categoryPreferences)
        .sort(([,a], [,b]) => (b as number) - (a as number))
        .slice(0, 3) // Top 3 categories
        .forEach(([categoryId]) => {
          const categoryContent = availableContent
            .filter(item => item.categoryId === categoryId)
            .slice(0, 5);
          recommendations.push(...categoryContent);
        });
    }

    // Algorithm 2: Collaborative filtering (popular content)
    const popularContent = availableContent
      .sort(() => Math.random() - 0.5) // Randomize for demo (in real app, use popularity metrics)
      .slice(0, 10);
    
    recommendations.push(...popularContent);

    // Algorithm 3: Content type preferences
    if (userPreferences?.favoriteContentTypes?.length) {
      userPreferences.favoriteContentTypes.forEach(contentTypeId => {
        const typeContent = availableContent
          .filter(item => item.contentTypeId === contentTypeId)
          .slice(0, 5);
        recommendations.push(...typeContent);
      });
    }

    // Algorithm 4: Recently added content
    const recentContent = availableContent
      .slice(-10) // Assuming newer content is at the end
      .reverse();
    recommendations.push(...recentContent);

    // Remove duplicates and limit to 20 recommendations
    const uniqueRecommendations = Array.from(
      new Map(recommendations.map(item => [item._ID, item])).values()
    ).slice(0, 20);

    setRecommendedContent(uniqueRecommendations);
  }, [allContent, viewingHistory, userPreferences, loading]);

  // Record viewing history
  const recordViewing = useCallback(async (
    contentId: string,
    watchDuration: number,
    totalDuration: number,
    rating?: number
  ) => {
    try {
      const completed = watchDuration / totalDuration >= 0.8; // 80% watched = completed
      
      const newHistory: ViewingHistory = {
        contentId,
        timestamp: Date.now(),
        watchDuration,
        completed,
        rating
      };

      const updatedHistory = [
        newHistory,
        ...(Array.isArray(viewingHistory) ? viewingHistory : []).filter(h => h.contentId !== contentId) // Remove old entries for same content
      ].slice(0, 100); // Keep last 100 entries

      setViewingHistory(updatedHistory);
      await storeDataJson('viewingHistory', updatedHistory);

      // Update user preferences based on this viewing
      await updateUserPreferences(contentId, completed, rating);
      
    } catch (error) {
      console.error('Error recording viewing history:', error);
    }
  }, [viewingHistory]);

  // Update user preferences based on viewing patterns
  const updateUserPreferences = useCallback(async (
    contentId: string,
    completed: boolean,
    rating?: number
  ) => {
    try {
      const content = allContent.find(c => c._ID === contentId);
      if (!content) return;

      const currentPrefs = userPreferences || {
        favoriteCategories: [],
        favoriteContentTypes: [],
        viewingPatterns: {
          preferredTimeOfDay: 'evening',
          averageSessionDuration: 0,
          preferredGenres: []
        }
      };

      // Update favorite categories
      if (completed && content.categoryId) {
        const categoryIndex = currentPrefs.favoriteCategories.indexOf(content.categoryId);
        if (categoryIndex === -1) {
          currentPrefs.favoriteCategories.push(content.categoryId);
        }
        // Move to front if already exists (increase preference)
        else {
          currentPrefs.favoriteCategories.splice(categoryIndex, 1);
          currentPrefs.favoriteCategories.unshift(content.categoryId);
        }
        // Keep only top 10 categories
        currentPrefs.favoriteCategories = currentPrefs.favoriteCategories.slice(0, 10);
      }

      // Update favorite content types
      if (completed && content.contentTypeId) {
        const typeIndex = currentPrefs.favoriteContentTypes.indexOf(content.contentTypeId);
        if (typeIndex === -1) {
          currentPrefs.favoriteContentTypes.push(content.contentTypeId);
        } else {
          currentPrefs.favoriteContentTypes.splice(typeIndex, 1);
          currentPrefs.favoriteContentTypes.unshift(content.contentTypeId);
        }
        currentPrefs.favoriteContentTypes = currentPrefs.favoriteContentTypes.slice(0, 5);
      }

      // Update viewing patterns
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) currentPrefs.viewingPatterns.preferredTimeOfDay = 'morning';
      else if (hour >= 12 && hour < 18) currentPrefs.viewingPatterns.preferredTimeOfDay = 'afternoon';
      else if (hour >= 18 && hour < 22) currentPrefs.viewingPatterns.preferredTimeOfDay = 'evening';
      else currentPrefs.viewingPatterns.preferredTimeOfDay = 'night';

      setUserPreferences(currentPrefs);
      await storeDataJson('userPreferences', currentPrefs);
      
    } catch (error) {
      console.error('Error updating user preferences:', error);
    }
  }, [allContent, userPreferences]);

  // Clear recommendations (for testing)
  const clearRecommendations = useCallback(async () => {
    try {
      await storeDataJson('viewingHistory', []);
      await storeDataJson('userPreferences', null);
      setViewingHistory([]);
      setUserPreferences(null);
      setRecommendedContent([]);
    } catch (error) {
      console.error('Error clearing recommendations:', error);
    }
  }, []);

  // Load data on mount
  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  // Generate recommendations when data changes
  useEffect(() => {
    generateRecommendations();
  }, [generateRecommendations]);

  return {
    recommendedContent,
    viewingHistory,
    userPreferences,
    loading,
    recordViewing,
    clearRecommendations,
    refreshRecommendations: generateRecommendations,
  };
};