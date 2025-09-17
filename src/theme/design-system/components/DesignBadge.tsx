import React from 'react';
import { View, TextProps } from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseComponentProps, BadgeVariant } from '../types';
import DesignText from './DesignText';

interface DesignBadgeProps extends BaseComponentProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

const DesignBadge: React.FC<DesignBadgeProps> = ({
  variant = 'default',
  size = 'md',
  children,
  style,
  ...props
}) => {
  // Get badge styles based on variant
  const getBadgeStyles = (variant: BadgeVariant) => {
    const { colors, radius } = DesignTokens;

    const baseStyles = {
      borderRadius: radius.sizes.sm,
      paddingHorizontal: DesignTokens.spacing.named.sm,
      paddingVertical: DesignTokens.spacing.named.xs,
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyles,
          backgroundColor: colors.primary[500],
        };
      case 'secondary':
        return {
          ...baseStyles,
          backgroundColor: colors.secondary[500],
        };
      case 'success':
        return {
          ...baseStyles,
          backgroundColor: colors.semantic.success[500],
        };
      case 'warning':
        return {
          ...baseStyles,
          backgroundColor: colors.semantic.warning[500],
        };
      case 'error':
        return {
          ...baseStyles,
          backgroundColor: colors.semantic.error[500],
        };
      case 'info':
        return {
          ...baseStyles,
          backgroundColor: colors.semantic.info[500],
        };
      case 'default':
      default:
        return {
          ...baseStyles,
          backgroundColor: colors.border.default,
        };
    }
  };

  // Get text size based on badge size
  const getTextSize = () => {
    switch (size) {
      case 'sm':
        return 'caption';
      case 'lg':
        return 'body';
      case 'md':
      default:
        return 'label';
    }
  };

  const badgeStyles = getBadgeStyles(variant);
  const textColor = variant === 'default' ? colors.text.secondary : colors.text.onColor;

  return (
    <View style={[badgeStyles, style]} {...props}>
      <DesignText
        variant={getTextSize() as any}
        color={textColor}
        style={{ textAlign: 'center' }}
      >
        {children}
      </DesignText>
    </View>
  );
};

export default DesignBadge;