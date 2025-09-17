import { DesignTokens } from '../tokens';

describe('Design Tokens', () => {
  it('has proper color structure', () => {
    expect(DesignTokens.colors).toBeDefined();
    expect(DesignTokens.colors.primary).toBeDefined();
    expect(DesignTokens.colors.primary[500]).toBe('#F45303');
    expect(DesignTokens.colors.secondary).toBeDefined();
    expect(DesignTokens.colors.semantic).toBeDefined();
    expect(DesignTokens.colors.background).toBeDefined();
    expect(DesignTokens.colors.text).toBeDefined();
    expect(DesignTokens.colors.border).toBeDefined();
  });

  it('has proper typography structure', () => {
    expect(DesignTokens.typography).toBeDefined();
    expect(DesignTokens.typography.families).toBeDefined();
    expect(DesignTokens.typography.sizes).toBeDefined();
    expect(DesignTokens.typography.weights).toBeDefined();
    expect(DesignTokens.typography.lineHeights).toBeDefined();
    expect(DesignTokens.typography.letterSpacing).toBeDefined();
    expect(DesignTokens.typography.styles).toBeDefined();
  });

  it('has proper spacing structure', () => {
    expect(DesignTokens.spacing).toBeDefined();
    expect(DesignTokens.spacing.base).toBe(4);
    expect(DesignTokens.spacing.named).toBeDefined();
    expect(DesignTokens.spacing.named.none).toBe(0);
    expect(DesignTokens.spacing.named.md).toBe(16);
  });

  it('has proper shadow structure', () => {
    expect(DesignTokens.shadows).toBeDefined();
    expect(DesignTokens.shadows.sizes).toBeDefined();
    expect(DesignTokens.shadows.opacity).toBeDefined();
    expect(DesignTokens.shadows.components).toBeDefined();
  });

  it('has proper radius structure', () => {
    expect(DesignTokens.radius).toBeDefined();
    expect(DesignTokens.radius.sizes).toBeDefined();
    expect(DesignTokens.radius.components).toBeDefined();
  });

  it('has proper transition structure', () => {
    expect(DesignTokens.transitions).toBeDefined();
    expect(DesignTokens.transitions.durations).toBeDefined();
    expect(DesignTokens.transitions.easing).toBeDefined();
    expect(DesignTokens.transitions.components).toBeDefined();
  });

  it('has proper zIndex structure', () => {
    expect(DesignTokens.zIndex).toBeDefined();
    expect(DesignTokens.zIndex.modal).toBeGreaterThan(DesignTokens.zIndex.dropdown);
  });

  it('has proper breakpoint structure', () => {
    expect(DesignTokens.breakpoints).toBeDefined();
    expect(DesignTokens.breakpoints.xs).toBe(0);
    expect(DesignTokens.breakpoints.sm).toBe(640);
    expect(DesignTokens.breakpoints.md).toBe(768);
    expect(DesignTokens.breakpoints.lg).toBe(1024);
    expect(DesignTokens.breakpoints.xl).toBe(1280);
  });

  it('has consistent color naming', () => {
    const colorKeys = Object.keys(DesignTokens.colors);
    expect(colorKeys).toContain('primary');
    expect(colorKeys).toContain('secondary');
    expect(colorKeys).toContain('neutral');
    expect(colorKeys).toContain('semantic');
    expect(colorKeys).toContain('background');
    expect(colorKeys).toContain('text');
    expect(colorKeys).toContain('border');
  });

  it('has proper semantic colors', () => {
    expect(DesignTokens.colors.semantic.success).toBeDefined();
    expect(DesignTokens.colors.semantic.warning).toBeDefined();
    expect(DesignTokens.colors.semantic.error).toBeDefined();
    expect(DesignTokens.colors.semantic.info).toBeDefined();
  });

  it('has proper typography scale', () => {
    const { sizes } = DesignTokens.typography;
    expect(sizes.xxs).toBe(11);
    expect(sizes.xs).toBe(12);
    expect(sizes.sm).toBe(14);
    expect(sizes.base).toBe(16);
    expect(sizes.lg).toBe(18);
    expect(sizes.xl).toBe(20);
    expect(sizes['2xl']).toBe(24);
    expect(sizes['3xl']).toBe(30);
    expect(sizes['4xl']).toBe(36);
    expect(sizes['5xl']).toBe(48);
    expect(sizes['6xl']).toBe(60);
  });

  it('has proper font weights', () => {
    const { weights } = DesignTokens.typography;
    expect(weights.thin).toBe(100);
    expect(weights.light).toBe(300);
    expect(weights.normal).toBe(400);
    expect(weights.medium).toBe(500);
    expect(weights.semibold).toBe(600);
    expect(weights.bold).toBe(700);
    expect(weights.black).toBe(900);
  });

  it('has proper spacing scale', () => {
    const { named } = DesignTokens.spacing;
    expect(named.none).toBe(0);
    expect(named.xs).toBe(4);
    expect(named.sm).toBe(8);
    expect(named.md).toBe(16);
    expect(named.lg).toBe(24);
    expect(named.xl).toBe(32);
    expect(named['2xl']).toBe(48);
    expect(named['3xl']).toBe(64);
    expect(named['4xl']).toBe(80);
    expect(named['5xl']).toBe(96);
    expect(named['6xl']).toBe(128);
  });

  it('has proper shadow sizes', () => {
    const { sizes } = DesignTokens.shadows;
    expect(sizes.none).toBe('none');
    expect(sizes.sm).toBeDefined();
    expect(sizes.md).toBeDefined();
    expect(sizes.lg).toBeDefined();
    expect(sizes.xl).toBeDefined();
    expect(sizes['2xl']).toBeDefined();
  });

  it('has proper border radius scale', () => {
    const { sizes } = DesignTokens.radius;
    expect(sizes.none).toBe(0);
    expect(sizes.xs).toBe(4);
    expect(sizes.sm).toBe(6);
    expect(sizes.md).toBe(8);
    expect(sizes.lg).toBe(12);
    expect(sizes.xl).toBe(16);
    expect(sizes.full).toBe(9999);
  });

  it('has proper transition durations', () => {
    const { durations } = DesignTokens.transitions;
    expect(durations.fast).toBe('150ms');
    expect(durations.normal).toBe('250ms');
    expect(durations.slow).toBe('350ms');
  });

  it('has proper easing functions', () => {
    const { easing } = DesignTokens.transitions;
    expect(easing.linear).toBe('linear');
    expect(easing.easeIn).toBe('ease-in');
    expect(easing.easeOut).toBe('ease-out');
    expect(easing.easeInOut).toBe('ease-in-out');
    expect(easing.bounce).toBeDefined();
  });

  it('has proper zIndex hierarchy', () => {
    const { zIndex } = DesignTokens;
    expect(zIndex.dropdown).toBe(1000);
    expect(zIndex.sticky).toBe(1020);
    expect(zIndex.fixed).toBe(1030);
    expect(zIndex.modalBackdrop).toBe(1040);
    expect(zIndex.modal).toBe(1050);
    expect(zIndex.popover).toBe(1060);
    expect(zIndex.tooltip).toBe(1070);
    expect(zIndex.notification).toBe(1080);
  });
});