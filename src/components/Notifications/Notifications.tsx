import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Dimensions,
  PanResponder,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'share' | 'mention' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  user?: {
    id: string;
    name: string;
    avatar?: string;
    isVerified?: boolean;
  };
  content?: {
    id: string;
    title: string;
    thumbnail?: string;
  };
  actionUrl?: string;
  priority: 'low' | 'medium' | 'high';
}

interface NotificationsProps {
  visible: boolean;
  onClose: () => void;
  onNotificationPress?: (notification: Notification) => void;
  onMarkAsRead?: (notificationId: string) => void;
  onMarkAllAsRead?: () => void;
  onClearAll?: () => void;
}

export const Notifications: React.FC<NotificationsProps> = ({
  visible,
  onClose,
  onNotificationPress,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
}) => {
  const { colors } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'mentions' | 'system'>('all');

  const slideAnim = useRef(new Animated.Value(Dimensions.get('window').width)).current;
  const flatListRef = useRef<FlatList>(null);

  // Mock notifications data
  const mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'like',
      title: 'New Like',
      message: 'Nollywood Star liked your video "Behind the Scenes"',
      timestamp: '2 minutes ago',
      isRead: false,
      user: {
        id: 'user1',
        name: 'Nollywood Star',
        isVerified: true,
      },
      content: {
        id: 'content1',
        title: 'Behind the Scenes',
        thumbnail: 'https://example.com/thumb1.jpg',
      },
      priority: 'medium',
    },
    {
      id: '2',
      type: 'comment',
      title: 'New Comment',
      message: 'Jane Smith commented: "This is amazing! Great work! 🎉"',
      timestamp: '15 minutes ago',
      isRead: false,
      user: {
        id: 'user2',
        name: 'Jane Smith',
        isVerified: false,
      },
      content: {
        id: 'content2',
        title: 'Movie Premiere',
        thumbnail: 'https://example.com/thumb2.jpg',
      },
      priority: 'high',
    },
    {
      id: '3',
      type: 'follow',
      title: 'New Follower',
      message: 'Comedy Central NG started following you',
      timestamp: '1 hour ago',
      isRead: true,
      user: {
        id: 'user3',
        name: 'Comedy Central NG',
        isVerified: true,
      },
      priority: 'medium',
    },
    {
      id: '4',
      type: 'share',
      title: 'Content Shared',
      message: 'Your video was shared by 5 people',
      timestamp: '2 hours ago',
      isRead: true,
      user: {
        id: 'system',
        name: 'SPRED',
        isVerified: true,
      },
      priority: 'low',
    },
    {
      id: '5',
      type: 'mention',
      title: 'You were mentioned',
      message: 'Mike Johnson mentioned you in a comment: "Hey @user, check this out!"',
      timestamp: '3 hours ago',
      isRead: false,
      user: {
        id: 'user4',
        name: 'Mike Johnson',
        isVerified: false,
      },
      content: {
        id: 'content3',
        title: 'New Release',
      },
      priority: 'medium',
    },
    {
      id: '6',
      type: 'system',
      title: 'Trending Alert',
      message: 'Your content is trending in the Comedy category! 🎉',
      timestamp: '5 hours ago',
      isRead: true,
      priority: 'high',
    },
    {
      id: '7',
      type: 'like',
      title: 'Multiple Likes',
      message: 'Your video received 100 new likes',
      timestamp: '1 day ago',
      isRead: true,
      user: {
        id: 'system',
        name: 'SPRED',
        isVerified: true,
      },
      priority: 'low',
    },
    {
      id: '8',
      type: 'comment',
      title: 'Reply to your comment',
      message: 'Sarah replied to your comment: "I totally agree!"',
      timestamp: '1 day ago',
      isRead: true,
      user: {
        id: 'user5',
        name: 'Sarah Wilson',
        isVerified: false,
      },
      content: {
        id: 'content4',
        title: 'Discussion Thread',
      },
      priority: 'medium',
    },
  ];

  useEffect(() => {
    if (visible) {
      loadNotifications();
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: Dimensions.get('window').width,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const loadNotifications = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setNotifications(mockNotifications);
    setLoading(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadNotifications();
    setRefreshing(false);
  };

  const handleNotificationPress = (notification: Notification) => {
    // Mark as read
    markAsRead(notification.id);

    // Navigate to content
    onNotificationPress?.(notification);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, isRead: true } : notif
      )
    );
    onMarkAsRead?.(notificationId);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
    onMarkAllAsRead?.();
  };

  const handleClearAll = () => {
    setNotifications([]);
    onClearAll?.();
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'like':
        return ICONS.HEART;
      case 'comment':
        return ICONS.COMMENT;
      case 'follow':
        return ICONS.PERSON;
      case 'share':
        return ICONS.SHARE;
      case 'mention':
        return ICONS.ALTERNATE_EMAIL;
      case 'system':
        return ICONS.NOTIFICATIONS;
      default:
        return ICONS.INFO;
    }
  };

  const getNotificationColor = (type: Notification['type'], priority: Notification['priority']) => {
    if (priority === 'high') return '#FF5252';
    if (type === 'like') return '#FF1744';
    if (type === 'follow') return '#4CAF50';
    if (type === 'comment') return '#2196F3';
    if (type === 'share') return '#FF9800';
    return '#9E9E9E';
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'mentions') return notification.type === 'mention';
    if (activeTab === 'system') return notification.type === 'system';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const renderNotification = ({ item }: { item: Notification }) => {
    const panResponder = PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        // Handle swipe gestures
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50) {
          // Swipe left to dismiss
          setNotifications(prev => prev.filter(n => n.id !== item.id));
        }
      },
    });

    return (
      <TouchableOpacity
        style={[
          styles.notificationItem,
          {
            backgroundColor: item.isRead ? colors.background : colors.backgroundLight,
            borderLeftColor: getNotificationColor(item.type, item.priority),
          }
        ]}
        onPress={() => handleNotificationPress(item)}
        activeOpacity={0.8}
        {...panResponder.panHandlers}
      >
        {/* Icon */}
        <View style={[
          styles.notificationIcon,
          { backgroundColor: getNotificationColor(item.type, item.priority) + '20' }
        ]}>
          <Icon
            name={getNotificationIcon(item.type)}
            size={20}
            color={getNotificationColor(item.type, item.priority)}
          />
        </View>

        {/* Content */}
        <View style={styles.notificationContent}>
          {/* User Info */}
          {item.user && (
            <View style={styles.userInfo}>
              <View style={[styles.userAvatar, { backgroundColor: colors.primary }]}>
                <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold">
                  {item.user.name.charAt(0).toUpperCase()}
                </CustomText>
                {item.user.isVerified && (
                  <Icon name={ICONS.CHECK_CIRCLE} size={10} color="#4CAF50" style={styles.verifiedBadge} />
                )}
              </View>
              <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
                {item.user.name}
              </CustomText>
            </View>
          )}

          {/* Title */}
          <CustomText style={[styles.notificationTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
            {item.title}
          </CustomText>

          {/* Message */}
          <CustomText style={[styles.notificationMessage, { color: colors.textSecondary }]} fontSize={12}>
            {item.message}
          </CustomText>

          {/* Timestamp */}
          <CustomText style={[styles.timestamp, { color: colors.textSecondary }]} fontSize={10}>
            {formatTimestamp(item.timestamp)}
          </CustomText>
        </View>

        {/* Thumbnail */}
        {item.content?.thumbnail && (
          <OptimizedImage
            source={{ uri: item.content.thumbnail }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        )}

        {/* Unread indicator */}
        {!item.isRead && (
          <View style={[styles.unreadIndicator, { backgroundColor: colors.primary }]} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          transform: [{ translateX: slideAnim }],
        }
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Icon name={ICONS.CLOSE} size={24} color={colors.text} />
          </TouchableOpacity>
          <View>
            <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
              Notifications
            </CustomText>
            {unreadCount > 0 && (
              <CustomText style={[styles.unreadCount, { color: colors.textSecondary }]} fontSize={12}>
                {unreadCount} unread
              </CustomText>
            )}
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleMarkAllAsRead} style={styles.actionButton}>
            <Icon name={ICONS.CHECK_ALL} size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClearAll} style={styles.actionButton}>
            <Icon name={ICONS.CLEAR_ALL} size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {(['all', 'mentions', 'system'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              { borderBottomColor: activeTab === tab ? colors.primary : 'transparent' }
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <CustomText
              style={[
                styles.tabText,
                { color: activeTab === tab ? colors.primary : colors.textSecondary }
              ]}
              fontSize={14} fontWeight="600"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </CustomText>
            {tab === 'all' && unreadCount > 0 && (
              <View style={[styles.tabBadge, { backgroundColor: colors.primary }]}>
                <CustomText style={styles.tabBadgeText} fontSize={10} color="#FFFFFF">
                  {unreadCount}
                </CustomText>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Notifications List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={filteredNotifications}
          renderItem={renderNotification}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
              <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                No notifications
              </CustomText>
              <CustomText style={[styles.emptySubtext, { color: colors.textSecondary }]} fontSize={12}>
                You're all caught up!
              </CustomText>
            </View>
          }
        />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  headerTitle: {
    marginBottom: 2,
  },
  unreadCount: {
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderBottomWidth: 2,
    gap: 4,
  },
  tabText: {
    fontWeight: '600',
  },
  tabBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBadgeText: {
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    borderLeftWidth: 4,
    alignItems: 'center',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
    marginRight: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 10,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  userName: {
    fontWeight: '600',
  },
  notificationTitle: {
    marginBottom: 2,
  },
  notificationMessage: {
    marginBottom: 4,
    lineHeight: 16,
  },
  timestamp: {
    fontWeight: '500',
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: 16,
    right: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default Notifications;