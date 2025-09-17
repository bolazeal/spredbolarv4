import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import Logo from './Logo/Logo';

/**
 * Spred Original Design Component
 *
 * This component implements the design from:
 * https://www.figma.com/design/Mf2xgaUb1W8Ka3buShbmSc/Spred-Original?node-id=2011-719
 *
 * Implemented using Chakra UI v3 design tokens with React Native components.
 * Follows Chakra UI spacing, colors, and design principles.
 */

// Chakra UI v3 Design Tokens
const chakraTokens = {
  colors: {
    primary: '#F45303', // Brand primary color
    gray: {
      50: '#F7FAFC',
      100: '#EDF2F7',
      200: '#E2E8F0',
      300: '#CBD5E0',
      400: '#A0AEC0',
      500: '#718096',
      600: '#4A5568',
      700: '#2D3748',
      800: '#1A202C',
      900: '#171923',
    },
    white: '#FFFFFF',
  },
  space: {
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
  },
  radii: {
    md: 12,
    lg: 16,
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  fontWeights: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  lineHeights: {
    normal: 1.5,
    tight: 1.25,
  },
};

interface SpredOriginalDesignProps {
  onGetStartedPress?: () => void;
  onSignInPress?: () => void;
}

const SpredOriginalDesign: React.FC<SpredOriginalDesignProps> = ({
  onGetStartedPress = () => {},
  onSignInPress = () => {}
}) => {
  // Get dimensions inside the component for better testability
  const { width } = Dimensions.get('window');

  // Calculate responsive sizes using Chakra breakpoints
  const isTablet = width > 768;
  const illustrationSize = isTablet ? width * 0.5 : width * 0.7;
  const titleSize = isTablet ? chakraTokens.fontSizes['3xl'] : chakraTokens.fontSizes['2xl'];
  const subtitleSize = isTablet ? chakraTokens.fontSizes.lg : chakraTokens.fontSizes.md;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text
          style={styles.logoText}
          accessibilityRole="header"
          accessibilityLabel="Spred logo"
        >
          SPRED
        </Text>
      </View>

      <View style={styles.mainContent}>
        <Logo width={illustrationSize} height={illustrationSize * 0.33} />

        <Text
          style={[styles.title, { fontSize: titleSize }]}
          accessibilityRole="header"
        >
          Welcome to Spred
        </Text>
        <Text
          style={[styles.subtitle, { fontSize: subtitleSize }]}
          accessibilityRole="text"
        >
          Share videos, photos, and files with friends instantly. No internet required.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onGetStartedPress}
          accessibilityRole="button"
          accessibilityLabel="Get started"
          accessibilityHint="Navigate to registration screen"
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onSignInPress}
          accessibilityRole="button"
          accessibilityLabel="Sign in"
          accessibilityHint="Navigate to sign in screen"
        >
          <Text style={styles.secondaryButtonText}>I already have an account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: chakraTokens.colors.white,
  },
  contentContainer: {
    flexGrow: 1,
    padding: chakraTokens.space[5], // 20
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: chakraTokens.space[10], // 40
    marginBottom: chakraTokens.space[8], // 32, adjusted for Chakra spacing
  },
  logoText: {
    fontSize: chakraTokens.fontSizes['2xl'], // 24, adjusted
    fontWeight: chakraTokens.fontWeights.extrabold,
    color: chakraTokens.colors.primary,
    letterSpacing: 1,
  },
  mainContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: chakraTokens.fontWeights.bold,
    color: chakraTokens.colors.gray[700],
    textAlign: 'center',
    marginBottom: chakraTokens.space[4], // 16
  },
  subtitle: {
    color: chakraTokens.colors.gray[500],
    textAlign: 'center',
    lineHeight: chakraTokens.lineHeights.normal * chakraTokens.fontSizes.md, // Approximate
    marginBottom: chakraTokens.space[10], // 40
    paddingHorizontal: chakraTokens.space[5], // 20
  },
  buttonContainer: {
    width: '100%',
    marginBottom: chakraTokens.space[10], // 40
  },
  primaryButton: {
    backgroundColor: chakraTokens.colors.primary,
    borderRadius: chakraTokens.radii.md, // 12
    paddingVertical: chakraTokens.space[4], // 16
    alignItems: 'center',
    marginBottom: chakraTokens.space[4], // 16
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  primaryButtonText: {
    color: chakraTokens.colors.white,
    fontSize: chakraTokens.fontSizes.md, // 16
    fontWeight: chakraTokens.fontWeights.semibold,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: chakraTokens.colors.gray[200],
    borderRadius: chakraTokens.radii.md, // 12
    paddingVertical: chakraTokens.space[4], // 16
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: chakraTokens.colors.gray[500],
    fontSize: chakraTokens.fontSizes.md, // 16
    fontWeight: chakraTokens.fontWeights.semibold,
  },
});

export default SpredOriginalDesign;