# SPRED Project Site Map

## Project Overview
SPRED is a React Native video streaming application with comprehensive features for content discovery, playback, and social interaction.

## Navigation Structure

### Main Navigation (Bottom Tab)
The app uses a bottom tab navigation with 5 main sections:

1. **HomeStack** - Main content discovery and playback
2. **ShortsStack** - Short-form video content
3. **UploadStack** - Content upload functionality
4. **LibraryStack** - Personal content library
5. **ProfileStack** - User profile and settings

## Screen Architecture

### 1. Home Stack (`HomeStackNavigator`)
**Root**: Homepage
- **Homepage** - Main landing screen with content feed
- **MovieDetails** - Detailed movie/show information
- **PlayVideos** - Video playback screen
- **Search** - Content search functionality
- **LivePlayer** - Live content playback
- **NewRelease** - New content releases
- **Spred** - SPRED social features
- **SpredOptions** - SPRED settings
- **Receive** - Content receiving/sharing
- **DownloadItems** - Download management
- **Download** - Download interface
- **Library** - Basic library view
- **EnhancedLibrary** - Enhanced library with more features
- **CategoryScreen** - Content categories
- **EnhancedCategoryScreen** - Enhanced category browsing
- **PlayDownloadedVideos** - Offline video playback
- **StreamingDemo** - Streaming demonstration
- **FeaturedContentDemo** - Featured content showcase
- **DesignSystemDemo** - UI component demonstration

### 2. Profile Stack (`ProfileStackNavigator`)
- **Account** - User account management
- **EnhancedAccount** - Enhanced account features
- **Settings** - Application settings
- **About** - About the application
- **Help** - Help and support
- **Notifications** - Notification management
- **Analytics** - Usage analytics
- **Admin** - Administrative features
- **Wallet** - Wallet functionality
- **SpredWallet** - SPRED wallet features
- **Deposit** - Deposit functionality
- **Receive** (Financial) - Receive payments
- **SpredProfile** - SPRED profile management
- **SpredOptions** - SPRED configuration
- **SpredSetup** - SPRED setup wizard
- **SpredShare** - SPRED sharing features
- **Backup** - Data backup
- **CreatorDashboard** - Content creator tools
- **Performance** - Performance metrics

### 3. Library Stack (`LibraryStackNavigator`)
- **Library** - Personal media library
- **EnhancedLibrary** - Enhanced library features
- **WatchHistory** - Viewing history
- **Favorites** - Favorite content
- **Playlist** - Playlist management
- **DownloadItems** - Downloaded content
- **Download** - Download management

### 4. Upload Stack (`UploadStackNavigator`)
- **Upload** - Content upload interface
- **QualitySelector** - Quality selection for uploads
- **MediaPicker** - Media selection
- **MetadataForm** - Content metadata input
- **UploadProgress** - Upload progress tracking

### 5. Shorts Stack (`ShortsStackNavigator`)
- **Shorts** - Short-form video feed
- **ShortsPlayer** - Shorts video player

### Authentication Flow
- **AuthNavigator** - Authentication navigation container
- **LoginScreen** - User login
- **SignIn** - Sign in functionality
- **Register** - User registration
- **ForgotPassword** - Password recovery
- **ResetPassword** - Password reset
- **PhoneVerification** - Phone number verification
- **ConfirmEmail** - Email confirmation
- **VerificationSuccessful** - Verification success screen
- **Success** - Generic success screen
- **AuthChecker** - Authentication state checker

### Application Entry Points
- **Startup** - Application startup screen
- **Splash** - Splash screen
- **Loader** - Loading screen
- **LandingScreen** - Landing page
- **Onboarding** - User onboarding

### Utility Screens
- **NetworkTester** - Network connectivity testing
- **Maps** - Map functionality
- **Live** - Live content discovery
- **Subscription** - Subscription management
- **Premium** - Premium features

## Key Components

### UI Components
- **Logo** - SPRED logo component (now with orange text)
- **Header** - App header component
- **Brand** - Brand components
- **AppBar** - Application bar
- **CustomButton** - Custom button implementation
- **CustomInput** - Custom input fields
- **CustomText** - Custom text styling
- **ErrorBoundary** - Error handling wrapper
- **LoadingSpinner** - Loading indicators
- **SkeletonLoader** - Content loading skeletons
- **ErrorState** - Error display components
- **OfflineIndicator** - Offline status indicator

