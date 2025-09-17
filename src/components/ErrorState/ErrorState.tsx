import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { useNetwork } from '../../hooks/useNetwork';
import { NetworkUtils } from '../../utils/networkUtils';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
  showIcon?: boolean;
  customContent?: React.ReactNode;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Unable to load content. Please check your connection and try again.',
  onRetry,
  retryText = 'Try Again',
  showIcon = true,
  customContent,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {showIcon && (
        <View style={[styles.iconContainer, { backgroundColor: colors.cardBackground }]}>
          <Icon 
            name={ICONS.ALERT} 
            size={32} 
            color={colors.textSecondary} 
          />
        </View>
      )}
      
      <CustomText
        style={[styles.title, { color: colors.text }]}
        fontWeight="bold"
        fontSize={18}
      >
        {title}
      </CustomText>
      
      <CustomText
        style={[styles.message, { color: colors.textSecondary }]}
        fontSize={14}
      >
        {message}
      </CustomText>
      
      {customContent}
      
      {onRetry && retryText && (
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary500 }]}
          onPress={onRetry}
          activeOpacity={0.8}
        >
          <CustomText
            style={[styles.retryText, { color: colors.text }]}
            fontWeight="bold"
            fontSize={14}
          >
            {retryText}
          </CustomText>
        </TouchableOpacity>
      )}
    </View>
  );
};

interface NetworkErrorProps {
  onRetry?: () => void;
  showDetailedInfo?: boolean;
}

