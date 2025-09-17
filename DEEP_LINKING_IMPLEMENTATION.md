# Deep Linking Implementation

## Overview

The Spred Mobile App now supports comprehensive deep linking functionality for content sharing and navigation. This implementation allows users to share videos, playlists, user profiles, live streams, and categories through URLs that can be opened from external sources.

## Features

### ✅ Implemented Features

1. **URL Scheme Support**
   - Custom scheme: `spred://`
   - HTTPS fallback: `https://spred.cc/`
   - HTTP fallback: `http://spred.cc/`

2. **Content Types Supported**
   - Videos: `spred://video/{id}`
   - Playlists: `spred://playlist/{id}`
   - User Profiles: `spred://user/{id}`
   - Live Streams: `spred://live/{id}`
   - Categories: `spred://category/{id}`
   - Share Links: `spred://share/{id}`

3. **Navigation Integration**
   - Automatic navigation to correct screens
   - Parameter passing support
   - Deep link handling in app lifecycle

4. **Sharing Components**
   - `ShareButton` component for easy integration
   - `useDeepLink` hook for programmatic sharing
   - Native sharing with fallback URLs

5. **Testing & Development**
   - `DeepLinkTest` component for testing
   - Custom URL testing
   - Share functionality validation

## Usage

### Using the ShareButton Component

```tsx
import ShareButton from '../components/ShareButton';

const MyComponent = () => {
  const videoContent = {
    type: 'video' as const,
    id: '12345',
    title: 'Amazing Video',
    description: 'Check this out!',
    thumbnail: 'https://example.com/thumb.jpg',
  };

  return (
    <ShareButton
      content={videoContent}
      onShareSuccess={() => console.log('Shared successfully')}
      onShareError={(error) => console.error('Share failed:', error)}
    />
  );
};
```

### Using the useDeepLink Hook

```tsx
import { useDeepLink } from '../hooks/useDeepLink';

const MyComponent = () => {
  const { shareContent, generateShareUrl } = useDeepLink();

  const handleShare = async () => {
    const content = {
      type: 'video' as const,
      id: '12345',
      title: 'My Video',
      description: 'Great content!',
    };

    const success = await shareContent(content);
    if (success) {
      console.log('Content shared!');
    }
  };

  const getShareUrl = () => {
    const content = {
      type: 'playlist' as const,
      id: '67890',
      title: 'My Playlist',
    };

    const url = generateShareUrl(content);
    console.log('Share URL:', url);
  };

  return (
    <View>
      <TouchableOpacity onPress={handleShare}>
        <Text>Share Video</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={getShareUrl}>
        <Text>Generate URL</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Manual URL Generation

```tsx
import DeepLinkService from '../services/DeepLinkService';

const deepLinkService = DeepLinkService.getInstance();

// Generate shareable URL
const shareUrl = deepLinkService.generateShareUrl({
  type: 'video',
  id: '12345',
  title: 'My Video',
  description: 'Check it out!',
});

// Generate custom scheme URL
const customUrl = deepLinkService.generateCustomSchemeUrl({
  type: 'user',
  id: 'user123',
  title: 'John Doe',
});
```

## URL Formats

### Supported URL Patterns

```
# Custom Scheme (App-to-App)
spred://video/12345
spred://playlist/67890
spred://user/user123
spred://live/stream456
spred://category/movies
spred://share/referral123

