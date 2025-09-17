# FeaturedContentCard Component

A modern, accessible React Native component for displaying featured content in streaming apps. Built with TypeScript and fully integrated with the Spred design system.

## Features

- 🎨 **Modern Design**: Clean, professional interface with gradient overlays
- 📱 **Responsive**: Adapts to different screen sizes automatically
- ♿ **Accessible**: Full screen reader support with proper ARIA labels
- 🎯 **TypeScript**: Complete type safety with comprehensive interfaces
- 🎨 **Design System**: Integrates seamlessly with existing Spred theme
- 🔄 **Interactive**: State management for downloads and watchlist
- 🎬 **Streaming Optimized**: Perfect for movie and series content

## Installation

The component is already included in the project. Import it from the components index:

```typescript
import { FeaturedContentCard } from '../components';
```

## Props

### FeaturedContentCardProps

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | ✅ | - | Main title of the content |
| `subtitle` | `string` | ❌ | - | Subtitle or description |
| `imageUrl` | `string \| ImageSourcePropType` | ✅ | - | Main image URL or source |
| `rating` | `number` | ❌ | - | Rating (0-5) |
| `duration` | `string` | ❌ | - | Duration (e.g., "2h 15m") |
| `year` | `number` | ❌ | - | Release year |
| `contentType` | `'Movie' \| 'Series' \| 'Documentary' \| 'Show'` | ❌ | `'Movie'` | Content type |
| `isPremium` | `boolean` | ❌ | `false` | Premium content flag |
| `showPlayButton` | `boolean` | ❌ | `true` | Show/hide play button |
| `style` | `ViewStyle` | ❌ | - | Custom container style |
| `imageStyle` | `ImageStyle` | ❌ | - | Custom image style |
| `onPress` | `() => void` | ❌ | - | Card press handler |
| `onPlayPress` | `() => void` | ❌ | - | Play button press handler |
| `onDownloadPress` | `() => void` | ❌ | - | Download button press handler |
| `isDownloaded` | `boolean` | ❌ | `false` | Downloaded state |
| `isInWatchlist` | `boolean` | ❌ | `false` | Watchlist state |
| `onWatchlistPress` | `() => void` | ❌ | - | Watchlist button press handler |
| `accessibilityLabel` | `string` | ❌ | Auto-generated | Custom accessibility label |
| `accessibilityHint` | `string` | ❌ | Auto-generated | Custom accessibility hint |

## Usage Examples

### Basic Usage

```typescript
import React from 'react';
import { FeaturedContentCard } from '../components';

const MyScreen = () => {
  return (
    <FeaturedContentCard
      title="The Crown Jewels"
      subtitle="A thrilling adventure through royal treasures"
      imageUrl="https://example.com/image.jpg"
      rating={4.5}
      duration="2h 15m"
      year={2023}
      onPress={() => console.log('Card pressed')}
      onPlayPress={() => console.log('Play pressed')}
    />
  );
};
```

### Advanced Usage with State Management

```typescript
import React, { useState } from 'react';
import { FeaturedContentCard } from '../components';

const AdvancedExample = () => {
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  return (
    <FeaturedContentCard
      title="Digital Warriors"
      subtitle="The battle for the future of technology"
      imageUrl="https://example.com/image.jpg"
      rating={4.8}
      duration="45m"
      year={2024}
      contentType="Series"
      isPremium={true}
      isDownloaded={isDownloaded}
      isInWatchlist={isInWatchlist}
      onPress={() => {
        // Navigate to content details
      }}
      onPlayPress={() => {
        // Start playback
      }}
      onDownloadPress={() => {
        setIsDownloaded(!isDownloaded);
      }}
      onWatchlistPress={() => {
        setIsInWatchlist(!isInWatchlist);
      }}
    />
  );
};
```

### Multiple Cards in a List

```typescript
import React from 'react';
import { ScrollView, View } from 'react-native';
import { FeaturedContentCard } from '../components';

const ContentList = () => {
  const contentItems = [
    {
      id: 1,
      title: "Movie 1",
      subtitle: "Action packed adventure",
      imageUrl: "https://example.com/movie1.jpg",
      rating: 4.2,
      duration: "2h 30m",
      year: 2023,
      contentType: "Movie" as const,
    },
    {
      id: 2,
      title: "Series 1",
      subtitle: "Epic drama series",
      imageUrl: "https://example.com/series1.jpg",
      rating: 4.7,
      duration: "1h 45m",
      year: 2024,
      contentType: "Series" as const,
      isPremium: true,
    },
  ];

  return (
    <ScrollView>
      {contentItems.map((item) => (
        <FeaturedContentCard
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          imageUrl={item.imageUrl}
          rating={item.rating}
          duration={item.duration}
          year={item.year}
          contentType={item.contentType}
          isPremium={item.isPremium}
          onPress={() => console.log(`Selected: ${item.title}`)}
        />
      ))}
    </ScrollView>
  );
};
```

## Accessibility

The component includes comprehensive accessibility features:

- **Screen Reader Support**: Proper accessibility labels and hints
- **High Contrast**: Uses brand colors with proper contrast ratios
- **Touch Targets**: All interactive elements meet minimum size requirements
- **Semantic Structure**: Proper accessibility roles and states
- **Dynamic Labels**: Accessibility labels update based on component state

### Accessibility Examples

```typescript
// Custom accessibility labels
<FeaturedContentCard
  title="The Crown Jewels"
  // ... other props
  accessibilityLabel="Featured movie: The Crown Jewels, 2023, rated 4.5 stars"
  accessibilityHint="Double tap to view details and play this premium content"
/>
```

## Styling and Theming

The component uses the Spred design system:

- **Brand Color**: Primary color `#F45303` for buttons and highlights
- **Typography**: Uses design system typography tokens
- **Spacing**: Follows the project's spacing system
- **Shadows**: Platform-specific shadows for depth
- **Responsive**: Adapts to screen size automatically

### Custom Styling

```typescript
<FeaturedContentCard
  title="Custom Styled Card"
  imageUrl="https://example.com/image.jpg"
  style={{
    marginVertical: 20,
    borderRadius: 20,
  }}
  imageStyle={{
    borderRadius: 20,
  }}
/>
```

## Testing

The component includes comprehensive tests:

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { FeaturedContentCard } from '../components/FeaturedContentCard';

// Test rendering
const { getByText } = render(
  <FeaturedContentCard
    title="Test Movie"
    imageUrl="https://example.com/image.jpg"
    onPress={mockOnPress}
  />
);

expect(getByText('Test Movie')).toBeTruthy();

// Test interactions
fireEvent.press(getByText('▶ Play'));
expect(mockOnPlayPress).toHaveBeenCalled();
```

## Performance Optimizations

- **Image Loading**: Uses React Native's optimized Image component
- **Memory Management**: Proper cleanup and event handling
- **Re-renders**: Optimized with React.memo and useCallback
- **Dimensions**: Caches screen dimensions for better performance

## Browser Compatibility

The component is designed for React Native and supports:

- ✅ iOS (VoiceOver)
- ✅ Android (TalkBack)
- ✅ React Native Web
- ✅ Expo

## Contributing

When modifying this component:

1. Follow the existing TypeScript patterns
2. Maintain accessibility standards
3. Add/update tests for new features
4. Update this README with breaking changes
5. Test on both iOS and Android

## Dependencies

- React Native >= 0.60
- TypeScript >= 4.0
- React Native Safe Area Context
- React Native Testing Library (for tests)

## License

This component is part of the Spred streaming app project.