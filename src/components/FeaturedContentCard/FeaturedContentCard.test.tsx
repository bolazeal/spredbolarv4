import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { FeaturedContentCard } from './FeaturedContentCard';
import { Colors } from '../../theme/Variables';

// Mock the design system components
jest.mock('../../theme/design-system/components', () => ({
  DesignText: ({ children, style, ...props }: any) => (
    require('react-native').Text({ children, style, ...props })
  ),
  DesignButton: ({ children, onPress, ...props }: any) => (
    require('react-native').TouchableOpacity({ onPress, ...props }, children)
  ),
}));

// Mock the theme hook
jest.mock('../../theme', () => ({
  useTheme: () => ({
    colors: {
      backgroundLight: '#2A2A2A',
      background: '#1A1A1A',
      text: '#FFFFFF',
      textSecondary: '#E0E0E0',
      textMuted: '#A0A0A0',
      primary500: '#F45303',
      secondary500: '#D69E2E',
      error: '#dc3545',
      success: '#28a745',
    },
  }),
}));

// Mock the Dimensions API
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return {
    ...actual,
    Dimensions: {
      get: () => ({ width: 375, height: 667 }),
    },
  };
});

describe('FeaturedContentCard', () => {
  const mockProps = {
    title: 'Test Movie',
    subtitle: 'Test subtitle',
    imageUrl: 'https://example.com/image.jpg',
    rating: 4.5,
    duration: '2h 15m',
    year: 2023,
    contentType: 'Movie' as const,
    isPremium: true,
    showPlayButton: true,
    onPress: jest.fn(),
    onPlayPress: jest.fn(),
    onDownloadPress: jest.fn(),
    onWatchlistPress: jest.fn(),
    isDownloaded: false,
    isInWatchlist: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with all props', () => {
    const { getByText, getByTestId } = render(
      <FeaturedContentCard {...mockProps} />
    );

    expect(getByText('Test Movie')).toBeTruthy();
    expect(getByText('Test subtitle')).toBeTruthy();
    expect(getByText('2023')).toBeTruthy();
    expect(getByText('2h 15m')).toBeTruthy();
    expect(getByText('PREMIUM')).toBeTruthy();
    expect(getByText('MOVIE')).toBeTruthy();
  });

  it('calls onPress when card is pressed', () => {
    const { getByTestId } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const card = getByTestId('featured-content-card');
    fireEvent.press(card);
    expect(mockProps.onPress).toHaveBeenCalledTimes(1);
  });

  it('calls onPlayPress when play button is pressed', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const playButton = getByText('▶ Play');
    fireEvent.press(playButton);
    expect(mockProps.onPlayPress).toHaveBeenCalledTimes(1);
  });

  it('calls onDownloadPress when download button is pressed', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const downloadButton = getByText('⬇ Download');
    fireEvent.press(downloadButton);
    expect(mockProps.onDownloadPress).toHaveBeenCalledTimes(1);
  });

  it('calls onWatchlistPress when watchlist button is pressed', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const watchlistButton = getByText('🤍');
    fireEvent.press(watchlistButton);
    expect(mockProps.onWatchlistPress).toHaveBeenCalledTimes(1);
  });

  it('shows downloaded state correctly', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} isDownloaded={true} />
    );

    expect(getByText('✓ Downloaded')).toBeTruthy();
  });

  it('shows watchlist state correctly', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} isInWatchlist={true} />
    );

    expect(getByText('❤️')).toBeTruthy();
  });

  it('does not show play button when showPlayButton is false', () => {
    const { queryByText } = render(
      <FeaturedContentCard {...mockProps} showPlayButton={false} />
    );

    expect(queryByText('▶ Play')).toBeNull();
  });

  it('displays rating stars correctly', () => {
    const { getByText } = render(
      <FeaturedContentCard {...mockProps} />
    );

    expect(getByText('4.5')).toBeTruthy();
  });

  it('handles missing optional props gracefully', () => {
    const minimalProps = {
      title: 'Minimal Movie',
      imageUrl: 'https://example.com/image.jpg',
      onPress: jest.fn(),
    };

    const { getByText, queryByText } = render(
      <FeaturedContentCard {...minimalProps} />
    );

    expect(getByText('Minimal Movie')).toBeTruthy();
    expect(queryByText('PREMIUM')).toBeNull();
    expect(queryByText('2023')).toBeNull();
    expect(queryByText('2h 15m')).toBeNull();
  });

  it('applies custom styles correctly', () => {
    const customStyle = { margin: 20 };
    const customImageStyle = { borderRadius: 10 };

    const { getByTestId } = render(
      <FeaturedContentCard
        {...mockProps}
        style={customStyle}
        imageStyle={customImageStyle}
      />
    );

    const card = getByTestId('featured-content-card');
    expect(card.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining(customStyle)])
    );
  });

  it('has proper accessibility attributes', () => {
    const { getByTestId } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const card = getByTestId('featured-content-card');
    expect(card.props.accessible).toBe(true);
    expect(card.props.accessibilityRole).toBe('button');
    expect(card.props.accessibilityLabel).toContain('Test Movie');
    expect(card.props.accessibilityHint).toBe('Double tap to view details and play content');
  });

  it('uses custom accessibility labels when provided', () => {
    const customAccessibilityLabel = 'Custom accessible name';
    const customAccessibilityHint = 'Custom accessible hint';

    const { getByTestId } = render(
      <FeaturedContentCard
        {...mockProps}
        accessibilityLabel={customAccessibilityLabel}
        accessibilityHint={customAccessibilityHint}
      />
    );

    const card = getByTestId('featured-content-card');
    expect(card.props.accessibilityLabel).toBe(customAccessibilityLabel);
    expect(card.props.accessibilityHint).toBe(customAccessibilityHint);
  });

  it('displays different content types correctly', () => {
    const { getByText, rerender } = render(
      <FeaturedContentCard {...mockProps} contentType="Series" />
    );

    expect(getByText('SERIES')).toBeTruthy();

    rerender(<FeaturedContentCard {...mockProps} contentType="Documentary" />);
    expect(getByText('DOCUMENTARY')).toBeTruthy();

    rerender(<FeaturedContentCard {...mockProps} contentType="Show" />);
    expect(getByText('SHOW')).toBeTruthy();
  });

  it('handles premium content correctly', () => {
    const { getByText, queryByText } = render(
      <FeaturedContentCard {...mockProps} isPremium={false} />
    );

    expect(queryByText('PREMIUM')).toBeNull();

    rerender(<FeaturedContentCard {...mockProps} isPremium={true} />);
    expect(getByText('PREMIUM')).toBeTruthy();
  });

  it('is responsive to screen size changes', () => {
    // Mock different screen size
    jest.mock('react-native', () => {
      const actual = jest.requireActual('react-native');
      return {
        ...actual,
        Dimensions: {
          get: () => ({ width: 414, height: 896 }),
        },
      };
    });

    const { getByTestId } = render(
      <FeaturedContentCard {...mockProps} />
    );

    const card = getByTestId('featured-content-card');
    // The card should adjust its width based on screen size
    expect(card.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ width: 382 })])
    );
  });
});