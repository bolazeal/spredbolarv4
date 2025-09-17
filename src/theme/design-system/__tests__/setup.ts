// Test setup for Design System

import '@testing-library/jest-native/extend-expect';

// Mock React Native components that might be used
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Mock ActivityIndicator for testing
jest.mock('react-native', () => {
  const ActualReactNative = jest.requireActual('react-native');
  return {
    ...ActualReactNative,
    ActivityIndicator: () => 'ActivityIndicator',
  };
});

// Global test utilities
global.console = {
  ...console,
  // Uncomment to ignore a specific log level
  // log: jest.fn(),
  // debug: jest.fn(),
  // info: jest.fn(),
  // warn: jest.fn(),
  // error: jest.fn(),
};

// Set up test environment
beforeEach(() => {
  // Clear all mocks before each test
  jest.clearAllMocks();
});

// Test timeout
jest.setTimeout(10000);