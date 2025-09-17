// Style utilities for the design system

import { DesignTokens } from '../tokens';
import { SpacingScale, ColorScale } from '../types';

// Spacing utilities
export const spacing = {
  // Get spacing value by name
  get: (value: SpacingScale): number => DesignTokens.spacing.named[value],

  // Create margin/padding styles
  margin: (value: SpacingScale) => ({ margin: spacing.get(value) }),
  marginTop: (value: SpacingScale) => ({ marginTop: spacing.get(value) }),
  marginRight: (value: SpacingScale) => ({ marginRight: spacing.get(value) }),
  marginBottom: (value: SpacingScale) => ({ marginBottom: spacing.get(value) }),
  marginLeft: (value: SpacingScale) => ({ marginLeft: spacing.get(value) }),
  marginHorizontal: (value: SpacingScale) => ({
    marginHorizontal: spacing.get(value),
  }),
  marginVertical: (value: SpacingScale) => ({
    marginVertical: spacing.get(value),
  }),

  padding: (value: SpacingScale) => ({ padding: spacing.get(value) }),
  paddingTop: (value: SpacingScale) => ({ paddingTop: spacing.get(value) }),
  paddingRight: (value: SpacingScale) => ({ paddingRight: spacing.get(value) }),
  paddingBottom: (value: SpacingScale) => ({ paddingBottom: spacing.get(value) }),
  paddingLeft: (value: SpacingScale) => ({ paddingLeft: spacing.get(value) }),
  paddingHorizontal: (value: SpacingScale) => ({
    paddingHorizontal: spacing.get(value),
  }),
  paddingVertical: (value: SpacingScale) => ({
    paddingVertical: spacing.get(value),
  }),

  // Gap utilities
  gap: (value: SpacingScale) => ({ gap: spacing.get(value) }),
  rowGap: (value: SpacingScale) => ({ rowGap: spacing.get(value) }),
  columnGap: (value: SpacingScale) => ({ columnGap: spacing.get(value) }),
} as const;

// Color utilities
export const color = {
  // Get color by path (e.g., 'primary.500', 'text.primary')
  get: (path: string): string => {
    const parts = path.split('.');
    let current: any = DesignTokens.colors;

    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        console.warn(`Color path "${path}" not found, falling back to primary.500`);
        return DesignTokens.colors.primary[500];
      }
    }

    return current;
  },

  // Brand colors
  primary: DesignTokens.colors.primary[500], // Spred Orange (#F45303)
  secondary: DesignTokens.colors.secondary[500], // Deep Amber (#D69E2E)

  // Text colors
  text: {
    primary: DesignTokens.colors.text.primary, // White (#FFFFFF)
    secondary: DesignTokens.colors.text.secondary, // Light gray (#E0E0E0)
    tertiary: DesignTokens.colors.text.tertiary, // Muted gray (#A0A0A0)
    disabled: DesignTokens.colors.text.disabled, // Disabled gray (#666666)
    inverse: DesignTokens.colors.text.inverse, // Black (#000000)
  },

  // Background colors
  background: {
    primary: DesignTokens.colors.background.primary, // Dark theme (#1A1A1A)
    secondary: DesignTokens.colors.background.secondary, // Slightly lighter (#2A2A2A)
    tertiary: DesignTokens.colors.background.tertiary, // Even lighter (#3A3A3A)
    surface: DesignTokens.colors.background.surface, // Card surface (#343333)
    overlay: DesignTokens.colors.background.overlay, // Semi-transparent black
  },

  // Border colors
  border: {
    default: DesignTokens.colors.border.default, // Subtle white border
    subtle: DesignTokens.colors.border.subtle, // Very subtle border
    focus: DesignTokens.colors.border.focus, // Primary color focus
    disabled: DesignTokens.colors.border.disabled, // Disabled border
  },
} as const;

// Border radius utilities
export const radius = {
  get: (size: keyof typeof DesignTokens.radius.sizes): number =>
    DesignTokens.radius.sizes[size],

  xs: () => ({ borderRadius: radius.get('xs') }),
  sm: () => ({ borderRadius: radius.get('sm') }),
  md: () => ({ borderRadius: radius.get('md') }),
  lg: () => ({ borderRadius: radius.get('lg') }),
  xl: () => ({ borderRadius: radius.get('xl') }),
  full: () => ({ borderRadius: radius.get('full') }),
} as const;

// Shadow utilities
export const shadow = {
  get: (size: keyof typeof DesignTokens.shadows.sizes) => {
    const shadowStyle = DesignTokens.shadows.sizes[size];
    return {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: DesignTokens.shadows.opacity.medium,
      shadowRadius: 4,
      elevation: 2,
    };
  },

  none: () => shadow.get('none'),
  sm: () => shadow.get('sm'),
  md: () => shadow.get('md'),
  lg: () => shadow.get('lg'),
  xl: () => shadow.get('xl'),
  '2xl': () => shadow.get('2xl'),
} as const;

