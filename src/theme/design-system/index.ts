// Spred Design System - Comprehensive design system exports

// Tokens and Foundation
export * from './tokens';

// Types and Interfaces
export * from './types';

// Core Components
export * from './components';

// Context and Hooks
export { default as DesignSystemProvider } from './context/DesignSystemContext';
export {
  useDesignSystem,
  useTheme,
  useSpacing,
  useColor,
  useShadow,
  useRadius,
} from './context/DesignSystemContext';

// Utilities and Helpers
export * from './utils';

// Legacy exports for backward compatibility
export * from '../Variables';

// Design System utilities
export const DesignSystem = {
  tokens: require('./tokens').DesignTokens,
  components: {
    Text: require('./components/DesignText').default,
    Button: require('./components/DesignButton').default,
    Card: require('./components/DesignCard').default,
    Input: require('./components/DesignInput').default,
  },
  hooks: {
    useDesignSystem: require('./context/DesignSystemContext').useDesignSystem,
    useTheme: require('./context/DesignSystemContext').useTheme,
    useSpacing: require('./context/DesignSystemContext').useSpacing,
    useColor: require('./context/DesignSystemContext').useColor,
  },
  utils: require('./utils').styleUtils,
};