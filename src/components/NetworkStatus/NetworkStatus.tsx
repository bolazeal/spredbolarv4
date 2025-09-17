import React from 'react';
import {
  View,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { NetworkUtils } from '../../utils/networkUtils';
import NetInfo from '@react-native-community/netinfo';

interface NetworkStatusProps {
  onPress?: () => void;
  showWhenConnected?: boolean;
  style?: any;
}

export const NetworkStatus: React.FC<NetworkStatusProps> = ({
  onPress,
  showWhenConnected = false,
  style,
}) => {
  const { colors } = useTheme();
  const [animatedOpacity] = React.useState(new Animated.Value(0));
  const [networkState, setNetworkState] = React.useState({
    isConnected: true, // Default to connected
    networkType: null,
    error: null,
    isLoading: false
  });

  React.useEffect(() => {
    let mounted = true;
    
    const initializeNetworkState = async () => {
      try {
        // Use NetInfo directly to avoid potential issues with NetworkUtils
        const state = await NetInfo.fetch();
        if (mounted) {
          setNetworkState({
            isConnected: state.isConnected && state.isInternetReachable !== false,
            networkType: state.type || null,
            error: null,
            isLoading: false
          });
        }
      } catch (error) {
        console.warn('NetworkStatus: Failed to get network state:', error);
        if (mounted) {
          setNetworkState({
            isConnected: true, // Default to connected to prevent blocking
            networkType: null,
            error: 'Unable to check network status',
            isLoading: false
          });
        }
      }
    };

    initializeNetworkState();

    // Set up network listener with error handling
    let unsubscribe: (() => void) | null = null;
    try {
      unsubscribe = NetInfo.addEventListener((state) => {
        if (mounted) {
          setNetworkState({
            isConnected: state.isConnected && state.isInternetReachable !== false,
            networkType: state.type || null,
            error: null,
            isLoading: false
          });
        }
      });
    } catch (error) {
      console.warn('NetworkStatus: Failed to set up network listener:', error);
    }

    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (error) {
          console.warn('NetworkStatus: Failed to cleanup listener:', error);
        }
      }
    };
  }, []);

  React.useEffect(() => {
    const shouldShow = !networkState.isConnected || networkState.error || showWhenConnected;
    
    Animated.timing(animatedOpacity, {
      toValue: shouldShow ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [networkState.isConnected, networkState.error, showWhenConnected, animatedOpacity]);

  const getStatusInfo = () => {
    if (!networkState.isConnected) {
      return {
        text: 'No Internet Connection',
        color: '#F44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        icon: ICONS.X,
      };
    }
    
    if (networkState.error) {
      return {
        text: 'Connection Issues',
        color: '#FF9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        icon: ICONS.ALERT,
      };
    }
    
    // Connected state
    const networkName = networkState.networkType === 'wifi' ? 'Wi-Fi' : 
                       networkState.networkType === 'cellular' ? 'Mobile Data' : 
                       'Connected';
    
    return {
      text: `Connected via ${networkName}`,
      color: '#4CAF50',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      icon: ICONS.WIFI,
    };
  };

  // Don't render anything while loading to prevent flicker
  if (networkState.isLoading) {
    return null;
  }

  const statusInfo = getStatusInfo();

  const handlePress = () => {
    if (onPress) {
      try {
        onPress();
      } catch (error) {
        console.warn('NetworkStatus: Error in onPress handler:', error);
      }
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: statusInfo.backgroundColor,
          borderColor: statusInfo.color,
          opacity: animatedOpacity,
        },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={handlePress}
        style={styles.content}
        activeOpacity={onPress ? 0.7 : 1}
        disabled={!onPress}
      >
        <Icon
          name={statusInfo.icon}
          size={16}
          color={statusInfo.color}
        />
        <CustomText
          style={[styles.text, { color: statusInfo.color }]}
          fontSize={12}
          fontWeight="500"
        >
          {statusInfo.text}
        </CustomText>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    marginLeft: 6,
  },
});