// Typography utilities
export const typography = {
  // Font sizes
  fontSize: (size: keyof typeof DesignTokens.typography.sizes) => ({
    fontSize: DesignTokens.typography.sizes[size],
  }),

  // Font weights
  fontWeight: (weight: keyof typeof DesignTokens.typography.weights) => ({
    fontWeight: DesignTokens.typography.weights[weight],
  }),

  // Line heights
  lineHeight: (height: keyof typeof DesignTokens.typography.lineHeights) => ({
    lineHeight: DesignTokens.typography.lineHeights[height],
  }),

  // Letter spacing
  letterSpacing: (spacing: keyof typeof DesignTokens.typography.letterSpacing) => ({
    letterSpacing: DesignTokens.typography.letterSpacing[spacing],
  }),

  // Font family
  fontFamily: (family: keyof typeof DesignTokens.typography.families) => ({
    fontFamily: DesignTokens.typography.families[family],
  }),

  // Typography presets
  heading1: () => ({
    ...typography.fontSize('4xl'),
    ...typography.fontWeight('bold'),
    ...typography.lineHeight('tight'),
    ...typography.letterSpacing('tighter'),
  }),

  heading2: () => ({
    ...typography.fontSize('3xl'),
    ...typography.fontWeight('semibold'),
    ...typography.lineHeight('snug'),
    ...typography.letterSpacing('tight'),
  }),

  heading3: () => ({
    ...typography.fontSize('2xl'),
    ...typography.fontWeight('semibold'),
    ...typography.lineHeight('snug'),
  }),

  title: () => ({
    ...typography.fontSize('xl'),
    ...typography.fontWeight('medium'),
    ...typography.lineHeight('snug'),
  }),

  subtitle: () => ({
    ...typography.fontSize('lg'),
    ...typography.fontWeight('medium'),
    ...typography.lineHeight('snug'),
  }),

  body: () => ({
    ...typography.fontSize('base'),
    ...typography.fontWeight('normal'),
    ...typography.lineHeight('normal'),
  }),

  caption: () => ({
    ...typography.fontSize('sm'),
    ...typography.fontWeight('normal'),
    ...typography.lineHeight('normal'),
  }),

  label: () => ({
    ...typography.fontSize('xs'),
    ...typography.fontWeight('medium'),
    ...typography.lineHeight('tight'),
    ...typography.letterSpacing('wide'),
  }),
} as const;

// Layout utilities
export const layout = {
  // Flex utilities
  flex: {
    center: () => ({
      justifyContent: 'center',
      alignItems: 'center',
    }),
    between: () => ({
      justifyContent: 'space-between',
      alignItems: 'center',
    }),
    around: () => ({
      justifyContent: 'space-around',
      alignItems: 'center',
    }),
    evenly: () => ({
      justifyContent: 'space-evenly',
      alignItems: 'center',
    }),
    start: () => ({
      justifyContent: 'flex-start',
      alignItems: 'center',
    }),
    end: () => ({
      justifyContent: 'flex-end',
      alignItems: 'center',
    }),
  },

  // Position utilities
  position: {
    absolute: () => ({ position: 'absolute' as const }),
    relative: () => ({ position: 'relative' as const }),
    absoluteFill: () => ({
      position: 'absolute' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    }),
  },

  // Size utilities
  size: {
    full: () => ({ width: '100%', height: '100%' }),
    fullWidth: () => ({ width: '100%' }),
    fullHeight: () => ({ height: '100%' }),
    square: (size: number) => ({ width: size, height: size }),
  },
} as const;

// Responsive utilities
export const responsive = {
  // Breakpoint helpers
  isMobile: () => {
    // This would typically use Dimensions API
    return true; // Simplified for now
  },

  isTablet: () => {
    return false; // Simplified for now
  },

  isDesktop: () => {
    return false; // Simplified for now
  },

  // Conditional styles based on breakpoint
  useBreakpoint: (styles: any) => {
    // This would typically use a hook to get current breakpoint
    return styles.mobile || styles; // Simplified for now
  },
} as const;

// Animation utilities
export const animation = {
  // Transition helpers
  transition: (
    property: string,
    duration: keyof typeof DesignTokens.transitions.durations = 'normal',
    easing: keyof typeof DesignTokens.transitions.easing = 'easeInOut'
  ) => ({
    transitionProperty: property,
    transitionDuration: DesignTokens.transitions.durations[duration],
    transitionTimingFunction: DesignTokens.transitions.easing[easing],
  }),

  // Common transitions
  fadeIn: () => ({
    opacity: 0,
    transform: [{ translateY: 10 }],
  }),

  fadeOut: () => ({
    opacity: 1,
    transform: [{ translateY: 0 }],
  }),
} as const;

// Export all utilities
export const styleUtils = {
  spacing,
  color,
  radius,
  shadow,
  typography,
  layout,
  responsive,
  animation,
} as const;