# HTTPS (Web-to-App)
https://spred.cc/video/12345
https://spred.cc/playlist/67890?title=My%20Playlist
https://spred.cc/user/user123
https://spred.cc/live/stream456
https://spred.cc/category/movies?name=Movies
https://spred.cc/share/referral123?type=referral
```

### URL Parameters

All URLs support additional parameters:

- `title`: Content title
- `description`: Content description
- `thumbnail`: Thumbnail URL
- `name`: Display name (for categories)
- `type`: Share type (for share links)

## Navigation Flow

### Deep Link Processing

1. **URL Reception**: App receives URL via:
   - Initial app launch (`Linking.getInitialURL()`)
   - App already running (`Linking.addEventListener('url')`)

2. **URL Parsing**: Service parses URL into components:
   - Scheme detection
   - Path parsing (`/type/id`)
   - Query parameter extraction

3. **Navigation Dispatch**: Routes to appropriate screen:
   - Videos → `HomeStack` → `PlayVideos`
   - Playlists → `LibraryStack` → `Playlist`
   - Users → `ProfileStack` → `SpredProfile`
   - Live → `HomeStack` → `LivePlayer`
   - Categories → `HomeStack` → `CategoryScreen`

## Testing

### DeepLinkTest Component

Access the test component via:
1. Go to Account screen
2. Tap "Deep Link Test" menu item
3. Test various deep link scenarios

### Manual Testing

```tsx
// Test specific deep link
const deepLinkService = DeepLinkService.getInstance();
await deepLinkService.testDeepLink('video', '12345');

// Test custom URL
await deepLinkService.testCustomUrl('spred://video/12345?title=Test%20Video');
```

## Integration Points

### App.tsx Integration

The deep linking service is automatically integrated into the app navigation:

```tsx
// In ApplicationNavigator.tsx
React.useEffect(() => {
  if (navigationRef.current) {
    ModalService.getInstance().setNavigationRef(navigationRef.current);
    DeepLinkService.getInstance().setNavigationRef(navigationRef.current);
  }
}, [navigationRef]);
```

### Navigation Types

Deep linking types are integrated into the main navigation types:

```tsx
// ProfileStack includes DeepLinkTest
export type ProfileStackParamList = {
  // ... other screens
  DeepLinkTest: undefined;
};
```

## Error Handling

### Deep Link Errors

- Invalid URL format → Warning logged, user alerted
- Navigation failure → Error alert shown
- Missing navigation ref → Link stored for later processing

### Share Errors

- Native share unavailable → Fallback to URL generation
- Content validation → Type checking and error handling
- Permission issues → Graceful degradation

## Security Considerations

### URL Validation

- Only whitelisted schemes accepted
- Path validation for expected formats
- Parameter sanitization

### Content Security

- URL encoding for special characters
- Safe navigation parameter passing
- Error boundaries for malformed content

## Future Enhancements

### Planned Features

1. **Universal Links**: iOS universal link support
2. **Android App Links**: Verified app links for Android
3. **Dynamic Links**: Firebase dynamic links integration
4. **Analytics**: Deep link usage tracking
5. **A/B Testing**: Different share formats testing

### Performance Optimizations

1. **Link Preloading**: Cache frequently accessed content
2. **Lazy Loading**: Load deep link handlers on demand
3. **Background Processing**: Handle links when app is backgrounded

## Troubleshooting

### Common Issues

1. **Links not opening app**
   - Check URL scheme registration in native code
   - Verify app is installed and associated with scheme

2. **Navigation not working**
   - Ensure navigation ref is properly set
   - Check navigation type definitions

3. **Share not working**
   - Verify Share API availability
   - Check content format validation

### Debug Mode

Enable debug logging:

```tsx
// In environment config
debugMode: true
```

This will log all deep link processing steps to the console.

## Files Modified/Created

### New Files
- `src/services/DeepLinkService.ts` - Core deep linking service
- `src/hooks/useDeepLink.ts` - React hook for deep linking
- `src/components/ShareButton/` - Share button component
- `src/components/DeepLinkTest/` - Testing component
- `DEEP_LINKING_IMPLEMENTATION.md` - This documentation

### Modified Files
- `src/navigators/Application.tsx` - Added deep link service integration
- `src/navigators/ProfileStackNavigator.tsx` - Added DeepLinkTest screen
- `src/@types/navigation.ts` - Added DeepLinkTest to navigation types
- `src/screens/Account/EnhancedAccount.tsx` - Added deep link test menu item

## Conclusion

The deep linking implementation provides a robust, scalable solution for content sharing in the Spred Mobile App. It supports multiple URL schemes, integrates seamlessly with the existing navigation system, and provides developer-friendly components for easy implementation.

The system is designed to be extensible and maintainable, with comprehensive error handling and testing capabilities.