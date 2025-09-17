# MCP Implementation Guide: Figma to Chakra UI

This guide provides a comprehensive overview of how to implement Figma designs using Chakra UI v3 components through the Model Context Protocol (MCP) integration in your React Native project.

## Overview

The MCP integration allows AI assistants to access:
1. **Figma Design Data** - Through the Figma MCP server
2. **Chakra UI Components** - Through the Chakra UI MCP server

This enables automated generation of React Native components that accurately match Figma designs.

## Prerequisites

1. **Figma Credentials**
   - Personal Access Token
   - File ID of the Figma design file
   - Node IDs of specific components/frames to implement

2. **Environment Configuration**
   Add to your `.env` file:
   ```
   FIGMA_TOKEN=your_figma_personal_access_token
   FIGMA_FILE_ID=your_figma_file_id
   ```

3. **MCP Servers Configuration**
   Already configured in `.mcp/servers.json`:
   ```json
   {
     "servers": {
       "chakra-ui": {
         "command": "npx",
         "args": ["-y", "@chakra-ui/react-mcp"]
       },
       "figma": {
         "command": "npx",
         "args": ["-y", "@sethdouglasford/mcp-figma"]
       }
     }
   }
   ```

## Implementation Process

### 1. Identify Design Elements in Figma

1. Open your Figma file
2. Select the component or frame you want to implement
3. Note the Node ID from the URL (e.g., `123:456`)
4. Ensure the design uses standard UI patterns that can be replicated with Chakra UI

### 2. Connect Your AI Assistant to MCP Servers

Configure your AI assistant (Cursor, Claude, etc.) to use the MCP servers:
- Chakra UI MCP server: `npx -y @chakra-ui/react-mcp`
- Figma MCP server: `npx -y @sethdouglasford/mcp-figma`

### 3. Request Component Implementation

Use a prompt like this with your AI assistant:

```
Using the Figma design with node ID "123:456" from file ID "your_file_id", 
implement a mobile-responsive React Native component using Chakra UI v3 
components. Ensure the design follows the color, spacing, and design 
elements accurately. The component should:
- Be fully responsive for mobile devices
- Use the project's brand colors (#F45303 for primary)
- Include proper accessibility attributes
- Follow React Native best practices
- Use TypeScript for type safety
```

### 4. Review and Refine

The AI assistant will:
1. Query the Figma MCP server for design data
2. Generate appropriate Chakra UI components
3. Create a React Native implementation

Review the generated code for:
- Accuracy to the original design
- Performance optimizations
- Accessibility compliance
- Code quality and best practices

## Example Implementation

Here's an example of how a Figma design might be implemented:

```tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface FigmaComponentProps {
  title: string;
  description: string;
  buttonText: string;
  onPress: () => void;
}

const FigmaComponent: React.FC<FigmaComponentProps> = ({
  title,
  description,
  buttonText,
  onPress
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    // ... additional styles matching Figma design
  },
  // ... other styles
});

export default FigmaComponent;
```

## Best Practices

### Design Implementation
1. **Exact Match**: Ensure colors, typography, and spacing match the Figma design exactly
2. **Mobile-First**: Implement responsive designs that work well on all mobile screen sizes
3. **Accessibility**: Include proper accessibility attributes (aria labels, roles, etc.)
4. **Performance**: Optimize components for mobile performance

### Code Quality
1. **Type Safety**: Use TypeScript for all components
2. **Reusability**: Create reusable components when possible
3. **Consistency**: Follow existing code patterns in the project
4. **Documentation**: Add comments for complex implementations

### MCP Usage
1. **Specific Node IDs**: Always provide specific node IDs rather than general descriptions
2. **Clear Requirements**: Be explicit about requirements (responsive, accessibility, etc.)
3. **Iterative Refinement**: Use follow-up prompts to refine implementations
4. **Verification**: Always verify that generated code matches design intent

## Troubleshooting

### Common Issues

1. **MCP Server Connection Issues**
   - Verify the servers.json configuration
   - Check internet connectivity
   - Ensure npx is available in your PATH

2. **Figma API Access Problems**
   - Verify FIGMA_TOKEN and FIGMA_FILE_ID in .env
   - Check that the token has read access to the file
   - Confirm the file ID is correct

3. **Component Generation Issues**
   - Ensure the Figma node contains standard UI elements
   - Check that the design is not too complex for automated generation
   - Verify that all required design tokens are available

### Getting Help

If you encounter issues:
1. Check the MCP server documentation
2. Verify your environment configuration
3. Consult your AI assistant's MCP integration guide
4. Review the example implementations in this project

## Advanced Features

### Working with Design Systems
Request implementations that use specific design tokens:
```
Implement the Figma design using the project's design system tokens for 
colors, spacing, and typography. Ensure consistency with existing 
components in the codebase.
```

### Component Variants
Generate multiple variants of a component:
```
Create variants of the component for different states (default, hover, 
active, disabled) based on the variations shown in the Figma file.
```

### Integration with Existing Code
Request integration with existing project structure:
```
Integrate the generated component into the existing component structure 
in src/components/. Follow the same patterns and conventions used 
throughout the project.
```

## Resources

- [MCP Integration Guide](MCP_INTEGRATION.md)
- [MCP with Cursor Guide](MCP_CURSOR_GUIDE.md)
- [Figma API Documentation](https://www.figma.com/developers/api)
- [Chakra UI Documentation](https://chakra-ui.com/)
- [React Native Documentation](https://reactnative.dev/)

## Conclusion

The MCP integration provides a powerful way to automate the implementation of Figma designs using Chakra UI components. By following this guide, you can efficiently convert design mockups into production-ready React Native components while maintaining design accuracy and code quality.