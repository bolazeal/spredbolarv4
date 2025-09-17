// Design Tokens - Comprehensive design system tokens for Spred app

// Color System
export const ColorTokens = {
  // Primary Brand Colors
  primary: {
    50: '#FFF8F0',
    100: '#FFE6D6',
    200: '#FFC4A6',
    300: '#FF9B76',
    400: '#FF7145',
    500: '#F45303', // Main brand color
    600: '#E04C02',
    700: '#CB4402',
    800: '#B73C01',
    900: '#A23401',
  },

  // Secondary Colors
  secondary: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#D69E2E', // Main secondary color - Deep Amber
    600: '#B45309',
    700: '#92400E',
    800: '#78350F',
    900: '#451A03',
  },

  // Neutral Colors (Grayscale)
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0A0A0A',
  },

  // Semantic Colors
  semantic: {
    success: {
      50: '#F0FDF4',
      500: '#22C55E',
      600: '#16A34A',
      700: '#15803D',
    },
    warning: {
      50: '#FFFBEB',
      500: '#D69E2E', // Using secondary color
      600: '#B45309',
      700: '#92400E',
    },
    error: {
      50: '#FEF2F2',
      500: '#EF4444',
      600: '#DC2626',
      700: '#B91C1C',
    },
    info: {
      50: '#EFF6FF',
      500: '#3B82F6',
      600: '#2563EB',
      700: '#1D4ED8',
    },
  },

  // Background Colors
  background: {
    primary: '#1A1A1A', // Dark Theme Background
    secondary: '#2A2A2A',
    tertiary: '#3A3A3A',
    surface: '#343333', // Card Surface
    surfaceElevated: '#404040',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },

  // Border Colors
  border: {
    default: 'rgba(255, 255, 255, 0.1)',
    subtle: 'rgba(255, 255, 255, 0.05)',
    focus: 'rgba(244, 83, 3, 0.5)',
    disabled: 'rgba(255, 255, 255, 0.2)',
  },

  // Text Colors
  text: {
    primary: '#FFFFFF',
    secondary: '#E0E0E0',
    tertiary: '#A0A0A0',
    disabled: '#666666',
    inverse: '#000000',
    onColor: '#FFFFFF',
  },
} as const;

// Typography System
export const TypographyTokens = {
  // Font Families
  families: {
    sans: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },

  // Font Sizes (px)
  sizes: {
    xxs: 11,
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },

  // Font Weights
  weights: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  // Line Heights (relative to font size)
  lineHeights: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Letter Spacing
  letterSpacing: {
    tighter: '-0.025em',
    tight: '-0.01em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Text Styles
  styles: {
    heading: {
      fontSize: '2xl',
      fontWeight: 'bold',
      lineHeight: 'tight',
      letterSpacing: 'tighter',
    },
    title: {
      fontSize: 'xl',
      fontWeight: 'semibold',
      lineHeight: 'snug',
    },
    subtitle: {
      fontSize: 'lg',
      fontWeight: 'medium',
      lineHeight: 'snug',
    },
    body: {
      fontSize: 'base',
      fontWeight: 'normal',
      lineHeight: 'normal',
    },
    caption: {
      fontSize: 'sm',
      fontWeight: 'normal',
      lineHeight: 'normal',
    },
    label: {
      fontSize: 'xs',
      fontWeight: 'medium',
      lineHeight: 'tight',
      letterSpacing: 'wide',
    },
  },
} as const;

// Spacing System
export const SpacingTokens = {
  // Base spacing unit (px)
  base: 4,

  // Spacing scale (px)
  px: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96],

  // Named spacing
  named: {
    none: 0,
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
    '4xl': 80,
    '5xl': 96,
    '6xl': 128,
    '7xl': 160,
    '8xl': 192,
    '9xl': 224,
    '10xl': 256,
  },

  // Component spacing
  components: {
    // Buttons
    button: {
      paddingX: 'md',
      paddingY: 'sm',
      gap: 'sm',
    },
    // Cards
    card: {
      padding: 'md',
      gap: 'md',
    },
    // Forms
    form: {
      gap: 'sm',
      labelGap: 'xs',
      inputPadding: 'md',
    },
    // Layout
    layout: {
      gap: 'lg',
      sectionGap: 'xl',
      pagePadding: 'md',
    },
  },
} as const;

// Shadow System
export const ShadowTokens = {
  // Shadow opacity levels
  opacity: {
    light: 0.1,
    medium: 0.2,
    heavy: 0.3,
  },

  // Shadow sizes
  sizes: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },

  // Component shadows
  components: {
    card: 'md',
    button: 'sm',
    modal: 'lg',
    header: 'sm',
    dropdown: 'md',
  },
} as const;

// Border Radius System
export const RadiusTokens = {
  sizes: {
    none: 0,
    xxs: 2,
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 20,
    '3xl': 24,
    full: 9999,
  },

  // Component border radius
  components: {
    button: 'md',
    card: 'lg',
    input: 'sm',
    modal: 'xl',
    avatar: 'full',
    badge: 'xs',
  },
} as const;

// Transition System
export const TransitionTokens = {
  durations: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
  },

  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  // Component transitions
  components: {
    button: 'normal easeInOut',
    modal: 'slow easeInOut',
    dropdown: 'fast easeOut',
    hover: 'fast easeInOut',
  },
} as const;

// Z-Index System
export const ZIndexTokens = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  notification: 1080,
} as const;

// Breakpoint System
export const BreakpointTokens = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// Export all tokens
export const DesignTokens = {
  colors: ColorTokens,
  typography: TypographyTokens,
  spacing: SpacingTokens,
  shadows: ShadowTokens,
  radius: RadiusTokens,
  transitions: TransitionTokens,
  zIndex: ZIndexTokens,
  breakpoints: BreakpointTokens,
} as const;