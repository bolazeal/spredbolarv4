import AsyncStorage from '@react-native-async-storage/async-storage';
import SubscriptionService from './SubscriptionService';

interface Ad {
  id: string;
  type: 'video' | 'banner' | 'interstitial';
  duration: number;
  skipAfter?: number;
  url: string;
}

class AdService {
  private static instance: AdService;

  static getInstance(): AdService {
    if (!AdService.instance) {
      AdService.instance = new AdService();
    }
    return AdService.instance;
  }

  async shouldShowAd(): Promise<boolean> {
    const hasSubscription = await SubscriptionService.getInstance().isActive();
    return !hasSubscription;
  }

  async getPrerollAd(): Promise<Ad | null> {
    const shouldShow = await this.shouldShowAd();
    if (!shouldShow) return null;

    return {
      id: 'preroll_1',
      type: 'video',
      duration: 15,
      skipAfter: 5,
      url: 'https://example.com/ad.mp4',
    };
  }

  async getBannerAd(): Promise<Ad | null> {
    const shouldShow = await this.shouldShowAd();
    if (!shouldShow) return null;

    return {
      id: 'banner_1',
      type: 'banner',
      duration: 0,
      url: 'https://example.com/banner.jpg',
    };
  }

  async trackAdView(adId: string): Promise<void> {
    const views = await this.getAdViews();
    views[adId] = (views[adId] || 0) + 1;
    await AsyncStorage.setItem('ad_views', JSON.stringify(views));
  }

  private async getAdViews(): Promise<Record<string, number>> {
    try {
      const stored = await AsyncStorage.getItem('ad_views');
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      return {};
    }
  }
}

export default AdService;