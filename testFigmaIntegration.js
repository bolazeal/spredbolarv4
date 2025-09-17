// Simple Node.js script to test Figma API integration
// This script can be run independently to verify the Figma API is working

const axios = require('axios');

// Replace with your actual values
const FIGMA_TOKEN = 'your_figma_token_here';
const FIGMA_FILE_ID = 'Mf2xgaUb1W8Ka3buShbmSc';

async function testFigmaApi() {
  try {
    console.log('Testing Figma API integration...');
    
    // Test 1: Get file information directly
    console.log('\n1. Testing file information endpoint...');
    const fileResponse = await axios.get(
      `https://api.figma.com/v1/files/${FIGMA_FILE_ID}`,
      {
        headers: {
          'X-Figma-Token': FIGMA_TOKEN
        }
      }
    );
    
    console.log(`Success! File "${fileResponse.data.name}" accessed successfully.`);
    console.log(`File ID: ${fileResponse.data.id}`);
    console.log(`Last modified: ${fileResponse.data.lastModified}`);
    
    // Test 2: Get components
    console.log('\n2. Testing components endpoint...');
    try {
      const componentsResponse = await axios.get(
        `https://api.figma.com/v1/files/${FIGMA_FILE_ID}/components`,
        {
          headers: {
            'X-Figma-Token': FIGMA_TOKEN
          }
        }
      );
      
      const componentCount = Object.keys(componentsResponse.data.meta?.components || {}).length;
      console.log(`Success! Found ${componentCount} components in the file.`);
    } catch (componentsError) {
      console.log('Note: Components endpoint may require specific file permissions.');
      console.log('Error:', componentsError.response?.data?.message || componentsError.message);
    }
    
    // Test 3: Get comments
    console.log('\n3. Testing comments endpoint...');
    try {
      const commentsResponse = await axios.get(
        `https://api.figma.com/v1/files/${FIGMA_FILE_ID}/comments`,
        {
          headers: {
            'X-Figma-Token': FIGMA_TOKEN
          }
        }
      );
      
      console.log(`Success! Found ${commentsResponse.data.comments?.length || 0} comments in the file.`);
    } catch (commentsError) {
      console.log('Note: Comments endpoint may require specific file permissions.');
      console.log('Error:', commentsError.response?.data?.message || commentsError.message);
    }
    
    console.log('\n✅ All Figma API tests completed!');
    console.log('\nYou can now use the Figma integration in your React Native app.');
    
  } catch (error) {
    console.error('❌ Figma API test failed:');
    console.error('Status:', error.response?.status);
    console.error('Message:', error.response?.data?.message || error.message);
    
    if (error.response?.status === 403) {
      console.error('\nThis usually means the token doesn\'t have access to this file.');
      console.error('Please check that your FIGMA_TOKEN is correct and has access to this file.');
    } else if (error.response?.status === 404) {
      console.error('\nThis usually means the file ID is incorrect.');
      console.error('Please check that your FIGMA_FILE_ID is correct.');
    }
  }
}

// Run the test
testFigmaApi();