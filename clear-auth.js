const { execSync } = require('child_process');

console.log('🧹 Clearing React Native cache and rebuilding...');

try {
  // Clear React Native cache
  console.log('Clearing Metro cache...');
  execSync('npx react-native start --reset-cache', { stdio: 'inherit' });
  
} catch (error) {
  console.error('Error:', error.message);
  
  // Alternative commands
  console.log('Trying alternative cache clear...');
  try {
    execSync('npm start -- --reset-cache', { stdio: 'inherit' });
  } catch (altError) {
    console.log('Manual steps:');
    console.log('1. Close Metro bundler');
    console.log('2. Run: npx react-native start --reset-cache');
    console.log('3. In new terminal: npx react-native run-android');
  }
}