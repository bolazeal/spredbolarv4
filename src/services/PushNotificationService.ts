import AsyncStorage from '@react-native-async-storage/async-storage';

interface PushNotification {
  id: string;
  title: string;
  body: string;
  data?: any;
  timestamp: Date;
  read: boolean;
}

class PushNotificationService {
  private static instance: PushNotificationService;
  private notifications: PushNotification[] = [];

  static getInstance(): PushNotificationService {
    if (!PushNotificationService.instance) {
      PushNotificationService.instance = new PushNotificationService();
    }
    return PushNotificationService.instance;
  }

  async initialize(): Promise<void> {
    await this.loadNotifications();
  }

  async sendPushNotification(title: string, body: string, data?: any): Promise<void> {
    const notification: PushNotification = {
      id: Date.now().toString(),
      title,
      body,
      data,
      timestamp: new Date(),
      read: false,
    };

    this.notifications.unshift(notification);
    await this.saveNotifications();
  }

  async getNotifications(): Promise<PushNotification[]> {
    return this.notifications;
  }

  async markAsRead(id: string): Promise<void> {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
      await this.saveNotifications();
    }
  }

  async clearAll(): Promise<void> {
    this.notifications = [];
    await AsyncStorage.removeItem('push_notifications');
  }

  private async loadNotifications(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem('push_notifications');
      this.notifications = stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  }

  private async saveNotifications(): Promise<void> {
    try {
      await AsyncStorage.setItem('push_notifications', JSON.stringify(this.notifications));
    } catch (error) {
      console.error('Failed to save notifications:', error);
    }
  }
}

export default PushNotificationService;