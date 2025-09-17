import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseComponentProps } from '../types';
import DesignText from './DesignText';

interface DesignProgressProps extends BaseComponentProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showLabel?: boolean;
  variant?: 'default' | 'indeterminate';
}

const DesignProgress: React.FC<DesignProgressProps> = ({
  value,
  max = 100,
  size = 'md',
  color,
  showLabel = false,
  variant = 'default',
  style,
  ...props
}) => {
  // Get size styles
  const getSizeStyles = () => {
    const sizes = {
      sm: { height: 4, borderRadius: 2 },
      md: { height: 8, borderRadius: 4 },
      lg: { height: 12, borderRadius: 6 },
    };
    return sizes[size];
  };

  // Calculate progress percentage
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  // Get progress color
  const progressColor = color || DesignTokens.colors.primary[500];

  const sizeStyles = getSizeStyles();
  const trackColor = DesignTokens.colors.border.default;

  return (
    <View style={style} {...props}>
      {showLabel && (
        <DesignText variant="caption" style={{ marginBottom: DesignTokens.spacing.named.xs }}>
          {Math.round(percentage)}%
        </DesignText>
      )}

      <View
        style={[
          sizeStyles,
          {
            backgroundColor: trackColor,
            overflow: 'hidden',
          },
        ]}
      >
        {variant === 'default' && (
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: progressColor,
                width: `${percentage}%`,
                transform: [{ translateX: -100 * (1 - percentage / 100) }],
              },
            ]}
          />
        )}

        {variant === 'indeterminate' && (
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: progressColor,
                width: '50%',
              },
              {
                animation: 'indeterminate 1s infinite linear',
              },
            ]}
          />
        )}
      </View>
    </View>
  );
};

export default DesignProgress;