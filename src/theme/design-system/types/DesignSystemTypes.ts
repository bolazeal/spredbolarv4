// TypeScript Types for Design System Components

import React from 'react';
import { ViewProps, TextProps, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import { DesignTokens } from '../tokens';

// Base component props interfaces
export interface BaseComponentProps {
  style?: ViewStyle;
  testID?: string;
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

export interface BaseTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
}

export interface BaseButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
}

// Button variants
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive';

export type ButtonSize =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl';

// Typography variants
export type TypographyVariant =
  | 'heading-1'
  | 'heading-2'
  | 'heading-3'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'label'
  | 'overline';

// Card variants
export type CardVariant =
  | 'default'
  | 'elevated'
  | 'outlined'
  | 'filled';

// Input variants
export type InputVariant =
  | 'default'
  | 'filled'
  | 'outlined'
  | 'underlined';

// Badge variants
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

// Avatar variants
export type AvatarVariant =
  | 'circle'
  | 'rounded'
  | 'square';

// Theme modes
export type ThemeMode = 'light' | 'dark' | 'system';

// Spacing scale
export type SpacingScale = keyof typeof DesignTokens.spacing.named;

// Color scale
export type ColorScale = keyof typeof DesignTokens.colors.primary;

// Component size presets
export interface SizePresets {
  padding: SpacingScale;
  margin: SpacingScale;
  fontSize: keyof typeof DesignTokens.typography.sizes;
  borderRadius: keyof typeof DesignTokens.radius.sizes;
}

// Theme configuration
export interface ThemeConfig {
  mode: ThemeMode;
  colors: typeof DesignTokens.colors;
  typography: typeof DesignTokens.typography;
  spacing: typeof DesignTokens.spacing;
  shadows: typeof DesignTokens.shadows;
  radius: typeof DesignTokens.radius;
  transitions: typeof DesignTokens.transitions;
}

// Style helpers
export interface StyleHelpers {
  spacing: (value: SpacingScale) => number;
  color: (path: string) => string;
  shadow: (size: keyof typeof DesignTokens.shadows.sizes) => ViewStyle;
  radius: (size: keyof typeof DesignTokens.radius.sizes) => number;
}

// Component factory types
export interface ComponentFactory {
  createButton: (props: BaseButtonProps) => React.ReactElement;
  createText: (props: BaseTextProps) => React.ReactElement;
  createCard: (props: BaseComponentProps) => React.ReactElement;
  createInput: (props: any) => React.ReactElement;
}

// Design system context
export interface DesignSystemContext {
  theme: ThemeConfig;
  helpers: StyleHelpers;
  components: ComponentFactory;
}

// Responsive breakpoints
export interface ResponsiveBreakpoints {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

// Responsive utilities
export interface ResponsiveUtils {
  useBreakpoint: () => keyof ResponsiveBreakpoints;
  useMediaQuery: (query: string) => boolean;
  isMobile: () => boolean;
  isTablet: () => boolean;
  isDesktop: () => boolean;
}

// Animation types
export interface AnimationProps {
  duration?: keyof typeof DesignTokens.transitions.durations;
  easing?: keyof typeof DesignTokens.transitions.easing;
  delay?: number;
}

// Layout types
export interface LayoutProps {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
  gap?: SpacingScale;
}

// Grid types
export interface GridProps extends LayoutProps {
  cols?: number;
  spacing?: SpacingScale;
  children?: React.ReactNode;
}

// Form field types
export interface FormFieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
}

// Modal types
export interface ModalProps extends BaseComponentProps {
  visible: boolean;
  onClose?: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closable?: boolean;
  maskClosable?: boolean;
  children?: React.ReactNode;
}

// Loading spinner types
export interface LoadingSpinnerProps extends BaseComponentProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  variant?: 'default' | 'dots' | 'bars' | 'pulse';
}

// Progress bar types
export interface ProgressBarProps extends BaseComponentProps {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
  variant?: 'default' | 'indeterminate' | 'circular';
}

// Tooltip types
export interface TooltipProps extends BaseComponentProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click' | 'focus';
  children?: React.ReactNode;
}

