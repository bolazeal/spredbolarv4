import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { DesignTokens } from '../tokens';
import { BaseTextProps, TypographyVariant } from '../types';

const DesignText: React.FC<BaseTextProps> = ({
  variant = 'body',
  color,
  align = 'left',
  style,
  children,
  ...props
}) => {
  // Get typography styles based on variant
  const getTypographyStyles = (variant: TypographyVariant) => {
    const { typography } = DesignTokens;

    switch (variant) {
      case 'heading-1':
        return {
          fontSize: typography.sizes['6xl'],
          fontWeight: typography.weights.bold,
          lineHeight: typography.lineHeights.tight,
          letterSpacing: typography.letterSpacing.tighter,
        };
      case 'heading-2':
        return {
          fontSize: typography.sizes['5xl'],
          fontWeight: typography.weights.bold,
          lineHeight: typography.lineHeights.tight,
          letterSpacing: typography.letterSpacing.tighter,
        };
      case 'heading-3':
        return {
          fontSize: typography.sizes['4xl'],
          fontWeight: typography.weights.semibold,
          lineHeight: typography.lineHeights.snug,
          letterSpacing: typography.letterSpacing.tight,
        };
      case 'title':
        return {
          fontSize: typography.sizes['3xl'],
          fontWeight: typography.weights.semibold,
          lineHeight: typography.lineHeights.snug,
        };
      case 'subtitle':
        return {
          fontSize: typography.sizes['2xl'],
          fontWeight: typography.weights.medium,
          lineHeight: typography.lineHeights.snug,
        };
      case 'body':
        return {
          fontSize: typography.sizes.base,
          fontWeight: typography.weights.normal,
          lineHeight: typography.lineHeights.normal,
        };
      case 'caption':
        return {
          fontSize: typography.sizes.sm,
          fontWeight: typography.weights.normal,
          lineHeight: typography.lineHeights.normal,
        };
      case 'label':
        return {
          fontSize: typography.sizes.xs,
          fontWeight: typography.weights.medium,
          lineHeight: typography.lineHeights.tight,
          letterSpacing: typography.letterSpacing.wide,
        };
      case 'overline':
        return {
          fontSize: typography.sizes.xxs,
          fontWeight: typography.weights.semibold,
          lineHeight: typography.lineHeights.tight,
          letterSpacing: typography.letterSpacing.wider,
          textTransform: 'uppercase' as const,
        };
      default:
        return {
          fontSize: typography.sizes.base,
          fontWeight: typography.weights.normal,
          lineHeight: typography.lineHeights.normal,
        };
    }
  };

  // Default color based on theme
  const defaultColor = color || DesignTokens.colors.text.primary;

  return (
    <RNText
      style={[
        getTypographyStyles(variant),
        {
          color: defaultColor,
          textAlign: align,
          fontFamily: DesignTokens.typography.families.sans,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default DesignText;