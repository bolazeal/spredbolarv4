import AsyncStorage from '@react-native-async-storage/async-storage';

interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: Date;
  likes: number;
  replies: Comment[];
}

interface Like {
  userId: string;
  contentId: string;
  timestamp: Date;
}

class SocialService {
  private static instance: SocialService;

  static getInstance(): SocialService {
    if (!SocialService.instance) {
      SocialService.instance = new SocialService();
    }
    return SocialService.instance;
  }

  async addComment(contentId: string, userId: string, username: string, text: string): Promise<void> {
    const comment: Comment = {
      id: Date.now().toString(),
      userId,
      username,
      text,
      timestamp: new Date(),
      likes: 0,
      replies: [],
    };

    const comments = await this.getComments(contentId);
    comments.push(comment);
    await AsyncStorage.setItem(`comments_${contentId}`, JSON.stringify(comments));
  }

  async getComments(contentId: string): Promise<Comment[]> {
    try {
      const stored = await AsyncStorage.getItem(`comments_${contentId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  async likeContent(contentId: string, userId: string): Promise<void> {
    const likes = await this.getLikes(contentId);
    const existingLike = likes.find(like => like.userId === userId);
    
    if (!existingLike) {
      likes.push({ userId, contentId, timestamp: new Date() });
      await AsyncStorage.setItem(`likes_${contentId}`, JSON.stringify(likes));
    }
  }

  async getLikes(contentId: string): Promise<Like[]> {
    try {
      const stored = await AsyncStorage.getItem(`likes_${contentId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  async shareContent(contentId: string, platform: string): Promise<void> {
    // Mock sharing functionality
    console.log(`Sharing content ${contentId} to ${platform}`);
  }
}

export default SocialService;