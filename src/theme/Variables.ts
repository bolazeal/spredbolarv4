/**
 * This file contains the application's variables.
 *
 * Define color, sizes, etc. here instead of duplicating them throughout the components.
 * That allows to change them more easily later on.
 */

import { ThemeNavigationColors } from '../../@types/theme';

/**
 * Colors
 */
export const Colors = {
  transparent: 'rgba(0,0,0,0)',
  white: '#ffffff',
  black: '#000000',

  // Grayscale
  gray100: '#F5F5F5',
  gray300: '#E0E0E0',
  gray500: '#A1A1A1',
  gray700: '#4D4D4D',
  gray900: '#212121',

  // Primary Color (Spred Orange)
  primary: '#F45303',
  primary500: '#F45303',
  primary700: '#E55A2B',
  primary900: '#CC4A21',

  // Secondary Color (Deep Amber)
  secondary: '#D69E2E',
  secondary500: '#D69E2E',
  secondary700: '#B45309',
  secondary900: '#92400E',

  // Semantic Colors
  text: '#FFFFFF', // White text for dark theme
  textLight: '#FFFFFF', // White for text on dark backgrounds
  textSecondary: '#E0E0E0', // Light gray for secondary text
  textMuted: '#A0A0A0', // Muted gray for less important text
  textGray400: '#A1A1A1', // Gray text variant
  background: '#1A1A1A', // Dark theme background
  backgroundLight: '#2A2A2A', // Lighter dark for cards/sections
  surface: '#343333', // Card surface
  cardBackground: '#343333', // Card background
  overlay: 'rgba(0, 0, 0, 0.6)', // Dark overlay for hero section

  // Border and divider colors
  border: 'rgba(255, 255, 255, 0.1)', // Subtle borders
  divider: 'rgba(255, 255, 255, 0.05)', // Very subtle dividers

  onPrimary: '#FFFFFF', // Text/icons on primary color
  onSecondary: '#FFFFFF', // Text/icons on secondary color
  onSurface: '#FFFFFF', // Text/icons on surface color
  onBackground: '#FFFFFF', // Text/icons on background color

  error: '#dc3545',
  onError: '#FFFFFF',
  success: '#28a745',
  onSuccess: '#FFFFFF',

  // Component Specific Colors (can be refactored later)
  inputBackground: '#FFFFFF',
  circleButtonBackground: '#E1E1EF',
  circleButtonColor: '#44427D',
};

export const NavigationColors: Partial<ThemeNavigationColors> = {
  primary: Colors.primary500,
  background: Colors.background,
  card: Colors.surface,
};

/**
 * FontSize
 */
export const FontSize = {
  tiny: 12,
  small: 14,
  regular: 16,
  medium: 18,
  large: 20,
  xlarge: 24,
  xxlarge: 28,
  hero: 32,
};

/**
 * Spacing System
 */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

/**
 * Metrics Sizes
 */
const tiny = 10;
const small = tiny * 2; // 20
const regular = tiny * 3; // 30
const large = regular * 2; // 60
export const MetricsSizes = {
  tiny,
  small,
  regular,
  large,
};

export default {
  Colors,
  NavigationColors,
  FontSize,
  Spacing,
  MetricsSizes,
};
