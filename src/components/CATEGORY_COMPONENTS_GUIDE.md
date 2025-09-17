# SPRED Category Components Design Guide

This document outlines the design principles and implementation details for the category components that follow SPRED's brand guidelines.

## Brand Design Principles

### Color Palette
- **Primary Color**: `#F45303` (SPRED Orange)
- **Background**: `#1a1a1a` (Dark)
- **Surface**: `#2a2a2a` (Card/Component background)
- **Text**: `#FFFFFF` (Primary), `#E0E0E0` (Secondary), `#A0A0A0` (Muted)

### Typography
- **Font Family**: System default (with fallbacks)
- **Font Weights**: 500 (Regular), 600 (Semi-bold), 700 (Bold)
- **Sizes**: 12px (Small), 14px (Regular), 16px (Large), 20px+ (Headers)

### Spacing & Layout
- **Border Radius**: 12px (Components), 20px (Chips/Tabs)
- **Padding**: 16px (Standard), 12px (Compact), 20px (Section)
- **Margins**: 8px (Elements), 16px (Sections), 20px (Screen edges)

## Component Overview

### 1. CategoryTabs
Horizontal scrolling tabs for category navigation.

**Design Features**:
- Active tab highlighted with primary color
- Subtle background for active state
- Rounded tab containers
- Consistent typography and spacing

**Usage**:
```tsx
<CategoryTabs
  activeTab={activeTab}
  onTabChange={setActiveTab}
  tabs={tabs}
/>
```

### 2. CategorySelector
Grid-based category selection component.

**Design Features**:
- Two-column responsive grid
- Icon representation for each category
- Color-coded categories
- Visual feedback on selection

**Usage**:
```tsx
<CategorySelector
  categories={categories}
  selectedCategory={selectedCategory}
  onSelectCategory={setSelectedCategory}
/>
```

### 3. CategoryChip
Filter-style chip component for category selection.

**Design Features**:
- Rounded pill shape
- Color-coded borders and text
- Subtle background on selection
- Flexible layout (horizontal scrolling or wrapping)

**Usage**:
```tsx
<CategoryChip
  id={category.id}
  label={category.displayName}
  color={category.color}
  selected={isSelected}
  onPress={handleSelect}
/>
```

## Implementation Guidelines

### Consistency
- All components use the same color palette
- Typography follows the same sizing and weight system
- Spacing is consistent across components
- Interactive states (hover, active) are uniform

### Responsiveness
- Components adapt to different screen sizes
- Grid layouts adjust column count based on screen width
- Text sizes are appropriate for different contexts

### Accessibility
- Sufficient color contrast for readability
- Clear visual feedback for interactive elements
- Proper touch targets for mobile devices

## Brand Alignment

### Visual Identity
- SPRED Orange (`#F45303`) is used for primary actions and highlights
- Dark theme (`#1a1a1a`) provides cinematic viewing experience
- Clean, modern design language throughout

### User Experience
- Intuitive navigation patterns
- Clear visual hierarchy
- Consistent interaction models
- Smooth transitions and feedback

## Integration Examples

### Home Screen Category Selection
```tsx
<View style={styles.categoriesSection}>
  <CustomText style={styles.sectionTitle}>Browse Categories</CustomText>
  <CategorySelector
    categories={availableCategories}
    selectedCategory={selectedCategory}
    onSelectCategory={handleCategorySelect}
  />
</View>
```

### Category Detail Page
```tsx
<View style={styles.container}>
  <View style={[styles.header, { backgroundColor: category.color }]}>
    {/* Category header with brand color */}
  </View>
  <CategoryTabs
    activeTab={activeTab}
    onTabChange={setActiveTab}
    tabs={subCategories}
  />
  {/* Content based on selected tab */}
</View>
```

### Filter Chips
```tsx
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  {categories.map((category) => (
    <CategoryChip
      key={category.id}
      id={category.id}
      label={category.displayName}
      color={category.color}
      selected={selectedCategory === category.id}
      onPress={setSelectedCategory}
    />
  ))}
</ScrollView>
```

## Future Enhancements

1. **Animation**: Add subtle animations for tab transitions and selection states
2. **Customization**: Allow more theme customization options
3. **Accessibility**: Implement full accessibility features (screen reader support, etc.)
4. **Performance**: Optimize for large category lists with virtualization

## Design Resources

- Figma Design System: [Link to Figma]
- Brand Guidelines: [Link to Brand Guidelines]
- Component Library: [Storybook URL]

---
*Last Updated: September 2025*
*SPRED Development Team*