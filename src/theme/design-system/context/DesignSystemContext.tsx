import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { DesignTokens } from '../tokens';
import { ThemeConfig, ThemeMode, StyleHelpers, ComponentFactory } from '../types';

// Design System Context
interface DesignSystemContextType {
  theme: ThemeConfig;
  helpers: StyleHelpers;
  components: ComponentFactory;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDarkMode: boolean;
}

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

// Style helpers implementation
const createStyleHelpers = (theme: ThemeConfig): StyleHelpers => ({
  spacing: (value: keyof typeof DesignTokens.spacing.named) =>
    DesignTokens.spacing.named[value],

  color: (path: string) => {
    // Simple path resolution for colors (e.g., 'primary.500', 'text.primary')
    const parts = path.split('.');
    let current: any = theme.colors;

    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        // Fallback to primary color
        return theme.colors.primary[500];
      }
    }

    return current;
  },

  shadow: (size: keyof typeof DesignTokens.shadows.sizes) => ({
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: DesignTokens.shadows.opacity.medium,
    shadowRadius: 4,
    elevation: 2,
  }),

  radius: (size: keyof typeof DesignTokens.radius.sizes) =>
    DesignTokens.radius.sizes[size],
});

// Component factory (simplified for now)
const createComponentFactory = (): ComponentFactory => ({
  createButton: () => React.createElement('div'),
  createText: () => React.createElement('div'),
  createCard: () => React.createElement('div'),
  createInput: () => React.createElement('div'),
});

// Create theme configuration based on mode
const createThemeConfig = (mode: ThemeMode): ThemeConfig => {
  const isDarkMode = mode === 'dark' || (mode === 'system' && false); // System mode would use device preference

  // For now, we'll use the same colors for both modes
  // In a real implementation, you'd have different color schemes
  return {
    mode,
    colors: DesignTokens.colors,
    typography: DesignTokens.typography,
    spacing: DesignTokens.spacing,
    shadows: DesignTokens.shadows,
    radius: DesignTokens.radius,
    transitions: DesignTokens.transitions,
  };
};

export const DesignSystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('dark'); // Default to dark mode for Spred
  const [theme, setTheme] = useState<ThemeConfig>(() => createThemeConfig('dark'));
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const newTheme = createThemeConfig(mode);
    setTheme(newTheme);
    setIsDarkMode(mode === 'dark' || (mode === 'system' && false));
  }, [mode]);

  const helpers = useMemo(() => createStyleHelpers(theme), [theme]);
  const components = useMemo(() => createComponentFactory(), []);

  const value = useMemo(
    () => ({
      theme,
      helpers,
      components,
      mode,
      setMode,
      isDarkMode,
    }),
    [theme, helpers, components, mode, isDarkMode]
  );

  return (
    <DesignSystemContext.Provider value={value}>
      {children}
    </DesignSystemContext.Provider>
  );
};

// Hook to use design system
export const useDesignSystem = () => {
  const context = useContext(DesignSystemContext);
  if (!context) {
    throw new Error('useDesignSystem must be used within a DesignSystemProvider');
  }
  return context;
};

// Individual hooks for specific functionality
export const useTheme = () => {
  const { theme, mode, setMode, isDarkMode } = useDesignSystem();
  return { theme, mode, setMode, isDarkMode };
};

export const useSpacing = () => {
  const { helpers } = useDesignSystem();
  return helpers.spacing;
};

export const useColor = () => {
  const { helpers } = useDesignSystem();
  return helpers.color;
};

export const useShadow = () => {
  const { helpers } = useDesignSystem();
  return helpers.shadow;
};

export const useRadius = () => {
  const { helpers } = useDesignSystem();
  return helpers.radius;
};

export default DesignSystemProvider;