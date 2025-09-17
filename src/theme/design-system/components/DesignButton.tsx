import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseButtonProps, ButtonVariant, ButtonSize } from '../types';
import DesignText from './DesignText';

const DesignButton: React.FC<BaseButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  style,
  ...props
}) => {
  // Get button styles based on variant
  const getButtonStyles = (variant: ButtonVariant) => {
    const { colors, radius } = DesignTokens;

    const baseStyles = {
      borderRadius: radius.sizes.md, // Using direct value for button radius
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      flexDirection: 'row' as const,
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyles,
          backgroundColor: colors.primary[500],
          borderColor: 'transparent',
        };
      case 'secondary':
        return {
          ...baseStyles,
          backgroundColor: colors.secondary[500],
          borderColor: 'transparent',
        };
      case 'outline':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor: colors.primary[500],
          borderWidth: 1,
        };
      case 'ghost':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor: 'transparent',
        };
      case 'link':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
          paddingVertical: 0,
        };
      case 'destructive':
        return {
          ...baseStyles,
          backgroundColor: colors.semantic.error[500],
          borderColor: 'transparent',
        };
      default:
        return baseStyles;
    }
  };

  // Get text color based on variant
  const getTextColor = (variant: ButtonVariant) => {
    const { colors } = DesignTokens;

    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'destructive':
        return colors.text.onColor;
      case 'outline':
      case 'ghost':
      case 'link':
        return colors.primary[500];
      default:
        return colors.text.primary;
    }
  };

  // Get size styles
  const getSizeStyles = (size: ButtonSize) => {
    const { spacing, typography } = DesignTokens;

    switch (size) {
      case 'xs':
        return {
          paddingHorizontal: spacing.named.sm,
          paddingVertical: spacing.named.xs,
          fontSize: typography.sizes.xs,
        };
      case 'sm':
        return {
          paddingHorizontal: spacing.named.md,
          paddingVertical: spacing.named.sm,
          fontSize: typography.sizes.sm,
        };
      case 'md':
        return {
          paddingHorizontal: spacing.named.lg,
          paddingVertical: spacing.named.md,
          fontSize: typography.sizes.base,
        };
      case 'lg':
        return {
          paddingHorizontal: spacing.named.xl,
          paddingVertical: spacing.named.lg,
          fontSize: typography.sizes.lg,
        };
      case 'xl':
        return {
          paddingHorizontal: spacing.named['2xl'],
          paddingVertical: spacing.named.xl,
          fontSize: typography.sizes.xl,
        };
      default:
        return getSizeStyles('md');
    }
  };

  const buttonStyles = getButtonStyles(variant);
  const sizeStyles = getSizeStyles(size);
  const textColor = getTextColor(variant);

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        buttonStyles,
        sizeStyles,
        {
          opacity: isDisabled ? 0.5 : 1,
        },
        style,
      ]}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={textColor}
          style={{ marginHorizontal: DesignTokens.spacing.named.sm }}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <View style={{ marginRight: DesignTokens.spacing.named.sm }}>
              {icon}
            </View>
          )}
          <DesignText
            variant="label"
            color={textColor}
            style={[
              {
                fontSize: sizeStyles.fontSize,
                fontWeight: DesignTokens.typography.weights.medium,
              },
            ]}
          >
            {children}
          </DesignText>
          {icon && iconPosition === 'right' && (
            <View style={{ marginLeft: DesignTokens.spacing.named.sm }}>
              {icon}
            </View>
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

export default DesignButton;