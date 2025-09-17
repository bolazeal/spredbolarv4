import { Alert } from 'react-native';
import { getDataJson, storeDataJson } from '../helpers/api/Asyncstorage';

interface Notification {
  id: string;
  type: 'new_content' | 'download_complete' | 'social' | 'system' | 'recommendation';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  actionUrl?: string;
  imageUrl?: string;
}

class NotificationService {
  private static instance: NotificationService;

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  // Show in-app notification
  async showNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: Date.now(),
      read: false,
    };

    // Save to storage
    await this.saveNotification(newNotification);

    // Show alert for immediate feedback
    Alert.alert(
      notification.title,
      notification.message,
      [
        { text: 'Dismiss', style: 'cancel' },
        { text: 'View', onPress: () => this.handleNotificationAction(newNotification) },
      ]
    );
  }

  // Save notification to storage
  private async saveNotification(notification: Notification) {
    try {
      const existing = await getDataJson('Notifications') || [];
      const updated = [notification, ...existing].slice(0, 50); // Keep only last 50
      await storeDataJson('Notifications', updated);
    } catch (error) {
      console.log('Error saving notification:', error);
    }
  }

  // Handle notification action
  private handleNotificationAction(notification: Notification) {
    // Mark as read
    this.markAsRead(notification.id);
    
    // Handle different notification types
    switch (notification.type) {
      case 'new_content':
        // Navigate to new content
        console.log('Navigate to new content');
        break;
      case 'download_complete':
        // Navigate to downloads
        console.log('Navigate to downloads');
        break;
      case 'social':
        // Navigate to social features
        console.log('Navigate to social');
        break;
      default:
        break;
    }
  }

  // Mark notification as read
  async markAsRead(id: string) {
    try {
      const notifications = await getDataJson('Notifications') || [];
      const updated = notifications.map((notif: Notification) =>
        notif.id === id ? { ...notif, read: true } : notif
      );
      await storeDataJson('Notifications', updated);
    } catch (error) {
      console.log('Error marking notification as read:', error);
    }
  }

  // Show new content notification
  async notifyNewContent(title: string, description?: string) {
    await this.showNotification({
      type: 'new_content',
      title: '🎬 New Content Available!',
      message: `${title} is now streaming. ${description || 'Watch now!'}`,
    });
  }

  // Show download complete notification
  async notifyDownloadComplete(title: string, quality: string = 'HD') {
    await this.showNotification({
      type: 'download_complete',
      title: '📥 Download Complete',
      message: `${title} has finished downloading in ${quality} quality.`,
    });
  }

  // Show recommendation notification
  async notifyRecommendation(title: string, reason?: string) {
    await this.showNotification({
      type: 'recommendation',
      title: '💡 Recommended for You',
      message: `${reason || 'Based on your viewing history'}, you might like ${title}.`,
    });
  }

  // Show social notification
  async notifySocialActivity(message: string) {
    await this.showNotification({
      type: 'social',
      title: '👥 Friend Activity',
      message,
    });
  }

  // Show system notification
  async notifySystem(title: string, message: string) {
    await this.showNotification({
      type: 'system',
      title: `⚙️ ${title}`,
      message,
    });
  }

  // Get unread count
  async getUnreadCount(): Promise<number> {
    try {
      const notifications = await getDataJson('Notifications') || [];
      return notifications.filter((notif: Notification) => !notif.read).length;
    } catch (error) {
      console.log('Error getting unread count:', error);
      return 0;
    }
  }

  // Clear all notifications
  async clearAll() {
    try {
      await storeDataJson('Notifications', []);
    } catch (error) {
      console.log('Error clearing notifications:', error);
    }
  }
}

export default NotificationService;