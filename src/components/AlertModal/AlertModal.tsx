import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { useTheme } from '../../theme';
import { Icon } from '../Icon';
import { ICONS, IconName } from '../../constants/icons';
import { CustomText } from '../CustomText/CustomText';

interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

interface AlertModalProps {
  visible: boolean;
  title: string;
  message?: string;
  buttons?: AlertButton[];
  icon?: IconName;
  iconColor?: string;
  onDismiss?: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  visible,
  title,
  message,
  buttons = [{ text: 'OK', style: 'default' }],
  icon,
  iconColor,
  onDismiss,
}) => {
  const { colors } = useTheme();
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  const dynamicStyles = StyleSheet.create({
    container: {
      width: screenWidth * 0.85,
      maxWidth: 400,
      borderRadius: 20,
      padding: 24,
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.3,
          shadowRadius: 20,
        },
        android: {
          elevation: 24,
        },
      }),
    },
  });
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 65,
          friction: 7,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 65,
          friction: 7,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const getButtonStyle = (style?: string) => {
    switch (style) {
      case 'destructive':
        return styles.destructiveButton;
      case 'cancel':
        return styles.cancelButton;
      default:
        return styles.defaultButton;
    }
  };

  const getButtonTextStyle = (style?: string) => {
    switch (style) {
      case 'destructive':
        return styles.destructiveButtonText;
      case 'cancel':
        return styles.cancelButtonText;
      default:
        return styles.defaultButtonText;
    }
  };

  const handleButtonPress = (button: AlertButton) => {
    button.onPress?.();
    onDismiss?.();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            dynamicStyles.container,
            {
              backgroundColor: colors.background,
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          {/* Icon */}
          {icon && (
            <View style={styles.iconContainer}>
              <Icon
                name={icon}
                size={48}
                color={iconColor || colors.primary500}
              />
            </View>
          )}

          {/* Title */}
          <CustomText style={[styles.title, { color: colors.text }]} fontSize={20} fontWeight="bold">
            {title}
          </CustomText>

          {/* Message */}
          {message && (
            <CustomText style={[styles.message, { color: colors.textSecondary }]} fontSize={16}>
              {message}
            </CustomText>
          )}

          {/* Buttons */}
          <View style={[styles.buttonContainer, buttons.length === 1 && styles.singleButton]}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.button,
                  getButtonStyle(button.style),
                  buttons.length > 2 && styles.smallButton,
                ]}
                onPress={() => handleButtonPress(button)}
                activeOpacity={0.8}
              >
                <CustomText
                  style={[
                    styles.buttonText,
                    getButtonTextStyle(button.style),
                  ]}
                  fontSize={16}
                  fontWeight="600"
                >
                  {button.text}
                </CustomText>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

// Hook for easier usage
export const useAlertModal = () => {
  const [alertState, setAlertState] = React.useState<{
    visible: boolean;
    title: string;
    message?: string;
    buttons?: AlertButton[];
    icon?: IconName;
    iconColor?: string;
  }>({
    visible: false,
    title: '',
  });

  const showAlert = (config: Omit<AlertModalProps, 'visible' | 'onDismiss'>) => {
    setAlertState({
      ...config,
      visible: true,
    });
  };

  const hideAlert = () => {
    setAlertState(prev => ({ ...prev, visible: false }));
  };

  return {
    alertState,
    showAlert,
    hideAlert,
    AlertModal: (props: Partial<AlertModalProps>) => (
      <AlertModal
        {...alertState}
        {...props}
        onDismiss={hideAlert}
      />
    ),
  };
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  singleButton: {
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  smallButton: {
    flex: 0,
    minWidth: 80,
  },
  defaultButton: {
    backgroundColor: '#FF6B35',
  },
  cancelButton: {
    backgroundColor: '#666',
  },
  destructiveButton: {
    backgroundColor: '#FF4444',
  },
  buttonText: {
    textAlign: 'center',
  },
  defaultButtonText: {
    color: '#FFFFFF',
  },
  cancelButtonText: {
    color: '#FFFFFF',
  },
  destructiveButtonText: {
    color: '#FFFFFF',
  },
});

export default AlertModal;