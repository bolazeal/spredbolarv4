import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CreatorStats {
  uploadedVideos: number;
  subscribersCount: number;
  totalViews: number;
  totalDownloads: number;
  offlineShares: number;
  totalRevenue: number;
  monthlyRevenue: number;
  videoStats: VideoStat[];
}

export interface VideoStat {
  id: string;
  title: string;
  uploadDate: string;
  views: number;
  downloads: number;
  shares: number;
  revenue: number;
  watchTime: number; // in minutes
}

class CreatorService {
  private static instance: CreatorService;
  private readonly STORAGE_KEY = 'creator_stats';

  static getInstance(): CreatorService {
    if (!CreatorService.instance) {
      CreatorService.instance = new CreatorService();
    }
    return CreatorService.instance;
  }

  async getCreatorStats(): Promise<CreatorStats> {
    try {
      const stored = await AsyncStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      return this.createEmptyStats();
    } catch (error) {
      return this.createEmptyStats();
    }
  }

  private createEmptyStats(): CreatorStats {
    return {
      uploadedVideos: 0,
      subscribersCount: 0,
      totalViews: 0,
      totalDownloads: 0,
      offlineShares: 0,
      totalRevenue: 0,
      monthlyRevenue: 0,
      videoStats: []
    };
  }

  async trackVideoUpload(videoData: Partial<VideoStat>): Promise<void> {
    const stats = await this.getCreatorStats();
    const newVideo: VideoStat = {
      id: Date.now().toString(),
      title: videoData.title || 'Untitled Video',
      uploadDate: new Date().toISOString().split('T')[0],
      views: 0,
      downloads: 0,
      shares: 0,
      revenue: 0,
      watchTime: 0
    };

    stats.videoStats.unshift(newVideo);
    stats.uploadedVideos = stats.videoStats.length;
    await this.saveStats(stats);
  }

  async trackVideoDownload(videoId: string): Promise<void> {
    const stats = await this.getCreatorStats();
    const video = stats.videoStats.find(v => v.id === videoId);
    if (video) {
      video.downloads += 1;
      video.revenue += 10; // 10 tokens per download
      stats.totalDownloads += 1;
      stats.totalRevenue += 10;
      await this.saveStats(stats);
    }
  }

  async trackOfflineShare(videoId: string): Promise<void> {
    const stats = await this.getCreatorStats();
    const video = stats.videoStats.find(v => v.id === videoId);
    if (video) {
      video.shares += 1;
      video.revenue += 5; // 5 tokens per share
      stats.offlineShares += 1;
      stats.totalRevenue += 5;
      await this.saveStats(stats);
    }
  }

  async trackVideoView(videoId: string, watchTimeMinutes: number): Promise<void> {
    const stats = await this.getCreatorStats();
    const video = stats.videoStats.find(v => v.id === videoId);
    if (video) {
      video.views += 1;
      video.watchTime += watchTimeMinutes;
      stats.totalViews += 1;
      await this.saveStats(stats);
    }
  }

  private async saveStats(stats: CreatorStats): Promise<void> {
    try {
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(stats));
    } catch (error) {
      console.error('Error saving creator stats:', error);
    }
  }
}

export default CreatorService;