export const NetworkError: React.FC<NetworkErrorProps> = ({ 
  onRetry, 
  showDetailedInfo = true 
}) => {
  // Use safe network state with error handling
  const [networkState, setNetworkState] = useState({
    isConnected: false,
    networkType: null,
    error: null,
    isLoading: true
  });
  const [isTesting, setIsTesting] = useState(false);
  const [lastTestResult, setLastTestResult] = useState<boolean | null>(null);
  const [initError, setInitError] = useState<string | null>(null);

  // Safe network state initialization
  useEffect(() => {
    let mounted = true;
    
    const initializeNetworkState = async () => {
      try {
        // Try to get initial network state
        const state = await NetworkUtils.getCurrentNetworkState();
        if (mounted) {
          setNetworkState({
            isConnected: state.isConnected && state.isInternetReachable !== false,
            networkType: state.type,
            error: null,
            isLoading: false
          });
        }
      } catch (error) {
        console.warn('Failed to initialize network state:', error);
        if (mounted) {
          setInitError('Unable to check network status');
          setNetworkState(prev => ({ ...prev, isLoading: false }));
        }
      }
    };

    initializeNetworkState();

    // Try to set up network listener with error handling
    let unsubscribe: (() => void) | null = null;
    try {
      unsubscribe = NetworkUtils.addNetworkListener((state) => {
        if (mounted) {
          setNetworkState({
            isConnected: state.isConnected && state.isInternetReachable !== false,
            networkType: state.type,
            error: null,
            isLoading: false
          });
        }
      });
    } catch (error) {
      console.warn('Failed to set up network listener:', error);
    }

    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (error) {
          console.warn('Failed to cleanup network listener:', error);
        }
      }
    };
  }, []);

  const handleRetry = async () => {
    setIsTesting(true);
    try {
      // Test connection first
      const connectionOk = await NetworkUtils.testInternetConnectivity();
      setLastTestResult(connectionOk);
      
      if (connectionOk && onRetry) {
        await onRetry();
      }
    } catch (error) {
      console.warn('Retry failed:', error);
      setLastTestResult(false);
    } finally {
      setIsTesting(false);
    }
  };

  const getNetworkStatusMessage = () => {
    if (initError) {
      return 'Unable to check network status. Please try refreshing the app.';
    }
    
    if (!networkState.isConnected) {
      return 'No internet connection detected. Please check your network settings.';
    }
    
    if (lastTestResult === false) {
      return 'Connected to network but unable to reach the internet. Please check your connection.';
    }
    
    if (networkState.networkType) {
      const typeDescription = NetworkUtils.getNetworkTypeDescription(networkState.networkType);
      return `Connected via ${typeDescription}. Unable to load content from server.`;
    }
    
    return 'Please check your internet connection and try again.';
  };

  const getDetailedInfo = () => {
    if (!showDetailedInfo || initError) return null;
    
    return (
      <View style={styles.networkDetails}>
        <View style={styles.networkDetailRow}>
          <Icon 
            name={networkState.isConnected ? ICONS.WIFI : ICONS.X} 
            size={16} 
            color={networkState.isConnected ? '#4CAF50' : '#F44336'} 
          />
          <CustomText 
            style={[styles.networkDetailText, { 
              color: networkState.isConnected ? '#4CAF50' : '#F44336' 
            }]}
            fontSize={12}
          >
            {networkState.isConnected ? 'Connected' : 'Disconnected'}
          </CustomText>
        </View>
        
        {networkState.networkType && (
          <View style={styles.networkDetailRow}>
            <Icon 
              name={ICONS.INFO} 
              size={16} 
              color={'#757575'} 
            />
            <CustomText 
              style={[styles.networkDetailText, { color: '#757575' }]}
              fontSize={12}
            >
              {NetworkUtils.getNetworkTypeDescription(networkState.networkType)}
            </CustomText>
          </View>
        )}
        
        {lastTestResult !== null && (
          <View style={styles.networkDetailRow}>
            <Icon 
              name={lastTestResult ? ICONS.CHECK : ICONS.X} 
              size={16} 
              color={lastTestResult ? '#4CAF50' : '#F44336'} 
            />
            <CustomText 
              style={[styles.networkDetailText, { 
                color: lastTestResult ? '#4CAF50' : '#F44336' 
              }]}
              fontSize={12}
            >
              {lastTestResult ? 'Internet reachable' : 'Internet not reachable'}
            </CustomText>
          </View>
        )}
      </View>
    );
  };

  // Show loading state during initialization
  if (networkState.isLoading) {
    return (
      <ErrorState
        title="Checking Connection"
        message="Please wait while we check your network status..."
        showIcon={false}
        customContent={
          <View style={styles.testingContainer}>
            <ActivityIndicator size="small" color="#FF6B35" />
          </View>
        }
      />
    );
  }

  return (
    <ErrorState
      title="Connection Error"
      message={getNetworkStatusMessage()}
      onRetry={handleRetry}
      retryText={isTesting ? undefined : "Test & Retry"}
      showIcon={!isTesting}
      customContent={
        <>
          {isTesting && (
            <View style={styles.testingContainer}>
              <ActivityIndicator size="small" color="#FF6B35" />
              <CustomText 
                style={styles.testingText}
                fontSize={14}
              >
                Testing connection...
              </CustomText>
            </View>
          )}
          {getDetailedInfo()}
        </>
      }
    />
  );
};

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Content Available',
  message = 'There are no items to display at the moment.',
  actionText,
  onAction,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: colors.cardBackground }]}>
        <Icon 
          name={ICONS.FILM} 
          size={32} 
          color={colors.textSecondary} 
        />
      </View>
      
      <CustomText
        style={[styles.title, { color: colors.text }]}
        fontWeight="bold"
        fontSize={18}
      >
        {title}
      </CustomText>
      
      <CustomText
        style={[styles.message, { color: colors.textSecondary }]}
        fontSize={14}
      >
        {message}
      </CustomText>
      
      {onAction && actionText && (
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary500 }]}
          onPress={onAction}
          activeOpacity={0.8}
        >
          <CustomText
            style={[styles.retryText, { color: colors.text }]}
            fontWeight="bold"
            fontSize={14}
          >
            {actionText}
          </CustomText>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  testingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  testingText: {
    marginLeft: 8,
    color: '#757575',
  },
  networkDetails: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  networkDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  networkDetailText: {
    marginLeft: 8,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    minWidth: 120,
    alignItems: 'center',
  },
  retryText: {
    letterSpacing: 0.5,
  },
});