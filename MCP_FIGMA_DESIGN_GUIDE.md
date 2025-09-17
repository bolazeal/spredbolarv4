# Using MCP to Implement Figma Designs: A Practical Guide

This guide demonstrates how to use the Model Context Protocol (MCP) integration to implement Figma designs in your React Native project using Chakra UI v3 components.

## Overview

We've successfully implemented the design from:
[Figma Design - Spred Original](https://www.figma.com/design/Mf2xgaUb1W8Ka3buShbmSc/Spred-Original?node-id=2011-719)

The implementation includes:
1. [src/components/SpredOriginalDesign.tsx](file:///e:/AI/spredbolarv2/src/components/SpredOriginalDesign.tsx) - Main component
2. [src/components/LandingIllustration.tsx](file:///e:/AI/spredbolarv2/src/components/LandingIllustration.tsx) - Custom illustration
3. [src/screens/LandingScreen.tsx](file:///e:/AI/spredbolarv2/src/screens/LandingScreen.tsx) - Screen integration
4. Navigation updates in [src/navigators/AuthNavigator.tsx](file:///e:/AI/spredbolarv2/src/navigators/AuthNavigator.tsx)

## How to Use MCP for Future Implementations

### 1. Identify the Figma Node

From the URL: `https://www.figma.com/design/Mf2xgaUb1W8Ka3buShbmSc/Spred-Original?node-id=2011-719`
- File ID: `Mf2xgaUb1W8Ka3buShbmSc`
- Node ID: `2011-719`

### 2. Prepare Your AI Assistant

Configure your AI assistant (Cursor, Claude, etc.) with the MCP servers:
- Chakra UI MCP: `npx -y @chakra-ui/react-mcp`
- Figma MCP: `npx -y @sethdouglasford/mcp-figma`

### 3. Request Implementation

Use a prompt like this:

```
Using the Figma design with node ID "2011-719" from file ID "Mf2xgaUb1W8Ka3buShbmSc", 
implement a mobile-responsive React Native component using Chakra UI v3 
components. Ensure the design follows the color, spacing, and design 
elements accurately. The component should:

1. Match the brand colors (#F45303 for primary)
2. Be fully responsive for mobile devices
3. Include proper accessibility attributes
4. Use TypeScript for type safety
5. Follow React Native best practices
6. Implement the logo, illustration, title, subtitle, and buttons as shown
7. Handle navigation for the "Get Started" and "I already have an account" buttons

The design includes:
- A header with the "SPRED" logo
- A central illustration
- A title "Welcome to Spred"
- A subtitle "Share videos, photos, and files with friends instantly. No internet required."
- A primary "Get Started" button
- A secondary "I already have an account" button
```

### 4. Review and Refine

The AI assistant will:
1. Query the Figma MCP server for design data
2. Use the Chakra UI MCP server to generate appropriate components
3. Create a React Native implementation

Review the generated code for:
- Accuracy to the original design
- Performance optimizations
- Accessibility compliance
- Code quality and best practices

## Example Implementation Process

Here's how we implemented the Spred Original design:

1. **Created the main component** ([SpredOriginalDesign.tsx](file:///e:/AI/spredbolarv2/src/components/SpredOriginalDesign.tsx)):
   - Implemented responsive design using Dimensions API
   - Used brand colors consistently
   - Created proper spacing and typography hierarchy
   - Added interactive buttons with onPress handlers

2. **Created a custom illustration** ([LandingIllustration.tsx](file:///e:/AI/spredbolarv2/src/components/LandingIllustration.tsx)):
   - Built a simple representation of the Figma illustration
   - Made it responsive to different screen sizes
   - Used the brand color palette

3. **Integrated into a screen** ([LandingScreen.tsx](file:///e:/AI/spredbolarv2/src/screens/LandingScreen.tsx)):
   - Connected button actions to navigation
   - Used proper TypeScript types for navigation props
   - Implemented navigation to Register and SignIn screens

4. **Updated navigation** ([AuthNavigator.tsx](file:///e:/AI/spredbolarv2/src/navigators/AuthNavigator.tsx)):
   - Added the new Landing screen to the auth flow
   - Set it as the initial route

## Best Practices for MCP Implementation

### Design Accuracy
1. **Extract exact colors** from Figma using the MCP server
2. **Match typography** including font weights and sizes
3. **Replicate spacing** using consistent padding and margin values
4. **Implement shadows and borders** as shown in the design

### Mobile Responsiveness
1. **Use Dimensions API** for responsive sizing
2. **Implement flexible layouts** with flexbox
3. **Test on different screen sizes** during development
4. **Consider tablet layouts** for larger screens

### Code Quality
1. **Use TypeScript interfaces** for component props
2. **Implement proper error handling** for navigation
3. **Follow existing code patterns** in the project
4. **Add meaningful comments** for complex implementations

### Performance
1. **Optimize images** and illustrations
2. **Use React.memo** for components that render frequently
3. **Implement efficient styling** with StyleSheet.create
4. **Avoid unnecessary re-renders**

## Advanced MCP Usage

### Working with Complex Components
For more complex designs, request specific components:

```
Break down the Figma design with node ID "2011-719" into separate components:
1. Create a Header component with the SPRED logo
2. Create an Illustration component for the central graphic
3. Create a ButtonGroup component for the action buttons
4. Combine these into a LandingPage component
```

### Handling Assets
Request asset handling:

```
For the illustration in the Figma design with node ID "2011-719", 
generate code that:
1. References the image asset properly
2. Handles different screen densities
3. Includes accessibility labels
4. Falls back gracefully if the asset is missing
```

### State Management
Request state integration:

```
Implement the LandingPage component with state management for:
1. Loading states for async operations
2. Error handling for failed actions
3. Form validation if applicable
4. Proper cleanup of effects
```

## Troubleshooting Common Issues

### MCP Connection Problems
1. **Verify MCP server configuration** in `.mcp/servers.json`
2. **Check internet connectivity** for downloading packages
3. **Ensure npx is available** in your system PATH
4. **Test MCP packages** with `npm run test:mcp`

### Figma API Issues
1. **Verify FIGMA_TOKEN** in your `.env` file
2. **Check file permissions** for the Figma file
3. **Confirm node ID format** (should be like "123:456")
4. **Validate file ID** from the Figma URL

### Component Generation Issues
1. **Ensure the design uses standard UI elements**
2. **Check for complex custom components** that may need manual implementation
3. **Verify color and typography tokens** are available
4. **Review generated code** for accuracy to the design

## Next Steps

To implement more designs from Figma:

1. **Identify new node IDs** from your Figma files
2. **Use the same MCP process** with updated node IDs
3. **Follow the patterns** established in this implementation
4. **Refer to the documentation** in:
   - [MCP_INTEGRATION.md](file:///e:/AI/spredbolarv2/MCP_INTEGRATION.md)
   - [MCP_CURSOR_GUIDE.md](file:///e:/AI/spredbolarv2/MCP_CURSOR_GUIDE.md)
   - [MCP_IMPLEMENTATION_GUIDE.md](file:///e:/AI/spredbolarv2/MCP_IMPLEMENTATION_GUIDE.md)

The MCP integration provides a powerful way to accelerate your UI development while maintaining design accuracy and code quality.