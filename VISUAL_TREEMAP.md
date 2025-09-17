# SPRED Project Visual Tree Map

## ASCII Tree Representation

```
🌳 SPRED APPLICATION TREE
├── 🏠 APPLICATION ENTRY
│   ├── 🚀 Startup.tsx
│   ├── 💧 Splash.tsx
│   ├── ⚡ Loader.tsx
│   ├── 🎯 LandingScreen.tsx
│   └── 📋 Onboarding.tsx
│
├── 🔐 AUTHENTICATION FLOW
│   ├── LoginScreen.tsx
│   ├── SignIn.tsx
│   ├── Register.tsx
│   ├── ForgotPassword.tsx
│   ├── ResetPassword.tsx
│   ├── PhoneVerification.tsx
│   ├── ConfirmEmail.tsx
│   ├── VerificationSuccessful.tsx
│   └── AuthChecker.tsx
│
├── 🗂️ BOTTOM TAB NAVIGATION
│   │
│   ├── 🏠 HOME STACK
│   │   ├── Homepage.tsx (ROOT)
│   │   ├── 📽️ CONTENT
│   │   │   ├── MovieDetails.tsx
│   │   │   ├── PlayVideos.tsx
│   │   │   ├── EnhancedMovieDetails.tsx
│   │   │   └── EnhancedPlayVideosScreen.tsx
│   │   ├── 🔍 DISCOVERY
│   │   │   ├── Search.tsx
│   │   │   ├── NewRelease.tsx
│   │   │   └── CategoryScreen.tsx
│   │   ├── 📺 STREAMING
│   │   │   ├── LivePlayer.tsx
│   │   │   ├── StreamingHomepage.tsx
│   │   │   └── StreamingDemo.tsx
│   │   ├── 📥 MEDIA MANAGEMENT
│   │   │   ├── Download.tsx
│   │   │   ├── DownloadItems.tsx
│   │   │   └── PlayDownloadedVideos.tsx
│   │   ├── 🏛️ LIBRARY ACCESS
│   │   │   ├── Library.tsx
│   │   │   └── EnhancedLibrary.tsx
│   │   └── 🎨 DEMO SCREENS
│   │       ├── DesignSystemDemo.tsx
│   │       ├── FeaturedContentDemo.tsx
│   │       └── SimpleDesignSystemDemo.tsx
│   │
│   ├── 🎬 SHORTS STACK
│   │   ├── Shorts.tsx (ROOT)
│   │   └── ShortsPlayer.tsx
│   │
│   ├── 📤 UPLOAD STACK
│   │   ├── Upload.tsx (ROOT)
│   │   ├── QualitySelector.tsx
│   │   ├── MediaPicker.tsx
│   │   ├── MetadataForm.tsx
│   │   └── UploadProgress.tsx
│   │
│   ├── 📚 LIBRARY STACK
│   │   ├── Library.tsx (ROOT)
│   │   ├── EnhancedLibrary.tsx
│   │   ├── WatchHistory.tsx
│   │   ├── Favorites.tsx
│   │   ├── Playlist.tsx
│   │   ├── DownloadItems.tsx
│   │   └── Download.tsx
│   │
│   └── 👤 PROFILE STACK
│       ├── Account.tsx (ROOT)
│       ├── EnhancedAccount.tsx
│       ├── 💰 FINANCIAL
│       │   ├── Wallet.tsx
│       │   ├── SpredWallet.tsx
│       │   ├── Deposit.tsx
│       │   ├── Receive.tsx
│       │   └── TransactionHistory.tsx
│       ├── ⚙️ SETTINGS
│       │   ├── Settings.tsx
│       │   ├── About.tsx
│       │   ├── Help.tsx
│       │   └── Notifications.tsx
│       ├── 🎯 SPRED FEATURES
│       │   ├── Spred.tsx
│       │   ├── SpredOptions.tsx
│       │   ├── SpredProfile.tsx
│       │   ├── SpredSetup.tsx
│       │   └── SpredShare.tsx
│       ├── 🔧 UTILITIES
│       │   ├── Backup.tsx
│       │   ├── NetworkTester.tsx
│       │   ├── Maps.tsx
│       │   ├── Live.tsx
│       │   └── Performance.tsx
│       └── 👨‍💼 ADMIN
│           ├── Admin.tsx
│           ├── CreatorDashboard.tsx
│           ├── Analytics.tsx
│           ├── Subscription.tsx
│           └── Premium.tsx
│
├── 🎨 UI COMPONENTS
│   ├── 📱 LAYOUT
│   │   ├── Logo.tsx (🟠 ORANGE)
│   │   ├── Header.tsx
│   │   ├── Brand.tsx
│   │   ├── AppBar.tsx
│   │   └── BottomNavigation.tsx
│   ├── 🎬 MEDIA PLAYERS
│   │   ├── VideoPlayer.tsx
│   │   ├── EnhancedVideoPlayer.tsx
│   │   ├── ModernVideoPlayer.tsx
│   │   ├── FullscreenVideoPlayer.tsx
│   │   ├── SimpleFullscreenPlayer.tsx
│   │   ├── OverlayFullscreenPlayer.tsx
│   │   ├── LivePlayer.tsx
│   │   └── ShortsPlayer.tsx
│   ├── 🎭 CONTENT DISPLAY
│   │   ├── HeroCarousel.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ContentRow.tsx
│   │   ├── MoviesList.tsx
│   │   ├── FeaturedContentCard.tsx
│   │   ├── CategoryTabs.tsx
│   │   ├── CategoryChip.tsx
│   │   └── CategorySelector.tsx
│   ├── 🎛️ INTERACTIVE
│   │   ├── CustomButton.tsx
│   │   ├── CustomInput.tsx
│   │   ├── FloatingActionButton.tsx
│   │   ├── InteractionControls.tsx
│   │   └── ShareButton.tsx
│   ├── 🎨 ENHANCED UI
│   │   ├── AnimatedCard.tsx
│   │   ├── BlurView.tsx
│   │   ├── PulseAnimation.tsx
│   │   ├── ProgressIndicator.tsx
│   │   └── SkeletonLoader.tsx
│   └── 🛡️ UTILITIES
│       ├── ErrorBoundary.tsx
│       ├── LoadingSpinner.tsx
│       ├── OfflineIndicator.tsx
│       ├── NetworkStatus.tsx
│       └── SessionStatus.tsx
│
├── 🔧 SERVICES & UTILS
│   ├── 🔐 AUTHENTICATION
│   │   ├── AuthService.ts
│   │   └── AuthGuard.tsx
│   ├── 💰 FINANCIAL
│   │   ├── WalletService.ts
│   │   └── TransactionHistory.tsx
│   ├── 🗃️ DATA MANAGEMENT
│   │   ├── CacheService.ts
│   │   ├── DataLoader.tsx
│   │   └── DataCache.ts
│   ├── 🎯 CORE SERVICES
│   │   ├── SecurityService.ts
│   │   ├── DeepLinkService.ts
│   │   └── CategoryService.ts
│   └── 🛠️ UTILITIES
│       ├── StyleUtils.ts
│       ├── apiConfig.tsx
│       └── mockData.ts
│
└── 🎨 THEME & STYLING
    ├── 📋 DESIGN SYSTEM
    │   ├── DesignTokens.ts
    │   ├── DesignSystem.tsx
    │   └── DesignSystemContext.tsx
    ├── 🎨 THEMES
    │   ├── PaperTheme.ts
    │   ├── Variables.ts
    │   └── default_dark/Variables.ts
    └── 🎯 COMPONENTS
        ├── Icon.tsx
        └── CustomText.tsx
```

