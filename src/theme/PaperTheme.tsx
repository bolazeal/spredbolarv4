import { DefaultTheme } from 'react-native-paper';

export const PaperTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#E50914',
    accent: '#FFA500',
    background: '#000000',
    surface: '#1a1a1a',
    error: '#FF0000',
    text: '#FFFFFF',
    onSurface: '#FFFFFF',
    onBackground: '#FFFFFF',
    placeholder: '#999999',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    disabled: '#666666',
    notification: '#E50914',
  },
  fonts: {
    thin: {
      fontFamily: 'System',
      fontWeight: '100',
    },
    light: {
      fontFamily: 'System',
      fontWeight: '300',
    },
    regular: {
      fontFamily: 'System',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: 'bold',
    },
    italic: {
      fontFamily: 'System',
      fontStyle: 'italic',
    },
    black: {
      fontFamily: 'System',
      fontWeight: '900',
    },
    // React Native Paper specific variants
    titleLarge: {
      fontFamily: 'System',
      fontWeight: 'bold',
    },
    titleMedium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    titleSmall: {
      fontFamily: 'System',
      fontWeight: 'normal',
    },
    bodyLarge: {
      fontFamily: 'System',
      fontWeight: 'normal',
    },
    bodyMedium: {
      fontFamily: 'System',
      fontWeight: 'normal',
    },
    bodySmall: {
      fontFamily: 'System',
      fontWeight: 'normal',
    },
    labelLarge: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    labelMedium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    labelSmall: {
      fontFamily: 'System',
      fontWeight: '500',
    },
  },
  animation: {
    scale: 1.0,
  },
  roundness: 2,
  version: 3,
} as const;

export type PaperThemeType = typeof PaperTheme;