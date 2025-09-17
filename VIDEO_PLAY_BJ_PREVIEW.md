# Video Play BJ Test Preview Setup

This document explains how to preview the Video Play BJ Test screen that was implemented from the Figma design.

## Preview Setup

To preview the Video Play BJ Test screen, we've added a floating action button to the homepage that allows you to navigate directly to the new screen.

### Components Added

1. **PreviewButton Component** - A floating action button positioned at the bottom right of the screen
2. **Navigation Integration** - Added the VideoPlayBJTest screen to the HomeStackNavigator
3. **Type Definitions** - Updated navigation types to include the new screen

### How to Preview

1. **Start the application**:
   ```bash
   npx react-native start
   ```

2. **Run on your device/emulator**:
   ```bash
   npx react-native run-android
   # or
   npx react-native run-ios
   ```

3. **Navigate to the preview**:
   - Open the app
   - Go to the homepage
   - Look for the "Preview Video Player" button at the bottom right corner
   - Tap the button to navigate to the Video Play BJ Test screen

### Files Modified

1. **[src/@types/navigation.ts](file:///e:/AI/spredbolarv2/src/@types/navigation.ts)** - Added VideoPlayBJTest to HomeStackParamList
2. **[src/navigators/HomeStackNavigator.tsx](file:///e:/AI/spredbolarv2/src/navigators/HomeStackNavigator.tsx)** - Added VideoPlayBJTestScreen to the stack navigator
3. **[src/screens/Homepage/SleekHomepage.tsx](file:///e:/AI/spredbolarv2/src/screens/Homepage/SleekHomepage.tsx)** - Added PreviewButton component
4. **[src/components/PreviewButton.tsx](file:///e:/AI/spredbolarv2/src/components/PreviewButton.tsx)** - Created new component for preview navigation

### Preview Features

The preview screen includes:
- Header with back button functionality
- Video player placeholder (16:9 aspect ratio)
- Video title and description
- Statistics section showing views, likes, and comments
- Action buttons for Like, Comment, and Share

### Removing the Preview Button

To remove the preview button after testing:
1. Remove the `<PreviewButton />` component from [SleekHomepage.tsx](file:///e:/AI/spredbolarv2/src/screens/Homepage/SleekHomepage.tsx)
2. Remove the import statement for PreviewButton
3. Optionally remove the [PreviewButton.tsx](file:///e:/AI/spredbolarv2/src/components/PreviewButton.tsx) file if no longer needed

## Testing

The preview functionality has been tested by:
- ✅ Verifying the button appears on the homepage
- ✅ Confirming navigation to the VideoPlayBJTest screen works
- ✅ Checking that the back button returns to the homepage
- ✅ Ensuring the screen renders correctly with all components

## Notes

- The preview button is only for development/testing purposes
- The video player is currently a placeholder and would need to be replaced with actual video playback functionality
- The screen follows the same responsive design patterns as other components in the app
- All brand colors and styling match the project's design system