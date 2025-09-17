import React from 'react';
import { Image, View } from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseComponentProps, AvatarVariant } from '../types';
import DesignText from './DesignText';

interface DesignAvatarProps extends BaseComponentProps {
  variant?: AvatarVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  source?: { uri: string };
  name?: string;
  fallback?: string;
}

const DesignAvatar: React.FC<DesignAvatarProps> = ({
  variant = 'circle',
  size = 'md',
  source,
  name,
  fallback,
  style,
  ...props
}) => {
  // Get size styles
  const getSizeStyles = () => {
    const sizes = {
      xs: 24,
      sm: 32,
      md: 40,
      lg: 48,
      xl: 64,
    };

    const baseStyles = {
      width: sizes[size],
      height: sizes[size],
    };

    const { radius } = DesignTokens;
    const borderStyles = {
      circle: {
        borderRadius: sizes[size] / 2,
      },
      rounded: {
        borderRadius: radius.sizes.md,
      },
      square: {
        borderRadius: radius.sizes.sm,
      },
    };

    return {
      ...baseStyles,
      ...borderStyles[variant],
    };
  };

  // Get fallback text
  const getFallbackText = () => {
    if (fallback) return fallback;
    if (name) {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
    }
    return '?';
  };

  // Get background color for fallback
  const getFallbackColor = () => {
    const colors = DesignTokens.colors;
    if (name) {
      const colorsForFallback = [
        colors.primary[500],
        colors.secondary[500],
        colors.semantic.success[500],
        colors.semantic.warning[500],
        colors.semantic.error[500],
        colors.semantic.info[500],
      ];
      const index = name.charCodeAt(0) % colorsForFallback.length;
      return colorsForFallback[index];
    }
    return colors.border.default;
  };

  const avatarStyles = getSizeStyles();
  const fallbackText = getFallbackText();
  const fallbackColor = getFallbackColor();

  return (
    <View style={[avatarStyles, { backgroundColor: fallbackColor, justifyContent: 'center', alignItems: 'center' }, style]} {...props}>
      {source ? (
        <Image
          source={source}
          style={{ width: '100%', height: '100%', borderRadius: avatarStyles.borderRadius }}
          resizeMode="cover"
        />
      ) : (
        <DesignText
          variant={size === 'xs' ? 'caption' : 'label'}
          color="#FFFFFF"
          style={{ fontWeight: '600' }}
        >
          {fallbackText}
        </DesignText>
      )}
    </View>
  );
};

export default DesignAvatar;