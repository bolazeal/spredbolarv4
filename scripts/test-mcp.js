#!/usr/bin/env node

/**
 * MCP Server Test Script
 * 
 * This script verifies that the MCP server packages are installed correctly.
 */

const { exec } = require('child_process');
const os = require('os');

console.log('Testing MCP Server Installation...\n');

// Function to test if a package can be accessed via npx
function testPackageInstallation(name, packageName) {
  console.log(`Testing ${name} MCP Package Installation...`);
  
  const command = `npx --yes ${packageName} --help`;
  
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log(`❌ ${name} MCP Package is not accessible`);
      console.log(`Error: ${error.message}`);
      return;
    }
    
    if (stderr) {
      console.log(`⚠️  ${name} MCP Package has warnings:`);
      console.log(stderr);
      return;
    }
    
    console.log(`✅ ${name} MCP Package is installed and accessible`);
    console.log(`${name} MCP Package Info:`);
    console.log(stdout.substring(0, 200) + '...\n'); // Limit output
  });
}

// Test Chakra UI MCP package
testPackageInstallation('Chakra UI', '@chakra-ui/react-mcp');

// Test Figma MCP package
testPackageInstallation('Figma', '@sethdouglasford/mcp-figma');

console.log('\nMCP package installation tests completed.');