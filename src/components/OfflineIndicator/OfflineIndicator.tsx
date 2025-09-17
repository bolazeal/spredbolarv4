import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { useOffline } from '../../contexts/OfflineContext';
import { useTheme } from '../../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OfflineIndicatorProps {
  showQueueDetails?: boolean;
  autoHide?: boolean;
  position?: 'top' | 'bottom';
}

const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  showQueueDetails = false,
  autoHide = true,
  position = 'top',
}) => {
  const { colors } = useTheme();
  const {
    isOnline,
    isOffline,
    pendingMutations,
    syncInProgress,
    forceSync,
  } = useOffline();

  const [slideAnim] = useState(new Animated.Value(isOffline ? 0 : -100));
  const [visible, setVisible] = useState(isOffline);

  useEffect(() => {
    if (isOffline) {
      setVisible(true);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    } else if (autoHide) {
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [isOffline, autoHide, slideAnim]);

  if (!visible) return null;

  const getStatusColor = () => {
    if (syncInProgress) return colors.secondary500;
    if (isOffline) return colors.error;
    return colors.success;
  };

  const getStatusText = () => {
    if (syncInProgress) return 'Syncing...';
    if (isOffline) return 'Offline';
    return 'Online';
  };

  const getStatusIcon = () => {
    if (syncInProgress) return ICONS.SYNC;
    if (isOffline) return ICONS.WIFI_OFF;
    return ICONS.WIFI;
  };

  const containerStyle = [
    styles.container,
    {
      backgroundColor: getStatusColor() + '15', // 15% opacity
      borderColor: getStatusColor(),
      transform: [{ translateY: slideAnim }],
    },
    position === 'bottom' && styles.bottomPosition,
  ];

  return (
    <Animated.View style={containerStyle}>
      <View style={styles.content}>
        <View style={styles.statusSection}>
          <View style={[styles.iconContainer, { backgroundColor: getStatusColor() + '20' }]}>
            <Icon
              name={getStatusIcon()}
              size={16}
              color={getStatusColor()}
            />
          </View>
          <View style={styles.textSection}>
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
            {showQueueDetails && pendingMutations > 0 && (
              <Text style={[styles.queueText, { color: colors.textSecondary }]}>
                {pendingMutations} pending {pendingMutations === 1 ? 'action' : 'actions'}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.actionsSection}>
          {isOffline && pendingMutations > 0 && (
            <TouchableOpacity
              style={[styles.actionButton, { borderColor: getStatusColor() }]}
              onPress={forceSync}
              disabled={syncInProgress}
            >
              <Icon
                name={syncInProgress ? ICONS.SYNC : ICONS.SYNC_PROBLEM}
                size={16}
                color={getStatusColor()}
                style={syncInProgress ? styles.spinningIcon : undefined}
              />
              <Text style={[styles.actionText, { color: getStatusColor() }]}>
                {syncInProgress ? 'Syncing' : 'Retry'}
              </Text>
            </TouchableOpacity>
          )}

          {!isOffline && pendingMutations > 0 && (
            <View style={[styles.successIndicator, { backgroundColor: colors.success }]}>
              <Icon name={ICONS.CHECK} size={12} color={colors.onPrimary} />
            </View>
          )}
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    borderBottomWidth: 1,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bottomPosition: {
    top: undefined,
    bottom: 0,
    borderBottomWidth: 0,
    borderTopWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
  },
  statusSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  textSection: {
    flex: 1,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  queueText: {
    fontSize: 12,
    marginTop: 2,
  },
  actionsSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginLeft: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  successIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  spinningIcon: {
    transform: [{ rotate: '45deg' }],
  },
});

export default OfflineIndicator;