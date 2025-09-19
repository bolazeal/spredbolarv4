/**
 * This file contains all application's style relative to fonts
 */
import { StyleSheet } from 'react-native';
import { ThemeVariables } from '../../@types/theme';

// Temporary fix for missing properties
interface ExtendedThemeVariables extends ThemeVariables {
  FontSize: {
    hero: number;
    xxlarge: number;
    xlarge: number;
    medium: number;
    regular: number;
    small: number;
    tiny: number;
  };
  Colors: ThemeVariables;
}

export default function ({ FontSize, Colors }: ExtendedThemeVariables) {
  const baseLineHeight = FontSize.regular * 1.5;

  return StyleSheet.create({
    // Headings
    h1: {
      fontSize: FontSize.hero,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: FontSize.hero * 1.2,
    },
    h2: {
      fontSize: FontSize.xxlarge,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: FontSize.xxlarge * 1.2,
    },
    h3: {
      fontSize: FontSize.xlarge,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: FontSize.xlarge * 1.2,
    },
    // Homepage specific styles
    heroTitle: {
      fontSize: FontSize.hero,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: FontSize.hero * 1.1,
      textShadowColor: 'rgba(0, 0, 0, 0.8)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    sectionTitle: {
      fontSize: FontSize.medium,
      fontWeight: 'bold',
      color: Colors.text,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    h4: {
      fontSize: FontSize.regular * 1.2,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: baseLineHeight * 1.2,
    },
    h5: {
      fontSize: FontSize.regular,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: baseLineHeight,
    },
    h6: {
      fontSize: FontSize.small,
      fontWeight: 'bold',
      color: Colors.text,
      lineHeight: baseLineHeight * 0.8,
    },

    // Body Text
    body1: {
      fontSize: FontSize.regular,
      color: Colors.text,
      lineHeight: FontSize.regular * 1.4,
    },
    body2: {
      fontSize: FontSize.small,
      color: Colors.textSecondary,
      lineHeight: FontSize.small * 1.4,
    },

    // Other Text Styles
    caption: {
      fontSize: FontSize.tiny,
      color: Colors.textMuted,
      lineHeight: FontSize.tiny * 1.3,
    },
    buttonText: {
      fontSize: FontSize.regular,
      fontWeight: 'bold',
      color: Colors.white,
    },
    // Navigation and UI text
    tabText: {
      fontSize: FontSize.small,
      fontWeight: '600',
      color: Colors.textSecondary,
    },
    tabTextActive: {
      fontSize: FontSize.small,
      fontWeight: '600',
      color: Colors.primary500,
    },
    navText: {
      fontSize: FontSize.tiny,
      fontWeight: '500',
      color: Colors.textSecondary,
    },
    navTextActive: {
      fontSize: FontSize.tiny,
      fontWeight: '500',
      color: Colors.primary500,
    },

    // Utility Styles
    textCenter: {
      textAlign: 'center',
    },
    textJustify: {
      textAlign: 'justify',
    },
    textLeft: {
      textAlign: 'left',
    },
    textRight: {
      textAlign: 'right',
    },
    textError: {
      color: Colors.error,
    },
    textSuccess: {
      color: Colors.success,
    },
    textPrimary: {
      color: Colors.primary500,
    },
    textLight: {
      color: Colors.textLight,
    },
    textUppercase: {
      textTransform: 'uppercase',
    },
    textCapitalize: {
      textTransform: 'capitalize',
    },
    textLowercase: {
      textTransform: 'lowercase',
    },

    // Custom Fonts (if applicable)
    textVideo: {
      fontFamily: 'Roboto',
    },
    textLobster: {
      fontFamily: 'lobster',
      fontWeight: 'normal',
    },
  });
}
