import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseComponentProps, CardVariant } from '../types';

interface DesignCardProps extends BaseComponentProps {
  variant?: CardVariant;
  padding?: keyof typeof DesignTokens.spacing.named;
  children?: React.ReactNode;
}

const DesignCard: React.FC<DesignCardProps> = ({
  variant = 'default',
  padding = 'md',
  children,
  style,
  ...props
}) => {
  // Get card styles based on variant
  const getCardStyles = (variant: CardVariant) => {
    const { colors, radius, shadows } = DesignTokens;

    const baseStyles = {
      borderRadius: radius.sizes.lg, // Using direct value for card radius
      backgroundColor: colors.background.surface,
    };

    switch (variant) {
      case 'default':
        return {
          ...baseStyles,
          backgroundColor: colors.background.surface,
          borderColor: colors.border.default,
          borderWidth: 1,
          ...shadows.sizes.sm,
        };
      case 'elevated':
        return {
          ...baseStyles,
          backgroundColor: colors.background.surfaceElevated,
          ...shadows.sizes.md,
        };
      case 'outlined':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor: colors.border.default,
          borderWidth: 1,
        };
      case 'filled':
        return {
          ...baseStyles,
          backgroundColor: colors.background.secondary,
          borderColor: 'transparent',
        };
      default:
        return baseStyles;
    }
  };

  const paddingValue = DesignTokens.spacing.named[padding];

  return (
    <View
      style={[
        getCardStyles(variant),
        {
          padding: paddingValue,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

export default DesignCard;