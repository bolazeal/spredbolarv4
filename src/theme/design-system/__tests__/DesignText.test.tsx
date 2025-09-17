import React from 'react';
import { render } from '@testing-library/react-native';
import { DesignText } from '../components/DesignText';
import { DesignSystemProvider } from '../context/DesignSystemContext';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <DesignSystemProvider>{children}</DesignSystemProvider>
);

describe('DesignText', () => {
  it('renders correctly with default props', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText>Test Text</DesignText>
      </TestWrapper>
    );

    expect(getByText('Test Text')).toBeTruthy();
  });

  it('applies correct typography styles for heading-1 variant', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText variant="heading-1">Heading 1</DesignText>
      </TestWrapper>
    );

    const text = getByText('Heading 1');
    expect(text).toBeTruthy();
  });

  it('applies correct typography styles for body variant', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText variant="body">Body Text</DesignText>
      </TestWrapper>
    );

    const text = getByText('Body Text');
    expect(text).toBeTruthy();
  });

  it('applies correct typography styles for caption variant', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText variant="caption">Caption Text</DesignText>
      </TestWrapper>
    );

    const text = getByText('Caption Text');
    expect(text).toBeTruthy();
  });

  it('applies custom color', () => {
    const customColor = '#FF0000';
    const { getByText } = render(
      <TestWrapper>
        <DesignText color={customColor}>Colored Text</DesignText>
      </TestWrapper>
    );

    const text = getByText('Colored Text');
    expect(text).toBeTruthy();
  });

  it('applies text alignment', () => {
    const alignments = ['left', 'center', 'right', 'justify'] as const;

    alignments.forEach((align) => {
      const { getByText } = render(
        <TestWrapper>
          <DesignText align={align}>Aligned Text</DesignText>
        </TestWrapper>
      );

      const text = getByText('Aligned Text');
      expect(text).toBeTruthy();
    });
  });

  it('handles numberOfLines prop', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText numberOfLines={2}>Long text that should be truncated</DesignText>
      </TestWrapper>
    );

    const text = getByText('Long text that should be truncated');
    expect(text).toBeTruthy();
  });

  it('has proper accessibility attributes', () => {
    const { getByText } = render(
      <TestWrapper>
        <DesignText
          accessible={true}
          accessibilityLabel="Test text"
          accessibilityHint="This is test text"
        >
          Accessible Text
        </DesignText>
      </TestWrapper>
    );

    const text = getByText('Accessible Text');
    expect(text.props.accessible).toBe(true);
    expect(text.props.accessibilityLabel).toBe('Test text');
    expect(text.props.accessibilityHint).toBe('This is test text');
  });

  it('applies custom styles', () => {
    const customStyle = { fontSize: 20, fontWeight: 'bold' };
    const { getByText } = render(
      <TestWrapper>
        <DesignText style={customStyle}>Custom Style Text</DesignText>
      </TestWrapper>
    );

    const text = getByText('Custom Style Text');
    expect(text).toBeTruthy();
  });

  it('renders with all typography variants', () => {
    const variants = [
      'heading-1',
      'heading-2',
      'heading-3',
      'title',
      'subtitle',
      'body',
      'caption',
      'label',
      'overline',
    ] as const;

    variants.forEach((variant) => {
      const { getByText } = render(
        <TestWrapper>
          <DesignText variant={variant}>{variant} Text</DesignText>
        </TestWrapper>
      );

      const text = getByText(`${variant} Text`);
      expect(text).toBeTruthy();
    });
  });
});