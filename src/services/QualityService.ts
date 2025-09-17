import { useNetworkStatus } from '../hooks/useNetworkStatus';
import SubscriptionService from './SubscriptionService';

interface QualityOption {
  label: string;
  value: string;
  bitrate: number;
  requiresPremium: boolean;
}

class QualityService {
  private static instance: QualityService;

  static getInstance(): QualityService {
    if (!QualityService.instance) {
      QualityService.instance = new QualityService();
    }
    return QualityService.instance;
  }

  getAvailableQualities(): QualityOption[] {
    return [
      { label: '480p', value: '480p', bitrate: 1000, requiresPremium: false },
      { label: '720p HD', value: '720p', bitrate: 2500, requiresPremium: true },
      { label: '1080p HD', value: '1080p', bitrate: 5000, requiresPremium: true },
      { label: '4K Ultra', value: '4k', bitrate: 15000, requiresPremium: true },
    ];
  }

  async getRecommendedQuality(connectionType: string): Promise<string> {
    const isActive = await SubscriptionService.getInstance().isActive();
    
    if (!isActive) return '480p';

    switch (connectionType) {
      case 'wifi':
        return '1080p';
      case 'cellular':
        return '720p';
      default:
        return '480p';
    }
  }

  async canPlayQuality(quality: string): Promise<boolean> {
    const qualities = this.getAvailableQualities();
    const selected = qualities.find(q => q.value === quality);
    
    if (!selected) return false;
    if (!selected.requiresPremium) return true;
    
    return await SubscriptionService.getInstance().isActive();
  }
}

export default QualityService;