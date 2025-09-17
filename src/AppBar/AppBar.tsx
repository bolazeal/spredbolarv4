import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme';
import { CustomText } from '../components/CustomText';
import { Icon } from '../components/Icon';
import { ICONS } from '../constants/icons';
import { NetworkStatus } from '../components/NetworkStatus';
import SpredLogo from '../components/Logo/SpredLogo';

import NotificationService from '../services/NotificationService';


interface AppBarProps {
  userInfo?: {
    id?: string;
    firstName?: string;
    lastName?: string;
    displayName?: string;
    profileImage?: string;
  };
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  onSearchPress?: () => void;
  onNotificationsPress?: () => void;
}

const AppBar: React.FC<AppBarProps> = React.memo(({
  userInfo,
  title,
  showBackButton = false,
  onBackPress,
  onSearchPress,
  onNotificationsPress
}) => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [unreadCount, setUnreadCount] = useState(0);
  const searchScaleValue = useRef(new Animated.Value(1)).current;
  const notificationScaleValue = useRef(new Animated.Value(1)).current;
  const appBarOpacity = useRef(new Animated.Value(1)).current;

  console.log('🔧 AppBar component is rendering');

  useEffect(() => {
    loadUnreadCount();
    // Update count every 30 seconds
    const interval = setInterval(loadUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadUnreadCount = async () => {
    const count = await NotificationService.getInstance().getUnreadCount();
    setUnreadCount(count);
  };

  const handleSearchPress = () => {
    // Add animation effect
    Animated.sequence([
      Animated.timing(searchScaleValue, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(searchScaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    if (onSearchPress) {
      onSearchPress();
    } else {
      // Default navigation to search screen
      navigation.navigate('Search' as never);
    }
  };

  
  const handleNotificationsPress = () => {
    // Add animation effect
    Animated.sequence([
      Animated.timing(notificationScaleValue, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(notificationScaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    if (onNotificationsPress) {
      onNotificationsPress();
    } else {
      // Default navigation to notifications screen - using correct nested navigation
      navigation.navigate('Main' as any, { 
        screen: 'ProfileStack', 
        params: { screen: 'Notifications' } 
      });
    }
    
    // Reset unread count after viewing
    setUnreadCount(0);
  };

  return (
    <Animated.View style={[styles.container, { backgroundColor: colors.background, opacity: appBarOpacity }]}>
      <View style={styles.content}>
        {/* Left Section - Back Button + Title or Logo */}
        <View style={styles.leftSection}>
          {showBackButton ? (
            <View style={styles.titleSection}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={onBackPress}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
              </TouchableOpacity>
              {title && <Text style={styles.titleText}>{title}</Text>}
            </View>
          ) : (
            <SpredLogo width={30} height={35} />
          )}
        </View>

        {/* Center Section - Network Status */}
        <View style={styles.centerSection}>
          {/* Network Status - shown only when disconnected or having issues */}
          <NetworkStatus
            style={styles.networkStatus}
            showWhenConnected={false}
          />
        </View>

        {/* Right Section - Actions */}
        <View style={styles.rightSection}>
          {/* Search Button */}
          <Animated.View style={{ transform: [{ scale: searchScaleValue }] }}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#464646' }]}
              onPress={handleSearchPress}
              activeOpacity={0.7}
              accessibilityLabel="Search"
              accessibilityRole="button"
            >
              <Icon
                name={ICONS.SEARCH}
                size={20}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </Animated.View>

          {/* Notifications Button */}
          <Animated.View style={{ transform: [{ scale: notificationScaleValue }] }}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#464646' }]}
              onPress={handleNotificationsPress}
              activeOpacity={0.7}
              accessibilityLabel="Notifications"
              accessibilityRole="button"
            >
              <Icon
                name={ICONS.BELL}
                size={20}
                color="#FFFFFF"
              />
              {/* Notification Badge */}
              {unreadCount > 0 && (
                <View style={[styles.notificationBadge, { backgroundColor: colors.primary500 || '#F45303', borderColor: colors.background || '#1a1a1a' }]}>
                  <CustomText style={styles.notificationBadgeText} fontSize={8} fontWeight="bold">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </CustomText>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </Animated.View>
  );
});

AppBar.displayName = 'AppBar';

const styles = StyleSheet.create({
  container: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 100,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 52,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  centerSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  networkStatus: {
    alignSelf: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  profileInitial: {
    textAlign: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  logoText: {
    color: '#F45303',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default AppBar;