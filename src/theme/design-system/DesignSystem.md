# Spred Design System v2.0

## Overview
A comprehensive, token-based design system for the Spred React Native application. Built with TypeScript, accessibility-first approach, and modern design principles.

## 🎨 Design Tokens

### Color System
```typescript
// Brand Colors
primary: {
  500: '#F45303', // Spred Orange - Main brand color
}

secondary: {
  500: '#D69E2E', // Deep Amber - Secondary color
}

// Background & Text
background: {
  primary: '#1A1A1A', // Dark Theme Background
  surface: '#343333', // Card Surface
}

text: {
  primary: '#FFFFFF',
  secondary: '#E0E0E0',
}
```

### Typography Scale
```typescript
// Font sizes: 11px (xxs) to 60px (6xl)
// Weights: 100-900
// Line heights: 1.0-2.0
// Letter spacing: -0.025em to 0.1em
```

### Spacing System
```typescript
// Base unit: 4px
// Scale: 0, 2, 4, 8, 16, 24, 32, 48, 64, 96, 128, 160, 192, 224, 256px
// Named: none, xxs, xs, sm, md, lg, xl, 2xl, 3xl...
```

## 🚀 Core Components

### DesignText
```typescript
import { DesignText } from '@/theme/design-system';

<DesignText variant="heading-1">Main Title</DesignText>
<DesignText variant="body" color="text.secondary">Body text</DesignText>
<DesignText variant="label">Label text</DesignText>
```

### DesignButton
```typescript
import { DesignButton } from '@/theme/design-system';

<DesignButton variant="primary" onPress={handlePress}>
  Primary Button
</DesignButton>

<DesignButton variant="outline" size="lg" loading={true}>
  Loading Button
</DesignButton>

<DesignButton variant="ghost" icon={<Icon />}>
  With Icon
</DesignButton>
```

### DesignCard
```typescript
import { DesignCard } from '@/theme/design-system';

<DesignCard variant="elevated" padding="lg">
  <DesignText variant="title">Card Title</DesignText>
  <DesignText variant="body">Card content</DesignText>
</DesignCard>
```

### DesignInput
```typescript
import { DesignInput } from '@/theme/design-system';

<DesignInput
  label="Email"
  placeholder="Enter your email"
  variant="outlined"
  error="Invalid email"
  required
/>
```

## 🎛️ Theme & Context

### Using Design System Context
```typescript
import { useDesignSystem } from '@/theme/design-system';

const { theme, helpers, isDarkMode } = useDesignSystem();

// Access tokens
const primaryColor = helpers.color('primary.500');
const spacing = helpers.spacing('md');
```

### Theme Provider Setup
```typescript
import { DesignSystemProvider } from '@/theme/design-system';

<DesignSystemProvider>
  <App />
</DesignSystemProvider>
```

## 🛠️ Style Utilities

### Spacing Utilities
```typescript
import { spacing } from '@/theme/design-system';

// Margins and padding
style={[
  spacing.margin('md'),
  spacing.paddingHorizontal('lg'),
  spacing.gap('sm'),
]}
```

### Color Utilities
```typescript
import { color } from '@/theme/design-system';

// Access colors programmatically
const backgroundColor = color.background.primary;
const textColor = color.text.secondary;
```

### Typography Utilities
```typescript
import { typography } from '@/theme/design-system';

// Typography styles
style={[
  typography.heading2(),
  typography.label(),
  typography.fontWeight('medium'),
]}
```

## ♿ Accessibility Features

### Built-in Accessibility
- **Screen Reader Support**: All components include proper accessibility props
- **Color Contrast**: WCAG 2.1 AA compliant color combinations
- **Focus Management**: Keyboard navigation support
- **Semantic Markup**: Proper ARIA labels and roles

### Accessibility Best Practices
```typescript
// Components with proper accessibility
<DesignButton
  accessible={true}
  accessibilityLabel="Submit form"
  accessibilityHint="Submits the registration form"
  accessibilityRole="button"
>
  Submit
</DesignButton>
```

## 📱 Responsive Design

### Breakpoint System
```typescript
breakpoints: {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}
```

### Responsive Utilities
```typescript
import { responsive } from '@/theme/design-system';

// Conditional styling
if (responsive.isMobile()) {
  // Mobile-specific styles
}
```

## 🧪 Testing

### Component Testing
```typescript
import { render } from '@testing-library/react-native';
import { DesignButton } from '@/theme/design-system';

test('renders button correctly', () => {
  const { getByText } = render(
    <DesignButton>Test Button</DesignButton>
  );
  expect(getByText('Test Button')).toBeTruthy();
});
```

### Accessibility Testing
```typescript
import { fireEvent, render } from '@testing-library/react-native';

test('button is accessible', () => {
  const { getByRole } = render(
    <DesignButton accessible={true}>Test</DesignButton>
  );
  const button = getByRole('button');
  expect(button).toBeAccessible();
});
```

## 🎯 Usage Guidelines

### 1. Import Patterns
```typescript
// Individual imports (recommended)
import { DesignText, DesignButton } from '@/theme/design-system';

// Utility imports
import { spacing, color, typography } from '@/theme/design-system';

// Context imports
import { useDesignSystem } from '@/theme/design-system';
```

### 2. Component Variants
- Use semantic variants (primary, secondary, success, error)
- Follow the established size scale (xs, sm, md, lg, xl)
- Maintain consistent spacing and typography

### 3. Token Usage
- Always use design tokens instead of hardcoded values
- Reference colors by semantic names
- Use spacing scale for consistent layouts

### 4. Accessibility
- Always include accessibility labels for interactive elements
- Ensure color contrast meets WCAG standards
- Test with screen readers

## 🔧 Development

### Adding New Components
1. Create component file in `src/theme/design-system/components/`
2. Define TypeScript interfaces in `src/theme/design-system/types/`
3. Add component exports to `src/theme/design-system/components/index.ts`
4. Write tests and documentation
5. Update this documentation

### Adding New Tokens
1. Define tokens in `src/theme/design-system/tokens/DesignTokens.ts`
2. Add TypeScript types if needed
3. Update utility functions
4. Test token usage

## 📚 Resources

### Documentation
- [Component API Reference](./docs/components.md)
- [Token Reference](./docs/tokens.md)
- [Accessibility Guidelines](./docs/accessibility.md)
- [Migration Guide](./docs/migration.md)

### Tools
- Storybook for component development
- Jest for testing
- TypeScript for type safety
- ESLint for code quality

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run tests
npm test

# Start development
npm start
```

---

Built with ❤️ for the Spred mobile application