import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  RefreshControl,
  BackHandler,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import CustomText from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';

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

const Notifications = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    loadNotifications();
    generateMockNotifications();
  }, []);

  // Handle hardware back button
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.goBack();
        return true; // Prevent default back behavior
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [navigation])
  );

  const loadNotifications = async () => {
    try {
      const saved = await getDataJson('Notifications');
      if (saved) {
        setNotifications(saved);
      }
    } catch (error) {
      console.log('Error loading notifications:', error);
    }
  };

  const saveNotifications = async (notifs: Notification[]) => {
    try {
      await storeDataJson('Notifications', notifs);
    } catch (error) {
      console.log('Error saving notifications:', error);
    }
  };

  const generateMockNotifications = () => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'new_content',
        title: '🎬 New Release Available!',
        message: 'Action Hero Returns is now streaming. Watch the epic sequel everyone is talking about.',
        timestamp: Date.now() - 1000 * 60 * 30, // 30 minutes ago
        read: false,
      },
      {
        id: '2',
        type: 'download_complete',
        title: '📥 Download Complete',
        message: 'Comedy Night Live has finished downloading in HD quality.',
        timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
        read: false,
      },
      {
        id: '3',
        type: 'recommendation',
        title: '💡 Recommended for You',
        message: 'Based on your viewing history, you might like Mystery Unfolds - a thrilling detective series.',
        timestamp: Date.now() - 1000 * 60 * 60 * 6, // 6 hours ago
        read: true,
      },
      {
        id: '4',
        type: 'social',
        title: '👥 Friend Activity',
        message: 'Your friend Sarah just watched Sci-Fi Adventure and rated it 5 stars!',
        timestamp: Date.now() - 1000 * 60 * 60 * 12, // 12 hours ago
        read: true,
      },
      {
        id: '5',
        type: 'system',
        title: '⚙️ App Update Available',
        message: 'Spred v1.1.0 is available with new features and improvements.',
        timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
        read: false,
      },
      {
        id: '6',
        type: 'new_content',
        title: '🔥 Trending Now',
        message: 'Horror Phenomenon is trending #1 this week. Join millions watching now!',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2, // 2 days ago
        read: true,
      },
    ];

    setNotifications(mockNotifications);
    saveNotifications(mockNotifications);
  };

  const markAsRead = async (id: string) => {
    const updated = notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    );
    setNotifications(updated);
    await saveNotifications(updated);
  };

  const markAllAsRead = async () => {
    const updated = notifications.map(notif => ({ ...notif, read: true }));
    setNotifications(updated);
    await saveNotifications(updated);
  };

  const deleteNotification = async (id: string) => {
    const updated = notifications.filter(notif => notif.id !== id);
    setNotifications(updated);
    await saveNotifications(updated);
  };

  const clearAllNotifications = () => {
    Alert.alert(
      'Clear All Notifications',
      'Are you sure you want to clear all notifications?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: async () => {
          setNotifications([]);
          await saveNotifications([]);
        }},
      ]
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate fetching new notifications
    setTimeout(() => {
      generateMockNotifications();
      setRefreshing(false);
    }, 1000);
  };

  const getNotificationIcon = (type: string) => {
    // Return appropriate icon based on notification type, with fallback to default icon
    if (!type) {
      return ICONS.BELL;
    }
    
    switch (type) {
      case 'new_content': return ICONS.PLAY;
      case 'download_complete': return ICONS.DOWNLOAD;
      case 'social': return ICONS.USERS;
      case 'system': return ICONS.SETTINGS;
      case 'recommendation': return ICONS.STAR;
      default: return ICONS.BELL;
    }
  };

  const getNotificationColor = (type: string) => {
    // Return appropriate color based on notification type, with fallback to default color
    if (!type) {
      return '#666';
    }
    
    switch (type) {
      case 'new_content': return '#F45303';
      case 'download_complete': return '#4CAF50';
      case 'social': return '#2196F3';
      case 'system': return '#FF9800';
      case 'recommendation': return '#9C27B0';
      default: return '#666';
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const filteredNotifications = notifications.filter(notif =>
    filter === 'all' || !notif.read
  );

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            Notifications
          </CustomText>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <CustomText style={styles.unreadText} fontSize={12} fontWeight="600">
                {unreadCount}
              </CustomText>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
          <Icon name={ICONS.CHECK} size={20} color="#F45303" />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'all' && styles.activeFilterTab]}
          onPress={() => setFilter('all')}
        >
          <CustomText
            style={[styles.filterText, filter === 'all' && styles.activeFilterText]}
            fontSize={14}
            fontWeight="600"
          >
            All ({notifications.length})
          </CustomText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'unread' && styles.activeFilterTab]}
          onPress={() => setFilter('unread')}
        >
          <CustomText
            style={[styles.filterText, filter === 'unread' && styles.activeFilterText]}
            fontSize={14}
            fontWeight="600"
          >
            Unread ({unreadCount})
          </CustomText>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#F45303"
            colors={['#F45303']}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name={ICONS.BELL} size={48} color="#666" />
            <CustomText style={styles.emptyTitle} fontSize={18} fontWeight="600">
              No Notifications
            </CustomText>
            <CustomText style={styles.emptyMessage} fontSize={14} color="#999">
              {filter === 'unread' ? 'All caught up! No unread notifications.' : 'You have no notifications yet.'}
            </CustomText>
          </View>
        ) : (
          filteredNotifications.map((notification, index) => (
            <AnimatedCard
              key={notification.id}
              style={[styles.notificationCard, !notification.read && styles.unreadCard]}
              animationType="slideUp"
              delay={index * 50}
            >
              <TouchableOpacity
                style={styles.notificationContent}
                onPress={() => {
                  if (!notification.read) {
                    markAsRead(notification.id);
                  }
                  // Handle navigation based on notification type
                  if (notification.actionUrl) {
                    // Navigate to specific content
                  }
                }}
              >
                <View style={styles.notificationLeft}>
                  <View style={[styles.notificationIcon, { backgroundColor: getNotificationColor(notification.type) + '20' }]}>
                    <Icon name={getNotificationIcon(notification.type)} size={20} color={getNotificationColor(notification.type)} />
                  </View>
                  <View style={styles.notificationText}>
                    <CustomText style={styles.notificationTitle} fontSize={14} fontWeight="600" numberOfLines={1}>
                      {notification.title}
                    </CustomText>
                    <CustomText style={styles.notificationMessage} fontSize={12} color="#B0B0B0" numberOfLines={2}>
                      {notification.message}
                    </CustomText>
                    <CustomText style={styles.notificationTime} fontSize={10} color="#666">
                      {formatTime(notification.timestamp)}
                    </CustomText>
                  </View>
                </View>
                <View style={styles.notificationRight}>
                  {!notification.read && <View style={styles.unreadDot} />}
                  <TouchableOpacity
                    onPress={() => deleteNotification(notification.id)}
                    style={styles.deleteButton}
                  >
                    <Icon name={ICONS.X} size={16} color="#666" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </AnimatedCard>
          ))
        )}

        {notifications.length > 0 && (
          <TouchableOpacity style={styles.clearAllButton} onPress={clearAllNotifications}>
            <Icon name={ICONS.TRASH} size={16} color="#FF4444" />
            <CustomText style={styles.clearAllText} fontSize={14} fontWeight="600">
              Clear All Notifications
            </CustomText>
          </TouchableOpacity>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
  },
  unreadBadge: {
    backgroundColor: '#F45303',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
  },
  markAllButton: {
    padding: 8,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 4,
    alignItems: 'center',
  },
  activeFilterTab: {
    backgroundColor: '#F45303',
  },
  filterText: {
    color: '#B0B0B0',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    textAlign: 'center',
    lineHeight: 20,
  },
  notificationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 12,
  },
  unreadCard: {
    borderColor: 'rgba(244, 83, 3, 0.3)',
    backgroundColor: 'rgba(244, 83, 3, 0.05)',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
  },
  notificationLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  notificationMessage: {
    lineHeight: 16,
    marginBottom: 4,
  },
  notificationTime: {
    marginTop: 4,
  },
  notificationRight: {
    alignItems: 'center',
    marginLeft: 12,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F45303',
    marginBottom: 8,
  },
  deleteButton: {
    padding: 4,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 20,
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 68, 68, 0.2)',
    gap: 8,
  },
  clearAllText: {
    color: '#FF4444',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default Notifications;