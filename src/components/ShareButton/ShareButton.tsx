import React, { useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { Icon } from '../Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useDeepLink } from '../../hooks/useDeepLink';
import { ShareableContent } from '../../services/DeepLinkService';

interface ShareButtonProps {
  content: ShareableContent;
  style?: ViewStyle;
  iconSize?: number;
  iconColor?: string;
  showText?: boolean;
  onShareSuccess?: () => void;
  onShareError?: (error: string) => void;
}

const ShareButton: React.FC<ShareButtonProps> = ({
  content,
  style,
  iconSize = 24,
  iconColor = '#F45303',
  showText = false,
  onShareSuccess,
  onShareError,
}) => {
  const [isSharing, setIsSharing] = useState(false);
  const { shareContent } = useDeepLink();

  const handleShare = async () => {
    if (isSharing) return;

    setIsSharing(true);
    try {
      const success = await shareContent(content);
      if (success) {
        onShareSuccess?.();
      } else {
        const error = 'Failed to share content';
        onShareError?.(error);
        Alert.alert('Share Failed', error);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      onShareError?.(errorMessage);
      Alert.alert('Share Error', errorMessage);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={handleShare}
      disabled={isSharing}
    >
      {isSharing ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        <>
          <Icon name={ICONS.SHARE} size={iconSize} color={iconColor} />
          {showText && <Icon name={ICONS.CHEVRON_RIGHT} size={16} color="#666" style={styles.textIcon} />}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.2)',
  },
  textIcon: {
    marginLeft: 4,
  },
});

export default ShareButton;
export type { ShareButtonProps };