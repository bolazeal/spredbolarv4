import { DefaultTheme } from 'react-native-paper';
import { Colors, FontSize, Spacing } from './Variables';

export const SpredPaperTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.white,
    secondary: Colors.primary500,
    background: Colors.background,
    surface: Colors.surface,
    error: Colors.error,
    onPrimary: Colors.black,
    onSecondary: Colors.onSecondary,
    onBackground: Colors.onBackground,
    onSurface: Colors.onSurface,
    accent: Colors.primary500,
    placeholder: Colors.textMuted,
    backdrop: 'rgba(0, 0, 0, 0.6)',
    notification: Colors.primary500,
    disabled: Colors.textMuted,
    text: Colors.text,
    border: Colors.border,
    card: Colors.surface,
  },
  fonts: {
    regular: {
      fontFamily: 'Roboto',
      fontWeight: '400' as const,
    },
    medium: {
      fontFamily: 'Roboto',
      fontWeight: '500' as const,
    },
    light: {
      fontFamily: 'Roboto',
      fontWeight: '300' as const,
    },
    thin: {
      fontFamily: 'Roboto',
      fontWeight: '100' as const,
    },
    // React Native Paper specific variants
    titleLarge: {
      fontFamily: 'Roboto',
      fontWeight: 'bold' as const,
    },
    titleMedium: {
      fontFamily: 'Roboto',
      fontWeight: '500' as const,
    },
    titleSmall: {
      fontFamily: 'Roboto',
      fontWeight: '400' as const,
    },
    bodyLarge: {
      fontFamily: 'Roboto',
      fontWeight: '400' as const,
    },
    bodyMedium: {
      fontFamily: 'Roboto',
      fontWeight: '400' as const,
    },
    bodySmall: {
      fontFamily: 'Roboto',
      fontWeight: '400' as const,
    },
    labelLarge: {
      fontFamily: 'Roboto',
      fontWeight: '500' as const,
    },
    labelMedium: {
      fontFamily: 'Roboto',
      fontWeight: '500' as const,
    },
    labelSmall: {
      fontFamily: 'Roboto',
      fontWeight: '500' as const,
    },
  },
  spacing: {
    small: Spacing.sm,
    medium: Spacing.md,
    large: Spacing.lg,
    extraLarge: Spacing.xl,
  },
  roundness: 8,
  animation: {
    scale: 1.0,
  },
};

export const ComponentStyles = {
  Appbar: {
    backgroundColor: Colors.background,
    elevation: 4,
  },
  Card: {
    backgroundColor: Colors.surface,
    borderRadius: 8,
    elevation: 2,
  },
  Button: {
    backgroundColor: Colors.primary500,
    borderRadius: 4,
  },
  TextInput: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    textColor: Colors.text,
    placeholderColor: Colors.textMuted,
  },
  Chip: {
    backgroundColor: Colors.gray700,
    textColor: Colors.text,
  },
  Surface: {
    backgroundColor: Colors.surface,
  },
};

export const Typography = {
  h1: {
    fontSize: FontSize.hero,
    fontWeight: '300' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: FontSize.xxlarge,
    fontWeight: '300' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: FontSize.xlarge,
    fontWeight: '400' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: FontSize.large,
    fontWeight: '500' as const,
    lineHeight: 28,
  },
  h5: {
    fontSize: FontSize.regular,
    fontWeight: '500' as const,
    lineHeight: 24,
  },
  h6: {
    fontSize: FontSize.small,
    fontWeight: '500' as const,
    lineHeight: 20,
  },
  body1: {
    fontSize: FontSize.regular,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body2: {
    fontSize: FontSize.small,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  button: {
    fontSize: FontSize.small,
    fontWeight: '500' as const,
    letterSpacing: 1.25,
    lineHeight: 16,
  },
  caption: {
    fontSize: FontSize.tiny,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  overline: {
    fontSize: FontSize.tiny,
    fontWeight: '400' as const,
    letterSpacing: 1.5,
    lineHeight: 16,
  },
};

export default SpredPaperTheme;