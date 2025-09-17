import React, { useState } from 'react';
import { TextInput, TextInputProps, View, StyleSheet } from 'react-native';
import { DesignTokens } from '../tokens';
import { FormFieldProps, InputVariant } from '../types';
import DesignText from './DesignText';

interface DesignInputProps extends TextInputProps, FormFieldProps {
  variant?: InputVariant;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const DesignInput: React.FC<DesignInputProps> = ({
  variant = 'default',
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  // Get input styles based on variant
  const getInputStyles = (variant: InputVariant, isFocused: boolean, hasError: boolean) => {
    const { colors, radius, spacing } = DesignTokens;

    const baseStyles = {
      borderRadius: radius.sizes.sm, // Using direct value for input radius
      fontSize: DesignTokens.typography.sizes.base,
      paddingVertical: spacing.named.md,
      paddingHorizontal: spacing.named.md,
      borderWidth: 1,
    };

    let borderColor = colors.border.default;
    let backgroundColor = colors.background.surface;

    if (hasError) {
      borderColor = colors.semantic.error[500];
    } else if (isFocused) {
      borderColor = colors.primary[500];
    }

    switch (variant) {
      case 'filled':
        return {
          ...baseStyles,
          backgroundColor: colors.background.secondary,
          borderColor: 'transparent',
          borderWidth: 0,
        };
      case 'outlined':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor,
        };
      case 'underlined':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor,
          borderWidth: 0,
          borderBottomWidth: 2,
          borderRadius: 0,
          paddingHorizontal: 0,
          paddingVertical: spacing.named.sm,
        };
      case 'default':
      default:
        return {
          ...baseStyles,
          backgroundColor,
          borderColor,
        };
    }
  };

  const inputStyles = getInputStyles(variant, isFocused, !!error);
  const textColor = DesignTokens.colors.text.primary;
  const errorColor = DesignTokens.colors.semantic.error[500];

  return (
    <View style={{ marginBottom: DesignTokens.spacing.named.md }}>
      {label && (
        <DesignText
          variant="label"
          style={{ marginBottom: DesignTokens.spacing.named.xs }}
          color={error ? errorColor : textColor}
        >
          {label}
          {required && <DesignText color={errorColor}> *</DesignText>}
        </DesignText>
      )}

      <View style={{ position: 'relative' }}>
        {leftIcon && (
          <View
            style={{
              position: 'absolute',
              left: DesignTokens.spacing.named.md,
              top: '50%',
              transform: [{ translateY: -12 }],
              zIndex: 1,
            }}
          >
            {leftIcon}
          </View>
        )}

        <TextInput
          style={[
            inputStyles,
            {
              color: textColor,
              paddingLeft: leftIcon ? DesignTokens.spacing.named.xl : inputStyles.paddingHorizontal,
              paddingRight: rightIcon ? DesignTokens.spacing.named.xl : inputStyles.paddingHorizontal,
              opacity: disabled ? 0.5 : 1,
            },
            style,
          ]}
          placeholderTextColor={DesignTokens.colors.text.disabled}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          editable={!disabled}
          {...props}
        />

        {rightIcon && (
          <View
            style={{
              position: 'absolute',
              right: DesignTokens.spacing.named.md,
              top: '50%',
              transform: [{ translateY: -12 }],
              zIndex: 1,
            }}
          >
            {rightIcon}
          </View>
        )}
      </View>

      {(error || helperText) && (
        <DesignText
          variant="caption"
          style={{ marginTop: DesignTokens.spacing.named.xs }}
          color={error ? errorColor : DesignTokens.colors.text.tertiary}
        >
          {error || helperText}
        </DesignText>
      )}
    </View>
  );
};

export default DesignInput;