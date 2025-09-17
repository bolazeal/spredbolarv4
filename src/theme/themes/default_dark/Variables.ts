import { ThemeNavigationColors } from '../../../../@types/theme';

/**
 * Colors for Dark Theme (Streaming App)
 */
export const Colors = {
  transparent: 'rgba(0,0,0,0)',
  white: '#ffffff',
  black: '#000000',

  // Grayscale for Dark Theme
  gray100: '#2A2A2A', // Dark card background
  gray300: '#404040', // Slightly lighter dark
  gray500: '#A1A1A1', // Medium gray for secondary text
  gray700: '#E0E0E0', // Light gray for primary text
  gray900: '#F5F5F5', // Near white for emphasis

  // Primary Color (Spred Orange for streaming)
  primary: '#FF6B35', // Main brand color
  primary500: '#FF6B35',
  primary700: '#E55A2B', // Darker orange for pressed states
  primary900: '#CC4A21', // Darkest orange

  // Secondary Color (Complementary blue)
  secondary500: '#2196F3',
  secondary700: '#1976D2',
  secondary900: '#115293',

  // Semantic Colors for Dark Theme
  text: '#FFFFFF', // Primary text color (white)
  textLight: '#FFFFFF', // Light text variant
  textSecondary: '#E0E0E0', // Secondary text (light gray)
  textMuted: '#A0A0A0', // Muted text for less important content
  textGray400: '#A1A1A1', // Alternative gray text
  
  background: '#1a1a1a', // Main app background (very dark)
  backgroundLight: '#2a2a2a', // Lighter variant for sections
  surface: '#2a2a2a', // Card/component background
  cardBackground: '#2a2a2a', // Explicit card background
  overlay: 'rgba(0, 0, 0, 0.6)', // Dark overlay for modals/hero
  
  // Border and divider colors
  border: 'rgba(255, 255, 255, 0.1)', // Subtle borders
  divider: 'rgba(255, 255, 255, 0.05)', // Very subtle dividers

  // On-color variants (text/icons on colored backgrounds)
  onPrimary: '#FFFFFF',
  onSecondary: '#FFFFFF',
  onSurface: '#FFFFFF',
  onBackground: '#FFFFFF',

  // Status colors
  error: '#dc3545',
  onError: '#FFFFFF',
  success: '#28a745',
  onSuccess: '#FFFFFF',
  warning: '#ffc107',
  onWarning: '#000000',
  info: '#17a2b8',
  onInfo: '#FFFFFF',

  // Component Specific Colors
  inputBackground: '#3a3a3a', // Dark input fields
  inputBorder: 'rgba(255, 255, 255, 0.2)', // Input borders
  circleButtonBackground: '#2a2a2a',
  circleButtonColor: '#FFFFFF',
  
  // Progress and loading
  progressBackground: 'rgba(255, 255, 255, 0.3)',
  progressForeground: '#FF6B35',
  
  // Shadows (for elevation)
  shadow: 'rgba(0, 0, 0, 0.3)',
  shadowLight: 'rgba(0, 0, 0, 0.1)',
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
  tiny: 14,
  small: 16,
  regular: 20,
  large: 40,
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
  MetricsSizes,
};
