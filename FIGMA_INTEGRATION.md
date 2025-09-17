# Figma Design Collaboration Integration

This document explains how to use the Figma API integration for design collaboration in the Spre Mobile App.

## Setup Instructions

1. Obtain a Figma personal access token:
   - Go to Figma.com
   - Click on your profile picture → Settings
   - Scroll to "Personal access tokens"
   - Click "Generate new token"
   - Copy the token

2. Add the token to your `.env` file:
   ```
   FIGMA_TOKEN=your_personal_access_token_here
   FIGMA_PROJECT_ID=your_project_id_here
   ```

3. Install required dependencies (if not already installed):
   ```bash
   npm install axios
   ```

## Key Features

### 1. Figma File Management
- View all design files in your Figma project
- See file thumbnails and last modified dates
- Select files to view details

### 2. Component Library
- Browse design components
- View component thumbnails and descriptions
- Search for specific components

### 3. Comment System
- View comments on design files
- Add new comments
- Resolve existing comments

### 4. Image Export
- Export design nodes as images
- Cached image loading for better performance

## How to Use

### In Screens
The main `FigmaDesignCollaboration` screen provides a complete interface for:
1. Browsing Figma files
2. Viewing design components
3. Managing design comments

To navigate to this screen:
```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();
navigation.navigate('FigmaDesignCollaboration');
```

### In Custom Components
You can use the Figma context in any component:

```typescript
import { useFigmaContext } from '../contexts/FigmaContext';

const MyComponent = () => {
  const { files, components, comments, loading, error } = useFigmaContext();
  
  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error}</Text>;
  
  return (
    // Your component UI here
  );
};
```

### Using Figma Hooks Directly
You can also use the Figma hooks directly:

```typescript
import { useFigma } from '../hooks/useFigma';

const MyComponent = () => {
  const { files, refreshFiles, loading } = useFigma();
  
  useEffect(() => {
    refreshFiles();
  }, []);
  
  // Render your component
};
```

## Customization

### Adding New Figma Features
1. Extend the `FigmaApiService` in `src/services/figma/figmaApi.ts`
2. Add new methods following the existing patterns
3. Update the `useFigma` hook to expose new functionality
4. Create new components as needed

### Styling Components
All Figma components use StyleSheet for styling. You can customize the appearance by modifying the styles in each component file.

## Troubleshooting

### Common Issues

1. **"FIGMA_TOKEN is not set" error**
   - Make sure you've added your Figma personal access token to the `.env` file

2. **"Failed to fetch project files" error**
   - Verify your FIGMA_PROJECT_ID is correct
   - Ensure your token has access to the project

3. **Images not loading**
   - Check your internet connection
   - Verify the file/node IDs are correct

### API Rate Limits
Figma's API has rate limits. If you encounter rate limiting issues:
- Implement exponential backoff in API calls
- Cache responses more aggressively
- Reduce the frequency of API calls

## Security Considerations

1. **Token Storage**
   - Never commit your Figma token to version control
   - The token is stored in `.env` which is in `.gitignore`

2. **Token Permissions**
   - Generate tokens with minimal required permissions
   - Regularly rotate tokens

## Future Enhancements

Potential improvements to the Figma integration:
1. Real-time comment updates using Figma webhooks
2. Design version comparison
3. Prototype preview
4. Team member management
5. Design system compliance checking

## API Documentation

For detailed information about available Figma API endpoints, refer to the [official Figma API documentation](https://www.figma.com/developers/api).