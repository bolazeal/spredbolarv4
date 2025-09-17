import React from 'react';
import 'react-native-gesture-handler/jestSetup';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => ({
  useSharedValue: jest.fn(() => ({ value: 0 })),
  useAnimatedStyle: jest.fn(() => ({})),
  withTiming: jest.fn(() => ({ value: 0 })),
  withSpring: jest.fn(() => ({ value: 0 })),
  runOnJS: jest.fn((fn) => fn),
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock NetInfo
jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(),
  fetch: jest.fn(() => Promise.resolve({ isConnected: true })),
}));

// Mock React Navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
  }),
}));

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/MaterialIcons', () => 'Icon');

// Mock StyleSheet to avoid PixelRatio issues
jest.mock('react-native/Libraries/StyleSheet/StyleSheet', () => ({
  create: jest.fn((styles) => styles),
  flatten: jest.fn((style) => style),
  compose: jest.fn((style1, style2) => ({ ...style1, ...style2 })),
  hairlineWidth: 1,
}));

// Mock specific react-native modules
jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'ios',
  select: jest.fn((obj) => obj.ios || obj.default),
}));

// Mock Dimensions more comprehensively
jest.mock('react-native/Libraries/Utilities/Dimensions', () => ({
  get: jest.fn(() => ({ width: 375, height: 812 })),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  set: jest.fn(),
}));

// Make Dimensions available globally for modules that import it directly
global.Dimensions = {
  get: jest.fn(() => ({ width: 375, height: 812 })),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  set: jest.fn(),
};

jest.mock('react-native/Libraries/Utilities/PixelRatio', () => ({
  get: jest.fn(() => 2),
  getPixelSizeForLayoutSize: jest.fn((size) => Math.round(size * 2)),
  roundToNearestPixel: jest.fn((size) => Math.round(size)),
}));

jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: jest.fn(),
}));

// Mock localStorage for Node.js environment
const localStorageMock = {
  getItem: jest.fn(() => null),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock NavigationContainer
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  NavigationContainer: ({ children }) => children,
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
    dispatch: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
    name: 'TestScreen',
  }),
  useFocusEffect: jest.fn((callback) => callback()),
}));

// Mock AuthProvider
jest.mock('./src/contexts/AuthContext', () => ({
  AuthProvider: ({ children }) => children,
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    login: jest.fn(),
    logout: jest.fn(),
    loading: false,
  }),
}));

// Mock @react-navigation/stack
jest.mock('@react-navigation/stack', () => ({
  createStackNavigator: () => ({
    Navigator: ({ children }) => children,
    Screen: ({ children }) => children,
  }),
}));

// Mock @react-navigation/bottom-tabs
jest.mock('@react-navigation/bottom-tabs', () => ({
  createBottomTabNavigator: () => ({
    Navigator: ({ children }) => children,
    Screen: ({ children }) => children,
  }),
}));

// Mock the theme
jest.mock('./src/theme', () => ({
  useTheme: () => ({
    colors: {
      primary: '#F45303',
      primary500: '#F45303',
      primary700: '#E55A2B',
      primary900: '#CC4A21',
      secondary500: '#2196F3',
      secondary700: '#1976D2',
      secondary900: '#115293',
      text: '#FFFFFF',
      textLight: '#FFFFFF',
      textSecondary: '#E0E0E0',
      textMuted: '#A0A0A0',
      textGray400: '#A1A1A1',
      background: '#1a1a1a',
      backgroundLight: '#2a2a2a',
      surface: '#2a2a2a',
      cardBackground: '#2a2a2a',
      overlay: 'rgba(0, 0, 0, 0.6)',
      border: 'rgba(255, 255, 255, 0.1)',
      divider: 'rgba(255, 255, 255, 0.05)',
      onPrimary: '#FFFFFF',
      onSecondary: '#FFFFFF',
      onSurface: '#FFFFFF',
      onBackground: '#FFFFFF',
      error: '#dc3545',
      onError: '#FFFFFF',
      success: '#28a745',
      onSuccess: '#FFFFFF',
      inputBackground: '#FFFFFF',
      circleButtonBackground: '#E1E1EF',
      circleButtonColor: '#44427D',
      transparent: 'rgba(0,0,0,0)',
      white: '#ffffff',
      black: '#000000',
      gray100: '#F5F5F5',
      gray300: '#E0E0E0',
      gray500: '#A1A1A1',
      gray700: '#4D4D4D',
      gray900: '#212121',
    },
  }),
  ThemeProvider: ({ children }) => children,
  Fonts: jest.fn(() => ({
    body1: { fontSize: 16, color: '#FFFFFF' },
    h1: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
    buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  })),
  DefaultVariables: {
    FontSize: { regular: 16, hero: 32 },
    Colors: {
      text: '#FFFFFF',
      primary500: '#F45303',
    },
  },
}));

// Mock Fonts
jest.mock('./src/theme/Fonts', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    body1: { fontSize: 16, color: '#FFFFFF' },
    h1: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
    buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  })),
}));

// Mock all image files
jest.mock('react-native/Libraries/Image/Image', () => ({
  ...jest.requireActual('react-native/Libraries/Image/Image'),
  resolveAssetSource: jest.fn(() => ({ uri: 'mocked-image-uri' })),
}));

// Mock react-native-orientation-locker
jest.mock('react-native-orientation-locker', () => ({
  Orientation: {
    addOrientationListener: jest.fn(),
    removeOrientationListener: jest.fn(),
    getOrientation: jest.fn(() => 'PORTRAIT'),
    lockToPortrait: jest.fn(),
    lockToLandscape: jest.fn(),
    unlockAllOrientations: jest.fn(),
  },
}));

jest.mock('react-native/Libraries/Share/Share', () => ({
  share: jest.fn(() => Promise.resolve({ action: 'sharedAction' })),
}));
