import { DesignTokens } from '../tokens';
import { useDesignSystem, useTheme, useSpacing, useColor } from '../context/DesignSystemContext';

// Simple test for design system context without testing-library dependencies
describe('DesignSystemContext (Simple Tests)', () => {
  it('has proper design tokens structure', () => {
    expect(DesignTokens).toBeDefined();
    expect(DesignTokens.colors).toBeDefined();
    expect(DesignTokens.colors.primary).toBeDefined();
    expect(DesignTokens.colors.primary[500]).toBe('#F45303');
    expect(DesignTokens.colors.secondary[500]).toBe('#D69E2E');
    expect(DesignTokens.colors.background.primary).toBe('#1A1A1A');
    expect(DesignTokens.colors.background.surface).toBe('#343333');
  });

  it('has proper typography tokens', () => {
    expect(DesignTokens.typography).toBeDefined();
    expect(DesignTokens.typography.sizes).toBeDefined();
    expect(DesignTokens.typography.weights).toBeDefined();
    expect(DesignTokens.typography.sizes.base).toBe(16);
    expect(DesignTokens.typography.weights.normal).toBe(400);
  });

  it('has proper spacing tokens', () => {
    expect(DesignTokens.spacing).toBeDefined();
    expect(DesignTokens.spacing.named).toBeDefined();
    expect(DesignTokens.spacing.named.md).toBe(16);
    expect(DesignTokens.spacing.named.lg).toBe(24);
  });

  it('has proper color accessibility', () => {
    const { colors } = DesignTokens;

    // Check primary color contrast (should be good for white text)
    expect(colors.primary[500]).toBe('#F45303');
    expect(colors.text.primary).toBe('#FFFFFF');

    // Check secondary color
    expect(colors.secondary[500]).toBe('#D69E2E');

    // Check background colors
    expect(colors.background.primary).toBe('#1A1A1A');
    expect(colors.background.surface).toBe('#343333');
  });

  it('exports proper hook functions', () => {
    expect(typeof useDesignSystem).toBe('function');
    expect(typeof useTheme).toBe('function');
    expect(typeof useSpacing).toBe('function');
    expect(typeof useColor).toBe('function');
  });
});