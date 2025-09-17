import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { DesignButton } from '../components/DesignButton';
import { DesignSystemProvider } from '../context/DesignSystemContext';

// Mock ActivityIndicator
jest.mock('react-native', () => ({
  ...jest.requireActual('react-native'),
  ActivityIndicator: jest.fn(() => 'ActivityIndicator'),
}));

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <DesignSystemProvider>{children}</DesignSystemProvider>
);

describe('DesignButton', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    mockOnPress.mockClear();
  });

  it('renders correctly with default props', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress}>Test Button</DesignButton>
      </TestWrapper>
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when clicked', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress}>Click Me</DesignButton>
      </TestWrapper>
    );

    fireEvent.press(getByText('Click Me'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} disabled>
          Disabled Button
        </DesignButton>
      </TestWrapper>
    );

    fireEvent.press(getByText('Disabled Button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('shows loading state', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} loading>
          Loading Button
        </DesignButton>
      </TestWrapper>
    );

    expect(getByText('ActivityIndicator')).toBeTruthy();
    expect(getByText('Loading Button')).toBeTruthy();
  });

  it('does not call onPress when loading', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} loading>
          Loading Button
        </DesignButton>
      </TestWrapper>
    );

    fireEvent.press(getByText('Loading Button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('applies correct styles for different variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost', 'link', 'destructive'] as const;

    variants.forEach((variant) => {
      const { getByText } = render(
        <TestWrapper>
          <DesignButton onPress={mockOnPress} variant={variant}>
            {variant} Button
          </DesignButton>
        </TestWrapper>
      );

      const button = getByText(`${variant} Button`);
      expect(button).toBeTruthy();
    });
  });

  it('applies correct styles for different sizes', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

    sizes.forEach((size) => {
      const { getByText } = render(
        <TestWrapper>
          <DesignButton onPress={mockOnPress} size={size}>
            {size} Button
          </DesignButton>
        </TestWrapper>
      );

      const button = getByText(`${size} Button`);
      expect(button).toBeTruthy();
    });
  });

  it('renders with icon on left', () => {
    const mockIcon = <MockIcon />;
    const { getByText, getByTestId } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} icon={mockIcon} iconPosition="left">
          Button with Icon
        </DesignButton>
      </TestWrapper>
    );

    expect(getByText('Button with Icon')).toBeTruthy();
    expect(getByTestId('mock-icon')).toBeTruthy();
  });

  it('renders with icon on right', () => {
    const mockIcon = <MockIcon />;
    const { getByText, getByTestId } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} icon={mockIcon} iconPosition="right">
          Button with Icon
        </DesignButton>
      </TestWrapper>
    );

    expect(getByText('Button with Icon')).toBeTruthy();
    expect(getByTestId('mock-icon')).toBeTruthy();
  });

  it('has proper accessibility attributes', () => {
    const { getByRole } = render(
      <TestWrapper>
        <DesignButton
          onPress={mockOnPress}
          accessible={true}
          accessibilityLabel="Test button"
          accessibilityHint="Press to test"
          accessibilityRole="button"
        >
          Accessible Button
        </DesignButton>
      </TestWrapper>
    );

    const button = getByRole('button');
    expect(button.props.accessible).toBe(true);
    expect(button.props.accessibilityLabel).toBe('Test button');
    expect(button.props.accessibilityHint).toBe('Press to test');
    expect(button.props.accessibilityRole).toBe('button');
  });

  it('applies custom styles', () => {
    const customStyle = { backgroundColor: 'red', marginTop: 20 };
    const { getByText } = render(
      <TestWrapper>
        <DesignButton onPress={mockOnPress} style={customStyle}>
          Custom Style Button
        </DesignButton>
      </TestWrapper>
    );

    const button = getByText('Custom Style Button');
    expect(button).toBeTruthy();
  });
});

// Mock icon component for testing
const MockIcon: React.FC = () => {
  return React.createElement('View', { testID: 'mock-icon' });
};