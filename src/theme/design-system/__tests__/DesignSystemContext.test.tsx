import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { useDesignSystem, useTheme, useSpacing, useColor } from '../context/DesignSystemContext';
import { DesignSystemProvider } from '../context/DesignSystemContext';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <DesignSystemProvider>{children}</DesignSystemProvider>
);

describe('DesignSystemContext', () => {
  it('provides design system context', () => {
    const { result } = renderHook(() => useDesignSystem(), {
      wrapper: TestWrapper,
    });

    expect(result.current).toBeDefined();
    expect(result.current.theme).toBeDefined();
    expect(result.current.helpers).toBeDefined();
    expect(result.current.components).toBeDefined();
    expect(result.current.mode).toBeDefined();
    expect(result.current.setMode).toBeDefined();
    expect(result.current.isDarkMode).toBeDefined();
  });

  it('provides theme hook', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: TestWrapper,
    });

    expect(result.current.theme).toBeDefined();
    expect(result.current.mode).toBeDefined();
    expect(result.current.setMode).toBeDefined();
    expect(result.current.isDarkMode).toBeDefined();
  });

  it('provides spacing hook', () => {
    const { result } = renderHook(() => useSpacing(), {
      wrapper: TestWrapper,
    });

    expect(result.current).toBeInstanceOf(Function);
    expect(result.current('md')).toBe(16);
  });

  it('provides color hook', () => {
    const { result } = renderHook(() => useColor(), {
      wrapper: TestWrapper,
    });

    expect(result.current).toBeInstanceOf(Function);
    expect(result.current('primary.500')).toBe('#F45303');
  });

  it('allows theme mode switching', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: TestWrapper,
    });

    expect(result.current.mode).toBe('dark');
    expect(result.current.isDarkMode).toBe(true);

    act(() => {
      result.current.setMode('light');
    });

    expect(result.current.mode).toBe('light');
    expect(result.current.isDarkMode).toBe(false);
  });

  it('defaults to dark mode', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: TestWrapper,
    });

    expect(result.current.mode).toBe('dark');
    expect(result.current.isDarkMode).toBe(true);
  });

  it('updates theme when mode changes', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: TestWrapper,
    });

    const initialTheme = result.current.theme;

    act(() => {
      result.current.setMode('light');
    });

    const newTheme = result.current.theme;
    expect(newTheme.mode).toBe('light');
    expect(newTheme).not.toBe(initialTheme);
  });

  it('throws error when used outside provider', () => {
    expect(() => {
      renderHook(() => useDesignSystem());
    }).toThrow('useDesignSystem must be used within a DesignSystemProvider');
  });

  it('has proper theme structure', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: TestWrapper,
    });

    const { theme } = result.current;

    expect(theme.colors).toBeDefined();
    expect(theme.typography).toBeDefined();
    expect(theme.spacing).toBeDefined();
    expect(theme.shadows).toBeDefined();
    expect(theme.radius).toBeDefined();
    expect(theme.transitions).toBeDefined();
  });

  it('has proper helper functions', () => {
    const { result } = renderHook(() => useDesignSystem(), {
      wrapper: TestWrapper,
    });

    const { helpers } = result.current;

    expect(helpers.spacing).toBeInstanceOf(Function);
    expect(helpers.color).toBeInstanceOf(Function);
    expect(helpers.shadow).toBeInstanceOf(Function);
    expect(helpers.radius).toBeInstanceOf(Function);
  });

  it('spacing helper returns correct values', () => {
    const { result } = renderHook(() => useDesignSystem(), {
      wrapper: TestWrapper,
    });

    const { helpers } = result.current;

    expect(helpers.spacing('xs')).toBe(4);
    expect(helpers.spacing('sm')).toBe(8);
    expect(helpers.spacing('md')).toBe(16);
    expect(helpers.spacing('lg')).toBe(24);
    expect(helpers.spacing('xl')).toBe(32);
  });

  it('color helper resolves paths correctly', () => {
    const { result } = renderHook(() => useDesignSystem(), {
      wrapper: TestWrapper,
    });

    const { helpers } = result.current;

    expect(helpers.color('primary.500')).toBe('#F45303');
    expect(helpers.color('text.primary')).toBe('#FFFFFF');
  });

  it('color helper handles invalid paths gracefully', () => {
    const { result } = renderHook(() => useDesignSystem(), {
      wrapper: TestWrapper,
    });

    const { helpers } = result.current;

    // Should fallback to primary color
    expect(helpers.color('invalid.path')).toBe('#F45303');
  });
});