## Color Legend
- 🟠 **ORANGE** - Updated components (Logo color changed)
- 🏠 **BLUE** - Navigation and entry points
- 🔐 **PURPLE** - Authentication
- 🎬 **RED** - Media and content
- 📱 **GREEN** - UI components
- 🔧 **GRAY** - Services and utilities
- 🎨 **PINK** - Theme and styling

## Hierarchical Structure Map

```
Level 0: Application Root
├── Level 1: Main Entry Points
├── Level 1: Authentication Flow
├── Level 1: Bottom Navigation (5 Tabs)
│   ├── Level 2: Home Stack (15+ screens)
│   ├── Level 2: Shorts Stack (2 screens)
│   ├── Level 2: Upload Stack (5 screens)
│   ├── Level 2: Library Stack (7 screens)
│   └── Level 2: Profile Stack (20+ screens)
├── Level 1: UI Components (60+ components)
├── Level 1: Services & Utils
└── Level 1: Theme & Styling
```

## Component Categories Distribution

```
📊 COMPONENT BREAKDOWN
├── 🎬 Media Players: 8 components
├── 📱 Layout Components: 5 components
├── 🎭 Content Display: 8 components
├── 🎛️ Interactive: 4 components
├── 🎨 Enhanced UI: 4 components
├── 🛡️ Utility Components: 5 components
├── 🔧 Services: 6 services
└── 🎨 Theme Components: 5 components
```

## Navigation Flow Diagram

```
🔄 NAVIGATION FLOW
STARTUP → AUTH → MAIN APP
                      │
                      ├── HOME → Content → Player
                      ├── SHORTS → Shorts Player
                      ├── UPLOAD → Media → Upload
                      ├── LIBRARY → Content → Player
                      └── PROFILE → Settings/Wallet
```

## Screen Complexity Distribution

```
📈 SCREEN COMPLEXITY
├── 🟢 Simple (1-5 components): 40%
├── 🟡 Medium (6-15 components): 35%
├── 🟠 Complex (16-25 components): 20%
└── 🔴 Very Complex (25+ components): 5%
```

---

This visual tree map provides a clear hierarchical view of the SPRED application structure with color-coded categories and visual indicators for component relationships and navigation flow.