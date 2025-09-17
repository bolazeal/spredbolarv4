# Spred Mobile App - Complete Streaming Platform

A comprehensive React Native streaming application with advanced features including video playback, social interactions, and offline capabilities.

## Features

### Core Streaming
- **Video Player**: Enhanced player with quality selection, subtitles, and gesture controls
- **Live Streaming**: Real-time streaming with viewer counts and categories
- **Offline Downloads**: Download videos for offline viewing with quality options
- **Spred Sharing**: Peer-to-peer offline content sharing

### User Experience
- **Personalized Homepage**: Continue watching, trending content, recommendations
- **Advanced Search**: Debounced search with filters and caching
- **Watch History**: Progress tracking with resume functionality
- **Favorites**: Content organization and management
- **Playlists**: Custom playlist creation and management

### Social Features
- **Comments System**: User comments and interactions
- **Like System**: Content rating and engagement
- **Social Sharing**: Share content across platforms
- **User Profiles**: Complete profile management

### Technical Features
- **Analytics**: Comprehensive user behavior tracking
- **Performance Monitoring**: Cache management and optimization
- **Offline Support**: Network-aware functionality
- **Push Notifications**: Real-time notifications
- **Content Moderation**: Automated content filtering
- **Backup & Restore**: Data backup and recovery
- **Auto Updates**: Seamless app updates
- **Error Reporting**: Crash reporting and debugging
- **MCP Integration**: Figma design implementation with Chakra UI components

### Admin Features
- **Admin Panel**: App management and statistics
- **Content Management**: Moderation and reporting
- **User Analytics**: Detailed usage insights
- **Broadcast Notifications**: Push notification management

## Installation

```bash
# Install dependencies
npm install

# iOS setup
cd ios && pod install && cd ..

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## Architecture

### Services
- **UserService**: User management and profiles
- **AnalyticsService**: User behavior tracking
- **NotificationService**: Push notifications
- **OfflineService**: Offline content management
- **CacheService**: Performance optimization
- **SecurityService**: Data encryption and security
- **SocialService**: Social interactions
- **RecommendationService**: AI-powered recommendations
- **BackupService**: Data backup and restore
- **UpdateService**: App update management
- **ErrorReportingService**: Error tracking
- **FigmaService**: Figma API integration

### Components
- **LazyImage**: Optimized image loading
- **VideoThumbnail**: Enhanced video thumbnails
- **QualitySelector**: Video quality selection
- **UpdateDialog**: Update notifications
- **Enhanced UI Components**: Animations and interactions
- **FigmaDesignComponent**: MCP-generated components from Figma designs

### Screens
- **Homepage**: Main content discovery
- **PlayVideos**: Video player with full features
- **Search**: Advanced content search
- **Account**: User profile management
- **Download**: Offline content management
- **Settings**: App configuration
- **Notifications**: Notification center
- **Analytics**: Usage statistics
- **Admin**: Administrative controls
- **Live**: Live streaming discovery
- **Backup**: Data backup interface

## Configuration

### Environment Variables
Create `.env` file:
```
FIGMA_TOKEN=your_figma_token
FIGMA_FILE_ID=your_figma_file_id
API_BASE_URL=https://api.spred.cc
```

### Brand Colors
- Primary: `#F45303` (Orange)
- Background: `#343333` (Dark Grey)
- Cards: `#2a2a2a` (Medium Grey)

## Development

### Code Structure
```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
├── services/           # Business logic services
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── constants/          # App constants
└── types/              # TypeScript definitions
```

### MCP Integration
This project includes Model Context Protocol (MCP) integration for implementing Figma designs using Chakra UI components:

- **Chakra UI MCP Server**: For generating React Native components with Chakra UI v3
- **Figma MCP Server**: For accessing Figma design data

See [MCP_INTEGRATION.md](MCP_INTEGRATION.md) for detailed usage instructions.

### Key Technologies
- React Native 0.72.3
- TypeScript
- React Navigation 6
- AsyncStorage
- Vector Icons
- Gesture Handler
- Reanimated
- NetInfo
- Chakra UI v3 (via MCP)
- Figma API Integration

## Deployment

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
```bash
cd ios
xcodebuild -workspace SpredMobileApp.xcworkspace -scheme SpredMobileApp archive
```

## License

Private - Spred Mobile Application

## Support

For technical support, contact the development team.