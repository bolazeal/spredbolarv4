import LiveStreamService from './LiveStreamService';

interface LiveStreamConfig {
  id: string;
  title: string;
  streamer: string;
  streamUrl: string;
  thumbnail: string;
  category: string;
  isLive: boolean;
  viewers: number;
  chatEnabled: boolean;
  quality?: 'low' | 'medium' | 'high';
  bitrate?: number;
}

class LiveStreamManager {
  private static instance: LiveStreamManager;
  private activeStreams: Map<string, LiveStreamConfig> = new Map();

  static getInstance(): LiveStreamManager {
    if (!LiveStreamManager.instance) {
      LiveStreamManager.instance = new LiveStreamManager();
    }
    return LiveStreamManager.instance;
  }

  // Initialize live streams with mock data
  initializeStreams(): void {
    const streams: LiveStreamConfig[] = [
      {
        id: '19',
        title: 'Lagos Fashion Week Live',
        streamer: 'Fashion TV Nigeria',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: '../../../assets/actors-hero/Linda-Osifo.png',
        category: 'LIVE',
        isLive: true,
        viewers: 15420,
        chatEnabled: true,
        quality: 'high',
        bitrate: 2500,
      },
      {
        id: '20',
        title: 'AFCON 2024 Live Match',
        streamer: 'Sports Central',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumbnail: '../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp',
        category: 'LIVE',
        isLive: true,
        viewers: 89340,
        chatEnabled: true,
        quality: 'high',
        bitrate: 3000,
      },
      {
        id: '21',
        title: 'Gospel Music Concert',
        streamer: 'Worship Hub',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumbnail: '../../../assets/actors-hero/Ramsey-Nouah.jpg',
        category: 'LIVE',
        isLive: true,
        viewers: 12450,
        chatEnabled: true,
        quality: 'medium',
        bitrate: 1800,
      },
      {
        id: '22',
        title: 'Comedy Night Live',
        streamer: 'Laugh Africa',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        thumbnail: '../../../assets/actors-hero/AY-Comedian.jpg',
        category: 'LIVE',
        isLive: true,
        viewers: 23890,
        chatEnabled: true,
        quality: 'medium',
        bitrate: 2000,
      },
      {
        id: '23',
        title: 'Tech Conference Live',
        streamer: 'Innovate Africa',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        thumbnail: '../../../assets/actors-hero/Linda-Osifo.png',
        category: 'LIVE',
        isLive: true,
        viewers: 8760,
        chatEnabled: true,
        quality: 'high',
        bitrate: 2800,
      },
      {
        id: '24',
        title: 'Football Match Live',
        streamer: 'Sports Plus',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        thumbnail: '../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp',
        category: 'LIVE',
        isLive: true,
        viewers: 125600,
        chatEnabled: true,
        quality: 'high',
        bitrate: 3500,
      },
    ];

    streams.forEach(stream => {
      this.activeStreams.set(stream.id, stream);
    });
  }

  getStreamById(id: string): LiveStreamConfig | undefined {
    if (this.activeStreams.size === 0) {
      this.initializeStreams();
    }
    return this.activeStreams.get(id);
  }

  getAllLiveStreams(): LiveStreamConfig[] {
    if (this.activeStreams.size === 0) {
      this.initializeStreams();
    }
    return Array.from(this.activeStreams.values()).filter(stream => stream.isLive);
  }

  getStreamsByCategory(category: string): LiveStreamConfig[] {
    return this.getAllLiveStreams().filter(stream => stream.category === category);
  }

  updateViewers(streamId: string, viewerCount: number): void {
    const stream = this.activeStreams.get(streamId);
    if (stream) {
      stream.viewers = viewerCount;
    }
  }

  startStream(config: Omit<LiveStreamConfig, 'id'>): string {
    const streamId = Date.now().toString();
    const newStream: LiveStreamConfig = {
      ...config,
      id: streamId,
    };
    this.activeStreams.set(streamId, newStream);
    return streamId;
  }

  endStream(streamId: string): boolean {
    const stream = this.activeStreams.get(streamId);
    if (stream) {
      stream.isLive = false;
      return true;
    }
    return false;
  }

  getStreamQuality(streamId: string): 'low' | 'medium' | 'high' | undefined {
    const stream = this.activeStreams.get(streamId);
    return stream?.quality;
  }

  adjustStreamQuality(streamId: string, quality: 'low' | 'medium' | 'high'): boolean {
    const stream = this.activeStreams.get(streamId);
    if (stream) {
      stream.quality = quality;
      // Update bitrate based on quality
      switch (quality) {
        case 'low':
          stream.bitrate = 800;
          break;
        case 'medium':
          stream.bitrate = 1800;
          break;
        case 'high':
          stream.bitrate = 3000;
          break;
      }
      return true;
    }
    return false;
  }

  // Get streaming stats for a stream
  getStreamStats(streamId: string): {
    uptime: number;
    averageViewers: number;
    peakViewers: number;
    chatMessages: number;
  } | null {
    const stream = this.activeStreams.get(streamId);
    if (!stream) return null;

    // Mock stats - in real implementation, this would come from backend
    return {
      uptime: Math.floor(Math.random() * 7200000), // Random uptime up to 2 hours
      averageViewers: Math.floor(stream.viewers * (0.7 + Math.random() * 0.3)),
      peakViewers: Math.floor(stream.viewers * (1.0 + Math.random() * 0.5)),
      chatMessages: Math.floor(Math.random() * 1000),
    };
  }
}

export default LiveStreamManager;