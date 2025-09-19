import { StyleSheet } from 'react-native';

export const DesignTokens = {
  colors: {
    primary: {
      50: '#E0F2FE',
      100: '#BAE6FD',
      200: '#7DD3FC',
      300: '#38BDF8',
      400: '#0EA5E9',
      500: '#0284C7',
      600: '#0369A1',
      700: '#075985',
      800: '#0C4A6E',
      900: '#082F49',
    },
    background: '#F2F2F7',
    surface: '#FFFFFF',
    text: '#000000',
    textSecondary: '#3C3C43',
    textMuted: '#8E8E93',
    border: '#C6C6C8',
    card: '#FFFFFF',
    notification: '#FF3B30',
    successBackground: '#34C759',
    errorBackground: '#FF3B30',
    warningBackground: '#FF9500',
    infoBackground: '#5AC8FA',
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    gray100: '#F2F2F7',
    gray300: '#C6C6C8',
    gray500: '#8E8E93',
    gray700: '#3C3C43',
    gray900: '#1C1C1E',
    primary500: '#007AFF',
    primary700: '#0051D5',
    primary900: '#003087',
    circleButtonColor: '#FFFFFF',
    placeholder: '#C6C6C8',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System-Medium',
      bold: 'System-Bold',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32,
    },
    fontWeight: {
      regular: '400',
      medium: '500',
      bold: '700',
    },
  },
  radius: {
    sizes: {
      xs: 4,
      sm: 8,
      md: 12,
      lg: 16,
      xl: 20,
      xxl: 24,
      full: 9999,
    },
  },
  shadows: {
    sizes: {
      sm: 2,
      md: 4,
      lg: 8,
    },
    opacity: {
      light: 0.1,
      medium: 0.2,
      heavy: 0.3,
    },
  },
  transitions: {
    duration: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
    },
  },
} as const;

export const {
  colors,
  spacing,
  typography,
  radius,
  shadows,
  transitions,
} = DesignTokens;

export const DesignSystemStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sizes.md,
    padding: spacing.md,
  },
  button: {
    backgroundColor: colors.primary[500],
    borderRadius: radius.sizes.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium as any,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sizes.md,
    padding: spacing.md,
    fontSize: typography.fontSize.md,
    color: colors.text,
  },
});