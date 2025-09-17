import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserPreference {
  genre: string;
  weight: number;
}

interface ContentItem {
  id: string;
  title: string;
  genre: string;
  rating: number;
  views: number;
}

class RecommendationService {
  private static instance: RecommendationService;

  static getInstance(): RecommendationService {
    if (!RecommendationService.instance) {
      RecommendationService.instance = new RecommendationService();
    }
    return RecommendationService.instance;
  }

  async updatePreferences(genre: string, action: 'view' | 'like' | 'share'): Promise<void> {
    const preferences = await this.getPreferences();
    const existing = preferences.find(p => p.genre === genre);
    
    const weight = action === 'view' ? 1 : action === 'like' ? 2 : 3;
    
    if (existing) {
      existing.weight += weight;
    } else {
      preferences.push({ genre, weight });
    }

    await AsyncStorage.setItem('user_preferences', JSON.stringify(preferences));
  }

  async getRecommendations(allContent: ContentItem[], limit: number = 10): Promise<ContentItem[]> {
    const preferences = await this.getPreferences();
    
    if (preferences.length === 0) {
      return allContent.slice(0, limit);
    }

    const scored = allContent.map(item => {
      const preference = preferences.find(p => p.genre === item.genre);
      const score = (preference?.weight || 0) * item.rating * Math.log(item.views + 1);
      return { ...item, score };
    });

    return scored
      .sort((a, b) => (b as any).score - (a as any).score)
      .slice(0, limit);
  }

  private async getPreferences(): Promise<UserPreference[]> {
    try {
      const stored = await AsyncStorage.getItem('user_preferences');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }
}

export default RecommendationService;