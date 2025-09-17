import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS, IconName } from '../../constants/icons'; // Fixed: import IconName

interface ImprovedErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
  showIcon?: boolean;
  iconName?: IconName; // Fixed: use IconName type instead of string
  type?: 'network' | 'content' | 'generic';
}

export const ImprovedErrorState: React.FC<ImprovedErrorStateProps> = ({
  title,
  message,
  onRetry,
  retryText = 'Try Again',
  showIcon = true,
  iconName,
  type = 'generic'
}) => {
  const { colors } = useTheme();

  const getErrorConfig = () => {
    switch (type) {
      case 'network':
        return {
          icon: ICONS.WIFI, // Fixed: use WIFI instead of WIFI_OFF
          defaultTitle: 'Connection Problem',
          defaultMessage: 'Please check your internet connection and try again.'
        };
      case 'content':
        return {
          icon: ICONS.FILM, // Fixed: removed || 'film' as it's not an IconName
          defaultTitle: 'No Content Available',
          defaultMessage: 'We couldn\'t find any content to show right now.'
        };
      default:
        return {
          icon: ICONS.ALERT, // Fixed: removed || 'alert-circle' as it's not an IconName
          defaultTitle: 'Something went wrong',
          defaultMessage: 'An unexpected error occurred. Please try again.'
        };
    }
  };

  const config = getErrorConfig();

  return (
    <View style={styles.container}>
      {showIcon && (
        <View style={[styles.iconContainer, { backgroundColor: colors.gray700 }]}>
          <Icon 
            name={iconName || config.icon} 
            size={32} 
            color={colors.textMuted} 
          />
        </View>
      )}
      
      <CustomText
        style={[styles.title, { color: colors.text }]}
        fontWeight="bold"
        fontSize={18}
      >
        {title || config.defaultTitle}
      </CustomText>
      
      <CustomText
        style={[styles.message, { color: colors.textSecondary }]}
        fontSize={14}
      >
        {message || config.defaultMessage}
      </CustomText>
      
      {onRetry && (
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary500 }]}
          onPress={onRetry}
          activeOpacity={0.8}
          accessibilityLabel={retryText}
          accessibilityRole="button"
        >
          <CustomText
            style={[styles.retryText, { color: colors.onPrimary }]}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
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
    maxWidth: 280,
  },
  retryButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  retryText: {
    textAlign: 'center',
  },
});

export default ImprovedErrorState;