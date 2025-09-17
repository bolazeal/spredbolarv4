import { spacing, color, radius, shadow, typography, layout, responsive, animation } from '../utils';

describe('Style Utilities', () => {
  describe('spacing', () => {
    it('returns correct spacing values', () => {
      expect(spacing.get('xs')).toBe(4);
      expect(spacing.get('sm')).toBe(8);
      expect(spacing.get('md')).toBe(16);
      expect(spacing.get('lg')).toBe(24);
      expect(spacing.get('xl')).toBe(32);
    });

    it('creates margin styles', () => {
      expect(spacing.margin('md')).toEqual({ margin: 16 });
      expect(spacing.marginTop('lg')).toEqual({ marginTop: 24 });
      expect(spacing.marginBottom('sm')).toEqual({ marginBottom: 8 });
    });

    it('creates padding styles', () => {
      expect(spacing.padding('md')).toEqual({ padding: 16 });
      expect(spacing.paddingHorizontal('lg')).toEqual({ paddingHorizontal: 24 });
      expect(spacing.paddingVertical('sm')).toEqual({ paddingVertical: 8 });
    });

    it('creates gap styles', () => {
      expect(spacing.gap('md')).toEqual({ gap: 16 });
      expect(spacing.rowGap('sm')).toEqual({ rowGap: 8 });
      expect(spacing.columnGap('lg')).toEqual({ columnGap: 24 });
    });
  });

  describe('color', () => {
    it('returns correct color values', () => {
      expect(color.get('primary.500')).toBe('#F45303');
      expect(color.get('text.primary')).toBe('#FFFFFF');
      expect(color.get('background.primary')).toBe('#1A1A1A');
    });

    it('has predefined color sets', () => {
      expect(color.text.primary).toBe('#FFFFFF');
      expect(color.text.secondary).toBe('#E0E0E0');
      expect(color.background.primary).toBe('#1A1A1A');
      expect(color.background.surface).toBe('#343333');
      expect(color.border.default).toBe('rgba(255, 255, 255, 0.1)');
    });

    it('handles invalid color paths gracefully', () => {
      // Should fallback to primary color
      expect(color.get('invalid.path')).toBe('#F45303');
    });
  });

  describe('radius', () => {
    it('returns correct radius values', () => {
      expect(radius.get('xs')).toBe(4);
      expect(radius.get('sm')).toBe(6);
      expect(radius.get('md')).toBe(8);
      expect(radius.get('lg')).toBe(12);
      expect(radius.get('xl')).toBe(16);
      expect(radius.get('full')).toBe(9999);
    });

    it('creates radius styles', () => {
      expect(radius.xs()).toEqual({ borderRadius: 4 });
      expect(radius.md()).toEqual({ borderRadius: 8 });
      expect(radius.full()).toEqual({ borderRadius: 9999 });
    });
  });

  describe('shadow', () => {
    it('returns shadow styles', () => {
      const shadowStyle = shadow.get('md');
      expect(shadowStyle).toHaveProperty('shadowColor');
      expect(shadowStyle).toHaveProperty('shadowOffset');
      expect(shadowStyle).toHaveProperty('shadowOpacity');
      expect(shadowStyle).toHaveProperty('shadowRadius');
      expect(shadowStyle).toHaveProperty('elevation');
    });

    it('has predefined shadow sizes', () => {
      expect(shadow.none).toBeInstanceOf(Function);
      expect(shadow.sm).toBeInstanceOf(Function);
      expect(shadow.md).toBeInstanceOf(Function);
      expect(shadow.lg).toBeInstanceOf(Function);
      expect(shadow.xl).toBeInstanceOf(Function);
      expect(shadow['2xl']).toBeInstanceOf(Function);
    });
  });

  describe('typography', () => {
    it('creates font size styles', () => {
      expect(typography.fontSize('base')).toEqual({ fontSize: 16 });
      expect(typography.fontSize('lg')).toEqual({ fontSize: 18 });
      expect(typography.fontSize('xl')).toEqual({ fontSize: 20 });
    });

    it('creates font weight styles', () => {
      expect(typography.fontWeight('normal')).toEqual({ fontWeight: 400 });
      expect(typography.fontWeight('medium')).toEqual({ fontWeight: 500 });
      expect(typography.fontWeight('bold')).toEqual({ fontWeight: 700 });
    });

    it('creates line height styles', () => {
      expect(typography.lineHeight('tight')).toEqual({ lineHeight: 1.25 });
      expect(typography.lineHeight('normal')).toEqual({ lineHeight: 1.5 });
      expect(typography.lineHeight('loose')).toEqual({ lineHeight: 2 });
    });

    it('creates letter spacing styles', () => {
      expect(typography.letterSpacing('tight')).toEqual({ letterSpacing: '-0.01em' });
      expect(typography.letterSpacing('normal')).toEqual({ letterSpacing: '0' });
      expect(typography.letterSpacing('wide')).toEqual({ letterSpacing: '0.025em' });
    });

    it('has typography presets', () => {
      const heading1 = typography.heading1();
      expect(heading1).toHaveProperty('fontSize');
      expect(heading1).toHaveProperty('fontWeight');
      expect(heading1).toHaveProperty('lineHeight');
      expect(heading1).toHaveProperty('letterSpacing');

      const body = typography.body();
      expect(body).toHaveProperty('fontSize');
      expect(body).toHaveProperty('fontWeight');
      expect(body).toHaveProperty('lineHeight');

      const label = typography.label();
      expect(label).toHaveProperty('fontSize');
      expect(label).toHaveProperty('fontWeight');
      expect(label).toHaveProperty('letterSpacing');
    });
  });

  describe('layout', () => {
    it('has flex utilities', () => {
      expect(layout.flex.center()).toEqual({
        justifyContent: 'center',
        alignItems: 'center',
      });
      expect(layout.flex.between()).toEqual({
        justifyContent: 'space-between',
        alignItems: 'center',
      });
      expect(layout.flex.start()).toEqual({
        justifyContent: 'flex-start',
        alignItems: 'center',
      });
    });

    it('has position utilities', () => {
      expect(layout.position.absolute()).toEqual({ position: 'absolute' });
      expect(layout.position.relative()).toEqual({ position: 'relative' });
      expect(layout.position.absoluteFill()).toEqual({
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      });
    });

    it('has size utilities', () => {
      expect(layout.size.full()).toEqual({ width: '100%', height: '100%' });
      expect(layout.size.fullWidth()).toEqual({ width: '100%' });
      expect(layout.size.fullHeight()).toEqual({ height: '100%' });
      expect(layout.size.square(50)).toEqual({ width: 50, height: 50 });
    });
  });

  describe('responsive', () => {
    it('has responsive helpers', () => {
      expect(responsive.isMobile).toBeInstanceOf(Function);
      expect(responsive.isTablet).toBeInstanceOf(Function);
      expect(responsive.isDesktop).toBeInstanceOf(Function);
      expect(responsive.useBreakpoint).toBeInstanceOf(Function);
    });

    it('returns boolean values for device detection', () => {
      // These are simplified for testing
      expect(typeof responsive.isMobile()).toBe('boolean');
      expect(typeof responsive.isTablet()).toBe('boolean');
      expect(typeof responsive.isDesktop()).toBe('boolean');
    });
  });

  describe('animation', () => {
    it('creates transition styles', () => {
      const transition = animation.transition('opacity');
      expect(transition).toHaveProperty('transitionProperty');
      expect(transition).toHaveProperty('transitionDuration');
      expect(transition).toHaveProperty('transitionTimingFunction');
    });

    it('handles custom duration and easing', () => {
      const transition = animation.transition('all', 'slow', 'bounce');
      expect(transition.transitionDuration).toBe('350ms');
      expect(transition.transitionTimingFunction).toBe('cubic-bezier(0.68, -0.55, 0.265, 1.55)');
    });

    it('has animation presets', () => {
      const fadeIn = animation.fadeIn();
      expect(fadeIn).toHaveProperty('opacity');
      expect(fadeIn).toHaveProperty('transform');

      const fadeOut = animation.fadeOut();
      expect(fadeOut).toHaveProperty('opacity');
      expect(fadeOut).toHaveProperty('transform');
    });
  });

  describe('styleUtils export', () => {
    it('exports all utilities', () => {
      expect(spacing).toBeDefined();
      expect(color).toBeDefined();
      expect(radius).toBeDefined();
      expect(shadow).toBeDefined();
      expect(typography).toBeDefined();
      expect(layout).toBeDefined();
      expect(responsive).toBeDefined();
      expect(animation).toBeDefined();
    });
  });
});