### Media Components
- **VideoPlayer** - Basic video player
- **EnhancedVideoPlayer** - Enhanced video player
- **ModernVideoPlayer** - Modern video player implementation
- **FullscreenVideoPlayer** - Fullscreen video playback
- **SimpleFullscreenPlayer** - Simplified fullscreen player
- **OverlayFullscreenPlayer** - Overlay-based fullscreen player
- **VideoThumbnail** - Video thumbnail display
- **PlayVideos** - Video playback component
- **PlayDownloadedVideos** - Offline video playback
- **LivePlayer** - Live content player
- **ShortsPlayer** - Shorts video player

### Content Display Components
- **HeroCarousel** - Featured content carousel
- **HeroSection** - Hero content section
- **ContentRow** - Horizontal content rows
- **MoviesList** - Movie listing component
- **FeaturedContentCard** - Featured content cards
- **CategoryTabs** - Category navigation tabs
- **CategoryChip** - Category selection chips
- **CategorySelector** - Category selection interface
- **StreamingHomepage** - Streaming home interface
- **StreamingHomepage** - Alternative streaming interface

### Navigation Components
- **BottomNavigation** - Bottom navigation bar
- **Backheader** - Header with back button
- **BottomTab** - Tab navigation implementation

### Enhanced UI Components
- **AnimatedCard** - Animated card components
- **BlurView** - Background blur effects
- **PulseAnimation** - Pulse animations
- **ProgressIndicator** - Progress indicators
- **FloatingActionButton** - Floating action buttons
- **InteractionControls** - User interaction controls

### Utility Components
- **AuthGuard** - Authentication guard
- **NetworkStatus** - Network status monitoring
- **SessionStatus** - Session status display
- **ConnectionError** - Connection error handling
- **LogoutButton** - Logout functionality
- **UpdateDialog** - Application update dialog
- **ShareModal** - Content sharing modal
- **ShareButton** - Share action button
- **AlertModal** - Alert dialog modal
- **TransactionHistory** - Transaction history display

### Data Management
- **DataLoader** - Data loading utilities
- **LazyImage** - Lazy image loading
- **OptimizedImage** - Optimized image display
- **VirtualizedList** - Virtualized list performance
- **MediaPreview** - Media preview functionality

### Upload & Media
- **MediaPicker** - Media selection
- **MetadataForm** - Content metadata input
- **UploadProgress** - Upload progress tracking
- **QualitySelector** - Quality selection interface

### Design System
- **DesignSystemDemo** - Design system showcase
- **SimpleDesignSystemDemo** - Simplified design demo
- **DesignSystemDemoButton** - Design system buttons
- **SpredOriginalDesign** - Original SPRED design components

## Services & Utils

### Core Services
- **AuthService** - Authentication management
- **WalletService** - Wallet functionality
- **CacheService** - Caching system
- **SecurityService** - Security features
- **DeepLinkService** - Deep linking handling
- **CategoryService** - Category management

### Utilities
- **StyleUtils** - Styling utilities
- **apiConfig** - API configuration
- **apiTest** - API testing
- **apiTestUtils** - API testing utilities
- **mockData** - Mock data generation

## Theme & Styling

### Theme Structure
- **PaperTheme** - Paper-based theming
- **Variables** - Theme variables
- **DesignTokens** - Design system tokens
- **DesignSystem** - Design system implementation
- **DesignSystemContext** - Design system context provider

## Key Features

### Video Streaming
- Multiple video player implementations
- Live streaming support
- Short-form video content
- Offline video playback
- Quality selection
- Download management

### Social Features
- SPRED social platform integration
- Content sharing
- User profiles
- Creator dashboard
- Content interaction

### User Management
- Authentication flow
- Account management
- Subscription handling
- Premium features

### Content Management
- Content upload
- Media organization
- Library management
- Watch history
- Favorites system

### Monetization
- Wallet functionality
- Transaction management
- Deposit/receive features
- Premium subscriptions

## Technical Architecture

### Navigation Framework
- React Navigation with stack and tab navigators
- Deep linking support
- Modal navigation
- Custom tab bar implementation

### State Management
- Context API for design system
- Service-based architecture
- RTK Query integration

### Performance Optimizations
- Virtualized lists
- Lazy loading
- Image optimization
- Skeleton loading states

### Error Handling
- Error boundaries
- Network error handling
- Connection state management
- Graceful degradation

---

This site map provides a comprehensive overview of the SPRED application structure, showing the relationship between screens, components, and services in the React Native application.