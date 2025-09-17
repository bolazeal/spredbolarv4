import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface EnhancedErrorStateProps {
  type?: 'network' | 'auth' | 'empty' | 'server' | 'generic';
  title?: string;
  message?: string;
  onRetry?: () => void;
  onSecondaryAction?: () => void;
  secondaryActionText?: string;
  showRetry?: boolean;
  retryText?: string;
  icon?: string;
}

export const EnhancedErrorState: React.FC<EnhancedErrorStateProps> = ({
  type = 'generic',
  title,
  message,
  onRetry,
  onSecondaryAction,
  secondaryActionText,
  showRetry = true,
  retryText = 'Try Again',
  icon,
}) => {
  const { colors } = useTheme();

  const getErrorConfig = () => {
    switch (type) {
      case 'network':
        return {
          icon: icon || '📡',
          title: title || 'Connection Problem',
          message: message || 'Please check your internet connection and try again.',
          retryText: retryText || 'Retry Connection',
        };
      case 'auth':
        return {
          icon: icon || '🔐',
          title: title || 'Authentication Required',
          message: message || 'Please sign in to access this content.',
          retryText: retryText || 'Sign In',
        };
      case 'empty':
        return {
          icon: icon || '📭',
          title: title || 'No Content Available',
          message: message || 'There\'s nothing here yet. Check back later!',
          retryText: retryText || 'Refresh',
        };
      case 'server':
        return {
          icon: icon || '⚠️',
          title: title || 'Server Error',
          message: message || 'Something went wrong on our end. Please try again.',
          retryText: retryText || 'Try Again',
        };
      default:
        return {
          icon: icon || '❌',
          title: title || 'Something Went Wrong',
          message: message || 'An unexpected error occurred. Please try again.',
          retryText: retryText || 'Try Again',
        };
    }
  };

  const config = getErrorConfig();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Error Icon */}
        <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
          <Text style={styles.iconText}>{config.icon}</Text>
        </View>

        {/* Error Title */}
        <Text style={[styles.title, { color: colors.text }]}>
          {config.title}
        </Text>

        {/* Error Message */}
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {config.message}
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          {showRetry && onRetry && (
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: colors.primary500 }]}
              onPress={onRetry}
              activeOpacity={0.8}
            >
              <Icon name={ICONS.REFRESH} size={16} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>
                {config.retryText}
              </Text>
            </TouchableOpacity>
          )}

          {onSecondaryAction && secondaryActionText && (
            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: colors.gray500 }]}
              onPress={onSecondaryAction}
              activeOpacity={0.8}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
                {secondaryActionText}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

interface NetworkErrorStateProps {
  onRetry?: () => void;
  onGoOffline?: () => void;
}

export const NetworkErrorState: React.FC<NetworkErrorStateProps> = ({
  onRetry,
  onGoOffline,
}) => (
  <EnhancedErrorState
    type="network"
    onRetry={onRetry}
    onSecondaryAction={onGoOffline}
    secondaryActionText="Browse Offline"
  />
);

interface AuthErrorStateProps {
  onSignIn?: () => void;
  onSkip?: () => void;
}

export const AuthErrorState: React.FC<AuthErrorStateProps> = ({
  onSignIn,
  onSkip,
}) => (
  <EnhancedErrorState
    type="auth"
    onRetry={onSignIn}
    retryText="Sign In"
    onSecondaryAction={onSkip}
    secondaryActionText="Continue as Guest"
  />
);

interface EmptyContentStateProps {
  title?: string;
  message?: string;
  onRefresh?: () => void;
  onExplore?: () => void;
}

export const EmptyContentState: React.FC<EmptyContentStateProps> = ({
  title,
  message,
  onRefresh,
  onExplore,
}) => (
  <EnhancedErrorState
    type="empty"
    title={title}
    message={message}
    onRetry={onRefresh}
    retryText="Refresh"
    onSecondaryAction={onExplore}
    secondaryActionText="Explore Content"
  />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  content: {
    alignItems: 'center',
    maxWidth: 320,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconText: {
    fontSize: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,
    minWidth: 160,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 160,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default EnhancedErrorState;