# Testing Guide - Spred Mobile App

## Overview

This guide outlines the comprehensive testing strategy for the Spred Mobile App using Jest and React Native Testing Library. Our testing approach focuses on reliability, maintainability, and performance.

## Testing Stack

- **Jest**: Test runner and assertion library
- **React Native Testing Library**: Component testing utilities
- **@testing-library/jest-native**: Custom Jest matchers
- **Custom Test Utils**: Shared testing utilities and helpers

## Project Structure

```
src/
├── components/
│   ├── ComponentName/
│   │   ├── ComponentName.tsx
│   │   ├── ComponentName.test.tsx    # Component tests
│   │   └── index.ts
│   └── __tests__/                    # Shared component tests
├── screens/
│   ├── ScreenName/
│   │   ├── ScreenName.tsx
│   │   ├── ScreenName.test.tsx       # Screen tests
│   │   └── index.ts
├── services/
│   ├── ServiceName.ts
│   └── __tests__/                    # Service tests
│       └── ServiceName.test.ts
├── hooks/
│   ├── useHookName.ts
│   └── __tests__/                    # Hook tests
│       └── useHookName.test.ts
├── test/
│   ├── test-utils.tsx                # Testing utilities
│   └── mocks/                        # Mock data and functions
```

## Configuration

### Jest Configuration (`jest.config.js`)

```javascript
module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['./jest.setup.js'],
  collectCoverageFrom: [
    '<rootDir>/src/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/index.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testMatch: ['**/*.test.ts?(x)'],
};
```

### Test Setup (`jest.setup.js`)

- Mock configurations for React Navigation, AsyncStorage, etc.
- Custom Jest matchers
- Global test utilities

## Testing Patterns

### 1. Component Testing

#### Basic Component Test Structure

```typescript
import React from 'react';
import { render, fireEvent } from '../../test/test-utils';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  const defaultProps = {
    title: 'Test Title',
    onPress: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText } = render(<MyComponent {...defaultProps} />);
    expect(getByText('Test Title')).toBeTruthy();
  });

  it('handles user interactions', () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <MyComponent {...defaultProps} onPress={mockOnPress} />
    );

    fireEvent.press(getByText('Test Title'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });
});
```

#### Testing with Providers

```typescript
import { render } from '../../test/test-utils'; // Includes all providers

it('renders with theme and navigation', () => {
  const { getByText } = render(<MyComponent />);
  // Component has access to theme, navigation, and auth context
});
```

### 2. Hook Testing

#### Custom Hook Test Structure

```typescript
import { renderHook, act } from '@testing-library/react-native';
import { useMyHook } from '../useMyHook';

describe('useMyHook', () => {
  it('returns initial state', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.state).toBe('initial');
  });

  it('updates state correctly', () => {
    const { result } = renderHook(() => useMyHook());

    act(() => {
      result.current.updateFunction('new value');
    });

    expect(result.current.state).toBe('new value');
  });
});
```

### 3. Service Testing

#### Service Test Structure

```typescript
import MyService from '../MyService';

describe('MyService', () => {
  let service: MyService;

  beforeEach(() => {
    service = MyService.getInstance();
    // Reset service state if needed
  });

  describe('Core Functionality', () => {
    it('performs operation correctly', async () => {
      const result = await service.doSomething('input');
      expect(result).toEqual(expectedOutput);
    });

    it('handles errors appropriately', async () => {
      await expect(service.doSomething('bad input')).rejects.toThrow();
    });
  });
});
```

### 4. Integration Testing

#### Testing Component Interactions

```typescript
it('integrates with navigation', () => {
  const mockNavigate = jest.fn();
  const { getByText } = render(<MyComponent />, {
    navigation: { navigate: mockNavigate },
  });

  fireEvent.press(getByText('Navigate'));
  expect(mockNavigate).toHaveBeenCalledWith('TargetScreen');
});
```

## Test Utilities

### Custom Render Function

```typescript
// src/test/test-utils.tsx
const customRender = (ui, options?) => render(ui, { wrapper: AllProviders, ...options });
export { customRender as render };
```

### Mock Factories

```typescript
export const createMockUser = (overrides = {}) => ({
  id: 'user-123',
  email: 'test@example.com',
  displayName: 'Test User',
  // ... other properties
});

export const createMockVideo = (overrides = {}) => ({
  id: 'video-123',
  title: 'Test Video',
  // ... other properties
});
```

### Performance Testing

```typescript
export const measureRenderTime = async (component) => {
  const startTime = performance.now();
  const { rerender } = render(component);
  await waitForNextTick();
  const endTime = performance.now();
  return endTime - startTime;
};
```

## Best Practices

### 1. Test Organization

- **Describe blocks** for logical grouping
- **it blocks** for individual test cases
- **beforeEach/afterEach** for setup/cleanup
- **Descriptive test names** that explain what is being tested

### 2. Test Data Management

- **Mock data factories** for consistent test data
- **Avoid hard-coded values** in tests
- **Reset state** between tests

### 3. Component Testing

- **Test behavior, not implementation**
- **Use data-testid** for reliable element selection
- **Test accessibility** features
- **Mock external dependencies**

### 4. Async Testing

- **Use async/await** for asynchronous operations
- **waitFor** for delayed assertions
- **act()** for state updates

### 5. Performance Testing

- **Measure render times** for critical components
- **Monitor memory usage** in complex operations
- **Test with realistic data sizes**

## Running Tests

### Available Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test suites
npm run test:components
npm run test:services
npm run test:hooks
npm run test:screens

# CI mode (for continuous integration)
npm run test:ci
```

### Coverage Reports

Coverage reports are generated in the `coverage/` directory with:
- HTML reports for browser viewing
- LCOV format for CI/CD integration
- Text summary in console

## Coverage Goals

- **Statements**: 80%
- **Branches**: 70%
- **Functions**: 80%
- **Lines**: 80%

## Continuous Integration

### GitHub Actions Example

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm ci
      - run: npm run test:ci
      - uses: codecov/codecov-action@v2
        with:
          file: ./coverage/lcov.info
```

## Troubleshooting

### Common Issues

1. **AsyncStorage mocks not working**
   - Ensure AsyncStorage is properly mocked in `jest.setup.js`

2. **Navigation context not available**
   - Use custom render function with navigation provider

3. **Timers not working in tests**
   - Use `jest.useFakeTimers()` and `act()` for timer-related tests

4. **React Native specific components**
   - Mock native components or use test-specific implementations

### Debugging Tests

- Use `console.log` in test files (will appear in test output)
- Use `debugger` for step-through debugging
- Check coverage reports for untested code paths
- Use `--verbose` flag for detailed test output

## Contributing

### Writing New Tests

1. Create test file alongside component/hook/service
2. Follow established naming conventions
3. Include both positive and negative test cases
4. Add performance tests for critical components
5. Update this guide if new patterns are established

### Test Maintenance

- Keep tests updated when code changes
- Remove obsolete tests
- Refactor tests for better readability
- Monitor and improve coverage metrics

## Resources

- [React Native Testing Library Documentation](https://callstack.github.io/react-native-testing-library/)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library Guiding Principles](https://testing-library.com/docs/guiding-principles/)
- [React Native Testing Best Practices](https://reactnative.dev/docs/testing-overview)