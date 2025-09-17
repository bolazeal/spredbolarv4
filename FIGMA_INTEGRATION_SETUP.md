# Figma Integration Setup Guide

This guide will help you set up the Figma API integration for design collaboration in the Spre Mobile App.

## Prerequisites

1. A Figma account with access to the project you want to integrate
2. A Figma personal access token
3. The Figma project ID

## Step 1: Get Your Figma Personal Access Token

1. Log in to your Figma account
2. Go to your profile settings (click your avatar in the top right)
3. Select "Settings" from the dropdown menu
4. Scroll down to the "Personal access tokens" section
5. Click "Create new token"
6. Give your token a name (e.g., "Spre Mobile App")
7. Copy the generated token (you won't be able to see it again)

## Step 2: Find Your Figma Project ID

1. Open the Figma project you want to integrate
2. Look at the URL in your browser's address bar
3. The URL format is: `https://www.figma.com/files/project/{PROJECT_ID}/{PROJECT_NAME}`
4. Copy the PROJECT_ID from the URL

## Step 3: Configure Environment Variables

Open the `.env` file in the root of your project and add your Figma credentials:

```env
# Figma Integration
FIGMA_TOKEN=your_actual_figma_token_here
FIGMA_PROJECT_ID=your_actual_figma_project_id_here
```

Replace `your_actual_figma_token_here` with your personal access token and `your_actual_figma_project_id_here` with your project ID.

## Step 4: Install Required Dependencies

Make sure you have all required dependencies installed:

```bash
npm install axios @react-native-async-storage/async-storage
```

If you encounter peer dependency issues, you can use:

```bash
npm install axios @react-native-async-storage/async-storage --legacy-peer-deps
```

## Step 5: Test the Integration

1. Start your React Native development server:

```bash
npx react-native start
```

2. Run the app on your desired platform:

For iOS:
```bash
npx react-native run-ios
```

For Android:
```bash
npx react-native run-android
```

3. Navigate to the Figma Design Collaboration screen in the app

## Troubleshooting

### Environment Variables Not Loading

If your environment variables aren't loading:

1. Make sure `inline-dotenv` is in your `babel.config.js` plugins
2. Restart your development server
3. Clear the React Native cache:

```bash
npx react-native start --reset-cache
```

### API Access Errors

If you're getting API access errors:

1. Verify your personal access token is correct
2. Ensure your token has access to the project
3. Check that the project ID is correct
4. Make sure your token hasn't expired (tokens don't expire unless revoked)

### Network Issues

If you're experiencing network issues:

1. Ensure you have internet connectivity
2. Check that your device can access `https://api.figma.com`
3. Verify that your firewall isn't blocking requests

## Features Included

The Figma integration includes:

1. **File Browser**: View all files in your Figma project
2. **Component Library**: Browse design components
3. **Comment System**: View and post comments on designs
4. **Image Caching**: Efficiently cache Figma images for better performance
5. **Design Review Panel**: Review designs directly in the app

## Customization

You can customize the Figma integration by modifying:

- `src/services/figma/figmaApi.ts` - API service layer
- `src/hooks/useFigma.ts` - React hooks for data management
- `src/contexts/FigmaContext.tsx` - Context provider
- `src/components/Figma/` - UI components
- `src/screens/FigmaDesignCollaboration.tsx` - Main screen

## Security Notes

- Never commit your personal access token to version control
- The `.env` file is included in `.gitignore` to prevent accidental commits
- For production builds, consider using more secure methods to store sensitive credentials