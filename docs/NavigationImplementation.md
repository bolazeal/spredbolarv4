# Navigation Implementation Documentation

## Overview
This document outlines the navigation structure implementation for the Spred Mobile App v2. The navigation follows a hierarchical structure with proper separation of concerns and authentication flow.

## Navigation Structure

### Root Level - ApplicationNavigator
The root navigator is `ApplicationNavigator` which manages the highest level navigation flows:
- **Startup**: Initial loading screen
- **Main**: Bottom tab navigator (requires authentication)
- **Auth**: Authentication flow screens
- **ModalStack**: Overlay modals and dialogs

### Authentication Flow
The app implements a proper authentication flow:
1. **Startup** screen checks authentication status
2. If not authenticated, redirects to **Auth** navigator
3. After successful authentication, redirects to **Main** navigator

### Main Navigation - BottomTab
The main app interface uses a bottom tab navigator with 5 tabs:
1. **HOME** - HomeStackNavigator
2. **SHORTS** - Shorts screen
3. **UPLOAD** - Upload screen
4. **LIBRARY** - Download/Library screen
5. **ME** - ProfileStackNavigator

### Stack Navigators
Each tab (except Shorts and Upload) uses a stack navigator for nested navigation:

#### HomeStack
- Homepage
- MovieDetails
- PlayVideos
- CategoryScreen
- Search
- LivePlayer
- NewRelease

#### ProfileStack
- Account
- Settings
- SpredProfile
- SpredWallet
- SpredShare
- Wallet
- Deposit
- Receive
- Subscription
- Notifications
- Help
- About
- Backup
- Admin
- Performance
- NetworkTest
- DeepLinkTest
- OfflineTest

#### LibraryStack
- Download
- DownloadItems
- PlayDownloadedVideo
- Favorites
- Playlist
- WatchHistory

#### UploadStack
- Upload
- CreatorDashboard
- Analytics

#### ShortsStack
- Shorts
- ShortsPlayer

### Modal Navigation
The app uses a modal stack for overlays:
- QualitySelector
- UpdateDialog
- Success

## Implementation Details

### File Structure
```
src/
├── navigators/
│   ├── ApplicationNavigator.tsx (Root navigator)
│   ├── AuthNavigator.tsx (Authentication flow)
│   ├── BottomTab.tsx (Main bottom tab navigator)
│   ├── HomeStackNavigator.tsx (Home stack)
│   ├── ProfileStackNavigator.tsx (Profile stack)
│   ├── ModalStackNavigator.tsx (Modal stack)
│   └── ...
├── @types/
│   └── navigation.ts (Type definitions)
└── App.tsx (Entry point)
```

### Key Features

#### 1. Authentication Integration
- Uses AuthContext to manage authentication state
- Automatically redirects between auth and main flows
- Handles loading states during authentication checks

#### 2. Theme Integration
- Uses the app's theme system for consistent styling
- Adapts to dark/light mode changes

#### 3. Service Integration
- Integrates with ModalService for modal management
- Integrates with DeepLinkService for deep linking

#### 4. Error Handling
- Wrapped in ErrorBoundary for crash protection
- Proper error states for navigation failures

### Type Safety
The navigation implementation uses TypeScript for full type safety:
- Strictly typed navigation parameters
- Type-safe navigation prop usage
- Proper screen prop typing for all components

### Performance Considerations
- Navigator components created outside render functions to prevent recreation
- Efficient navigation state management
- Minimal re-renders through proper state handling

## Usage Examples

### Navigating to a Screen
```typescript
// Navigate to MovieDetails
navigation.navigate('Main', {
  screen: 'HomeStack',
  params: {
    screen: 'MovieDetails',
    params: { movieId: '123' }
  }
});

// Navigate to Profile
navigation.navigate('Main', {
  screen: 'ProfileStack',
  params: {
    screen: 'Account'
  }
});
```

### Opening a Modal
```typescript
// Open Quality Selector modal
navigation.navigate('ModalStack', {
  screen: 'QualitySelector',
  params: { videoId: '123' }
});
```

## Testing
The navigation structure has been tested for:
- Proper authentication flow
- Screen transitions
- Modal presentation
- Deep linking
- Theme integration
- Performance

## Future Enhancements
- Dynamic tab configuration
- Advanced deep linking patterns
- Navigation analytics
- A/B testing for navigation flows