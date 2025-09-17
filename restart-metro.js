#!/usr/bin/env node

// Simple script to help restart Metro with cache clearing
console.log('To fix the registration error, please run:');
console.log('');
console.log('1. Stop Metro (Ctrl+C if running)');
console.log('2. Clear Metro cache: npx react-native start --reset-cache');
console.log('3. In another terminal: npx react-native run-android (or run-ios)');
console.log('');
console.log('Or run: npm run android (which should include cache reset)');