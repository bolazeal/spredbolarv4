# MCP Integration Guide

This guide explains how to use the Model Context Protocol (MCP) servers to implement Figma designs using Chakra UI v3 components in your React Native application.

## Prerequisites

1. Set up your Figma credentials in the `.env` file:
   ```
   FIGMA_TOKEN=your_figma_personal_access_token
   FIGMA_FILE_ID=your_figma_file_id
   ```

2. Ensure the MCP servers are configured in `.mcp/servers.json`:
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

## Using the MCP Servers

### 1. Start the MCP Servers

You can start the MCP servers using an MCP-compatible AI assistant like Cursor, Claude, or other tools that support the Model Context Protocol.

The servers will automatically be available:
- Chakra UI MCP server for component generation
- Figma MCP server for design data access

### 2. Connect Your AI Assistant

Configure your AI assistant to connect to the MCP servers. The exact process depends on your AI tool:

- **Cursor**: Use the "Talk to Figma" feature
- **Claude Desktop**: Add the MCP servers to your configuration
- **Other tools**: Refer to their MCP integration documentation

### 3. Implementing Designs

To implement a Figma design:

1. Identify the Figma node ID you want to implement
2. Ask your AI assistant to generate the component using Chakra UI v3
3. The AI will use the Figma MCP server to access design data
4. The AI will use the Chakra UI MCP server to generate appropriate components

Example prompt:
```
Using the Figma design with node ID "123:456", implement a mobile-responsive React Native component using Chakra UI v3 components. Ensure the design follows the color, spacing, and design elements accurately.
```

## Available MCP Servers

### Chakra UI MCP Server
- **Package**: `@chakra-ui/react-mcp`
- **Purpose**: Provides access to Chakra UI v3 components and design system
- **Capabilities**:
  - Component generation
  - Design token access
  - Responsive design utilities
  - Theme customization

### Figma MCP Server
- **Package**: `@sethdouglasford/mcp-figma`
- **Purpose**: Provides access to Figma design data
- **Capabilities**:
  - File and node information
  - Component data
  - Color and typography styles
  - Spacing and layout information
  - Asset export

## Best Practices

1. **Mobile Responsiveness**: Always ensure components are mobile-responsive
2. **Design Accuracy**: Pay close attention to colors, spacing, and typography
3. **Component Reusability**: Create reusable components when possible
4. **Performance**: Optimize components for mobile performance
5. **Accessibility**: Ensure components meet accessibility standards

## Troubleshooting

### Common Issues

1. **MCP Server Not Found**
   - Ensure the packages are installed: `npm install @chakra-ui/react-mcp @sethdouglasford/mcp-figma`
   - Check the servers.json configuration

2. **Figma API Access Issues**
   - Verify your FIGMA_TOKEN and FIGMA_FILE_ID in .env
   - Ensure your token has the necessary permissions

3. **Component Generation Issues**
   - Make sure you're providing specific node IDs
   - Check that the design elements are supported by Chakra UI

### Getting Help

If you encounter issues:
1. Check the MCP server documentation
2. Verify your environment configuration
3. Consult the AI assistant's MCP integration guide