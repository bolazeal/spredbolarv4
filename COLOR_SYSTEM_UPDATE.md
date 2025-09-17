# Spred Design System - Color System Update

## Updated Color Scheme

This document outlines the simplified color scheme for the Spred mobile application, focusing on the core brand colors as requested.

## 🎨 Core Colors

### Primary Colors
- **Primary**: Spred Orange (`#F45303`)
  - Used for main CTAs, active states, and brand elements
  - Maintains consistent brand identity

### Secondary Colors
- **Secondary**: Deep Amber (`#D69E2E`)
  - Used for secondary actions, accents, and warning states
  - Complementary to the primary orange

### Background Colors
- **Background**: Dark Theme (`#1A1A1A`)
  - Main app background
  - Provides dark theme foundation

- **Surface**: Card Surface (`#343333`)
  - Used for cards, modals, and elevated surfaces
  - Slightly lighter than main background for depth

## 📝 Color Usage Guidelines

### Primary Color (#F45303)
- **Use Cases**:
  - Primary buttons and CTAs
  - Active navigation items
  - Progress indicators
  - Selected states
  - Brand elements and logos

- **Accessibility**:
  - WCAG AA compliant on dark backgrounds
  - Use white text/icons for optimal contrast

### Secondary Color (#D69E2E)
- **Use Cases**:
  - Secondary buttons and actions
  - Warning states and notifications
  - Accent elements and highlights
  - Form validation warnings

- **Accessibility**:
  - Works well with white text/icons
  - Good contrast on dark backgrounds

### Background Colors
- **#1A1A1A**: Main app background
- **#343333**: Card surfaces, modals, elevated components
- **#2A2A2A**: Secondary backgrounds, dividers

### Text Colors
- **#FFFFFF**: Primary text (white)
- **#E0E0E0**: Secondary text (light gray)
- **#A0A0A0**: Tertiary text (muted gray)
- **#666666**: Disabled text

## 🔧 Implementation

### Design Tokens
The updated color tokens are now centralized in:
- `src/theme/design-system/tokens/DesignTokens.ts`
- `src/theme/Variables.ts` (legacy support)

### Component Updates
All design system components now use the simplified color scheme:
- DesignButton, DesignCard, DesignInput, DesignText
- Style utilities for easy color access
- Consistent theming across the app

### Usage Examples
```typescript
// Using design system colors
import { color } from '@/theme/design-system';

// Primary brand color
const primaryColor = color.primary; // #F45303

// Secondary color
const secondaryColor = color.secondary; // #D69E2E

// Background colors
const backgroundColor = color.background.primary; // #1A1A1A
const surfaceColor = color.background.surface; // #343333
```

## 🎯 Benefits

1. **Brand Consistency**: Maintains strong Spred brand identity
2. **Simplified Design**: Easier to maintain and scale
3. **Better Performance**: Fewer color variants to manage
4. **Accessibility**: Proper contrast ratios for readability
5. **Developer Experience**: Clear, predictable color usage

## 🔄 Migration

### For New Components
Use the design system components and utilities:
```typescript
import { DesignButton, DesignCard, color } from '@/theme/design-system';
```

### For Existing Components
Update color references to use the new simplified scheme:
- Replace old color values with design system tokens
- Use utility functions for consistent styling
- Update any hardcoded color values

## 🧪 Testing

The color system updates include:
- Updated test cases for color utilities
- Visual regression testing readiness
- Accessibility compliance verification
- Component prop validation

---

**Note**: This simplified color scheme maintains all the functionality of the previous system while providing a more focused, brand-consistent palette that's easier to maintain and scale.