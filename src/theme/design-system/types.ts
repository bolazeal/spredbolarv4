import { ColorValue, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { DesignTokens } from './tokens';

export type ThemeMode = 'light' | 'dark' | 'system';

export type DesignSystemColors = typeof DesignTokens.colors;
export type DesignSystemSpacing = typeof DesignTokens.spacing;
export type DesignSystemTypography = typeof DesignTokens.typography;
export type DesignSystemRadius = typeof DesignTokens.radius;
export type DesignSystemShadow = typeof DesignTokens.shadow;

export interface ThemeConfig {
  mode: ThemeMode;
  colors: DesignSystemColors;
  typography: DesignSystemTypography;
  spacing: DesignSystemSpacing;
  shadows: DesignSystemShadow;
  radius: DesignSystemRadius;
  transitions: any;
}

export interface StyleHelpers {
  spacing: (value: keyof typeof DesignTokens.spacing) => number;
  color: (path: string) => string;
  shadow: (size: keyof typeof DesignTokens.shadow) => any;
  radius: (size: keyof typeof DesignTokens.radius) => number;
}

export interface ComponentFactory {
  createButton: () => any;
  createText: () => any;
  createCard: () => any;
  createInput: () => any;
}

export interface DesignSystemContextType {
  theme: ThemeConfig;
  helpers: StyleHelpers;
  components: ComponentFactory;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDarkMode: boolean;
}

export interface DesignSystemProps {
  theme?: ThemeConfig;
  style?: ViewStyle | TextStyle | ImageStyle;
  children?: React.ReactNode;
}