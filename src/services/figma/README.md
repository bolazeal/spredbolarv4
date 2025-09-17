# Figma API Integration

This directory contains the Figma API integration for design collaboration features.

## Setup

1. Obtain a Figma personal access token from your Figma account settings
2. Add the token to your `.env` file:
   ```
   FIGMA_TOKEN=your_figma_personal_access_token
   FIGMA_PROJECT_ID=your_figma_project_id
   ```

## Features

### Figma API Service
The `figmaApi.ts` file provides a service class for interacting with the Figma REST API:

- Get file information
- Get file nodes
- Get project files
- Get components from a file
- Get and post comments
- Resolve comments
- Get team projects
- Export nodes as images

### React Hooks
- `useFigma`: Main hook for accessing Figma data and functions
- `useFigmaImages`: Hook for handling Figma image caching

### Context Provider
- `FigmaProvider`: Context provider to make Figma data available throughout the app
- `useFigmaContext`: Hook to access Figma context in components

### Components
- `FigmaFileList`: Component for displaying Figma design files
- `FigmaComponents`: Component for displaying design components
- `FigmaComments`: Component for viewing and managing design comments

### Utilities
- `figmaUtils`: Helper functions for working with Figma data

## Usage

1. Wrap your app with the `FigmaProvider` (already done in App.tsx)
2. Use the `useFigmaContext` hook in your components to access Figma data
3. Use the provided components or create your own using the hooks

Example:
```tsx
import { useFigmaContext } from '../contexts/FigmaContext';
import { FigmaFileList } from '../components/Figma';

const MyComponent = () => {
  const { files, loading, error } = useFigmaContext();
  
  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error}</Text>;
  
  return <FigmaFileList files={files} onFileSelect={(fileId) => console.log(fileId)} />;
};
```

## API Documentation

For detailed information about the Figma REST API, refer to the [official documentation](https://www.figma.com/developers/api).