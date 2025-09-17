# Using MCP with Cursor

This guide explains how to use the Model Context Protocol (MCP) integration with Cursor to implement Figma designs using Chakra UI components.

## Prerequisites

1. Install Cursor from [cursor.sh](https://cursor.sh)
2. Ensure your project has the MCP servers configured (already done in this project)
3. Set up your Figma credentials in `.env`:
   ```
   FIGMA_TOKEN=your_figma_personal_access_token
   FIGMA_FILE_ID=your_figma_file_id
   ```

## Setting up MCP in Cursor

1. Open your project in Cursor
2. Go to Settings (Ctrl/Cmd + ,)
3. Navigate to "Features" → "Model Context Protocol"
4. Enable "Use Model Context Protocol"
5. Add the MCP servers configuration:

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

Note: This configuration is already set up in your project at `.mcp/servers.json`.

## Using MCP to Implement Figma Designs

### 1. Prepare Your Figma File

Ensure you have:
- A Figma file with the design you want to implement
- The Figma file ID (found in the URL: `https://www.figma.com/file/{FILE_ID}/{FILE_NAME}`)
- A personal access token with read access to the file

### 2. Get the Node ID

1. Open your Figma file
2. Select the frame or component you want to implement
3. Copy the node ID from the URL (the part after `node-id=`)

### 3. Request Implementation in Cursor

In Cursor, you can now ask the AI to implement designs:

```
Using the Figma design with node ID "123:456" from file ID "your_file_id", 
implement a mobile-responsive React Native component using Chakra UI v3 
components. Ensure the design follows the color, spacing, and design 
elements accurately.
```

### 4. Review and Refine

The AI will:
1. Connect to the Figma MCP server to retrieve design data
2. Use the Chakra UI MCP server to generate appropriate components
3. Create a React Native component that matches the Figma design

Review the generated code and request adjustments as needed.

## Example Prompts

### Basic Implementation
```
Implement the Figma design with node ID "123:456" using Chakra UI v3 components.
Make sure it's mobile-responsive and follows the original design exactly.
```

### Specific Requirements
```
Using the Figma design with node ID "123:456", create a React Native component 
with the following requirements:
- Use Chakra UI v3 components
- Ensure mobile responsiveness
- Match colors, spacing, and typography exactly
- Add proper accessibility attributes
- Include TypeScript types
```

### Iterative Design
```
I've implemented the component from node ID "123:456", but I need to make 
some adjustments:
1. Change the primary color to #F45303
2. Increase the padding on mobile devices
3. Add a hover effect for the button
```

## Troubleshooting

### Common Issues

1. **MCP Servers Not Found**
   - Ensure the servers.json file is in the correct location (`.mcp/servers.json`)
   - Verify the package names are correct
   - Check that you have internet access to download the packages

2. **Figma API Access Issues**
   - Verify your FIGMA_TOKEN and FIGMA_FILE_ID in .env
   - Ensure your token has the necessary permissions
   - Check that the file ID is correct

3. **Component Generation Issues**
   - Make sure you're providing specific node IDs
   - Check that the design elements are supported by Chakra UI
   - Ensure your prompt is clear and specific

### Getting Detailed Information

If you need more information about what the MCP servers can do, you can ask:

```
What capabilities does the Chakra UI MCP server provide?
```

or

```
What Figma data can you access through the MCP server?
```

## Best Practices

1. **Be Specific**: Provide exact node IDs and clear requirements
2. **Iterate**: Start with basic implementation and refine as needed
3. **Review**: Always review generated code for performance and accessibility
4. **Test**: Test components on different screen sizes
5. **Document**: Add comments to explain complex implementations

## Advanced Usage

### Working with Design Systems
```
Implement the Figma design with node ID "123:456" using the project's 
design system tokens for colors, spacing, and typography.
```

### Component Variants
```
Create multiple variants of the component from node ID "123:456" 
based on the different states shown in the Figma file.
```

### Integration with Existing Code
```
Integrate the Figma design with node ID "123:456" into the existing 
component structure in src/components/. Make sure it follows the 
same patterns and conventions.
```

## Resources

- [MCP Integration Guide](MCP_INTEGRATION.md)
- [Figma API Documentation](https://www.figma.com/developers/api)
- [Chakra UI Documentation](https://chakra-ui.com/)
- [Cursor Documentation](https://docs.cursor.sh/)