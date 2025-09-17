// PlayVideos Screen Constants
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Colors
export const COLORS = {
  primary: '#f45103',
  background: '#1a1a1a',
  surface: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#cccccc',
  textMuted: '#b0b0b0',
  textLight: '#e0e0e0',
  border: '#333333',
  overlay: 'rgba(0, 0, 0, 0.7)',
  backButton: 'rgba(255, 255, 255, 0.2)',
  success: '#4CAF50',
  successBackground: '#2d5a2d',
} as const;

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

// Typography
export const TYPOGRAPHY = {
  fontSize: {
    xs: 9,
    sm: 10,
    md: 12,
    lg: 14,
    xl: 16,
    xxl: 18,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
} as const;

// Tabs
export const TABS = ['ABOUT', 'CASTS & BTS', 'COMMENTS'] as const;

// Screen Dimensions
export const DIMENSIONS = {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
} as const;

// Animation
export const ANIMATION = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  DELAY: {
    SHORT: 1500,
    NORMAL: 2000,
  },
} as const;