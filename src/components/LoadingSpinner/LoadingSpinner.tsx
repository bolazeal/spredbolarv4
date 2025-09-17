import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { CustomText } from '../CustomText';
import { useTheme } from '../../theme';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
  accessibilityLabel?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color,
  message,
  fullScreen = false,
  accessibilityLabel = 'Loading'
}) => {
  const { colors } = useTheme();
  const spinnerColor = color || '#F45303';

  const containerStyle = fullScreen
    ? [styles.container, styles.fullScreen]
    : styles.container;

  return (
    <View
      style={containerStyle}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: true }}
    >
      <ActivityIndicator
        size={size}
        color={spinnerColor}
        accessibilityLabel={`${accessibilityLabel} indicator`}
      />
      {message && (
        <CustomText
          style={[styles.message, { color: colors.text }]}
          fontSize={14}
        >
          {message}
        </CustomText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  message: {
    marginTop: 12,
    textAlign: 'center',
  },
});

export default LoadingSpinner;