import AsyncStorage from '@react-native-async-storage/async-storage';

interface LiveStream {
  id: string;
  title: string;
  streamer: string;
  viewers: number;
  thumbnail: string;
  category: string;
  isLive: boolean;
  startTime: Date;
  chatEnabled: boolean;
}

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  streamId: string;
}

class LiveStreamService {
  private static instance: LiveStreamService;

  static getInstance(): LiveStreamService {
    if (!LiveStreamService.instance) {
      LiveStreamService.instance = new LiveStreamService();
    }
    return LiveStreamService.instance;
  }

  async getLiveStreams(): Promise<LiveStream[]> {
    return [
      {
        id: '1',
        title: 'Gaming Marathon - Live Now!',
        streamer: 'ProGamer123',
        viewers: 2450,
        thumbnail: 'https://via.placeholder.com/300x200',
        category: 'Gaming',
        isLive: true,
        startTime: new Date(Date.now() - 3600000),
        chatEnabled: true,
      },
      {
        id: '2',
        title: 'Music Concert Live',
        streamer: 'MusicArtist',
        viewers: 1850,
        thumbnail: 'https://via.placeholder.com/300x200',
        category: 'Music',
        isLive: true,
        startTime: new Date(Date.now() - 1800000),
        chatEnabled: true,
      },
    ];
  }

  async getChatMessages(streamId: string): Promise<ChatMessage[]> {
    try {
      const stored = await AsyncStorage.getItem(`chat_${streamId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  async sendChatMessage(streamId: string, username: string, message: string): Promise<void> {
    const chatMessage: ChatMessage = {
      id: Date.now().toString(),
      username,
      message,
      timestamp: new Date(),
      streamId,
    };

    const messages = await this.getChatMessages(streamId);
    messages.push(chatMessage);
    
    if (messages.length > 100) {
      messages.splice(0, messages.length - 100);
    }

    await AsyncStorage.setItem(`chat_${streamId}`, JSON.stringify(messages));
  }

  async startStream(title: string, category: string): Promise<string> {
    const streamId = Date.now().toString();
    const stream: LiveStream = {
      id: streamId,
      title,
      streamer: 'CurrentUser',
      viewers: 0,
      thumbnail: 'https://via.placeholder.com/300x200',
      category,
      isLive: true,
      startTime: new Date(),
      chatEnabled: true,
    };

    const streams = await AsyncStorage.getItem('user_streams');
    const userStreams = streams ? JSON.parse(streams) : [];
    userStreams.push(stream);
    await AsyncStorage.setItem('user_streams', JSON.stringify(userStreams));

    return streamId;
  }
}

export default LiveStreamService;