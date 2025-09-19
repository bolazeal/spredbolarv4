import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageSourcePropType,
  ViewStyle,
  ImageStyle,
  Dimensions,
  Platform,
} from 'react-native';
import { useTheme } from '../../theme';
import { DesignText } from '../../theme/design-system/components';
import { DesignButton } from '../../theme/design-system/components';
import { Colors, Spacing } from '../../theme/Variables';

// Types for the component props
interface FeaturedContentCardProps {
  /** Title of the featured content */
  title: string;
  /** Subtitle or description */
  subtitle?: string;
  /** Main image for the content */
  imageUrl: string | ImageSourcePropType;
  /** Rating of the content (0-5) */
  rating?: number;
  /** Duration of the content */
  duration?: string;
  /** Year of release */
  year?: number;
  /** Content type (Movie, Series, etc.) */
  contentType?: 'Movie' | 'Series' | 'Documentary' | 'Show';
  /** Whether the content is premium/featured */
  isPremium?: boolean;
  /** Whether to show the play button overlay */
  showPlayButton?: boolean;
  /** Custom style for the container */
  style?: ViewStyle;
  /** Custom style for the image */
  imageStyle?: ImageStyle;
  /** Callback when the card is pressed */
  onPress?: () => void;
  /** Callback when the play button is pressed */
  onPlayPress?: () => void;
  /** Callback when the download button is pressed */
  onDownloadPress?: () => void;
  /** Whether the content is already downloaded */
  isDownloaded?: boolean;
  /** Whether the content is in watchlist */
  isInWatchlist?: boolean;
  /** Callback when watchlist button is pressed */
  onWatchlistPress?: () => void;
  /** Accessibility label for the card */
  accessibilityLabel?: string;
  /** Accessibility hint for the card */
  accessibilityHint?: string;
}

// Internal types for component state
interface BadgeProps {
  text: string;
  variant: 'primary' | 'secondary' | 'warning' | 'success';
}

// Badge component for content badges
const ContentBadge: React.FC<BadgeProps> = ({ text, variant }) => {
  const { colors } = useTheme();

  const getBadgeStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary500,
          borderColor: colors.primary500,
        };
      case 'secondary':
        return {
          backgroundColor: colors.secondary500,
          borderColor: colors.secondary500,
        };
      case 'warning':
        return {
          backgroundColor: colors.error,
          borderColor: colors.error,
        };
      case 'success':
        return {
          backgroundColor: colors.success,
          borderColor: colors.success,
        };
      default:
        return {
          backgroundColor: colors.primary500,
          borderColor: colors.primary500,
        };
    }
  };

  return (
    <View
      style={[
        styles.badge,
        getBadgeStyle(),
      ]}
      accessibilityRole="text"
      accessibilityLabel={text}
    >
      <DesignText
        variant="caption"
        color={Colors.white}
        style={styles.badgeText}
      >
        {text}
      </DesignText>
    </View>
  );
};

// Rating stars component
const RatingStars: React.FC<{ rating: number }> = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <View style={styles.ratingContainer} accessibilityRole="text">
      <DesignText
        variant="caption"
        color={Colors.textSecondary}
        style={styles.ratingText}
        accessibilityLabel={`Rating ${rating} out of 5 stars`}
      >
        {'★'.repeat(fullStars)}
        {hasHalfStar ? '☆' : ''}
        {'☆'.repeat(emptyStars)}
        {' '}
        {rating.toFixed(1)}
      </DesignText>
    </View>
  );
};

const FeaturedContentCard: React.FC<FeaturedContentCardProps> = ({
  title,
  subtitle,
  imageUrl,
  rating,
  duration,
  year,
  contentType = 'Movie',
  isPremium = false,
  showPlayButton = true,
  style,
  imageStyle,
  onPress,
  onPlayPress,
  onDownloadPress,
  isDownloaded = false,
  isInWatchlist = false,
  onWatchlistPress,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const { colors } = useTheme();
  const { width: screenWidth } = Dimensions.get('window');

  // Generate accessibility label if not provided
  const generatedAccessibilityLabel = accessibilityLabel ||
    `${title}${subtitle ? `, ${subtitle}` : ''}${year ? `, ${year}` : ''}${rating ? `, rated ${rating} out of 5 stars` : ''}${isPremium ? ', premium content' : ''}`;

  // Generate accessibility hint if not provided
  const generatedAccessibilityHint = accessibilityHint ||
    'Double tap to view details and play content';

  // Card dimensions based on screen size
  const cardWidth = screenWidth - Spacing.md * 2;
  const cardHeight = cardWidth * 0.6; // 16:10 aspect ratio

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            width: cardWidth,
            height: cardHeight,
            backgroundColor: colors.backgroundLight,
          },
        ]}
        onPress={onPress}
        activeOpacity={0.8}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={generatedAccessibilityLabel}
        accessibilityHint={generatedAccessibilityHint}
      >
        {/* Background Image with Overlay */}
        <Image
          source={imageUrl ? (typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl) : require('../../../assets/logo.png')}
          style={[
            styles.backgroundImage,
            {
              width: cardWidth,
              height: cardHeight,
            },
            imageStyle,
          ]}
          resizeMode="cover"
          accessible={true}
          accessibilityLabel={`Background image for ${title}`}
          accessibilityRole="image"
        />

        {/* Gradient Overlay */}
        <View style={styles.overlay} />

        {/* Content Container */}
        <View style={styles.contentContainer}>
          {/* Top Bar with Badges */}
          <View style={styles.topBar}>
            {isPremium && (
              <ContentBadge text="PREMIUM" variant="primary" />
            )}
            {contentType && (
              <ContentBadge text={contentType.toUpperCase()} variant="secondary" />
            )}
          </View>

          {/* Main Content */}
          <View style={styles.mainContent}>
            {/* Title */}
            <DesignText
              variant="title"
              color={Colors.white}
              style={styles.title}
              numberOfLines={2}
              accessible={true}
              accessibilityRole="text"
            >
              {title}
            </DesignText>

            {/* Subtitle */}
            {subtitle && (
              <DesignText
                variant="body"
                color={Colors.textSecondary}
                style={styles.subtitle}
                numberOfLines={2}
                accessible={true}
                accessibilityRole="text"
              >
                {subtitle}
              </DesignText>
            )}

            {/* Metadata */}
            <View style={styles.metadata}>
              {year && (
                <DesignText
                  variant="caption"
                  color={Colors.textMuted}
                  style={styles.metadataText}
                  accessible={true}
                  accessibilityRole="text"
                >
                  {year}
                </DesignText>
              )}
              {duration && (
                <>
                  <DesignText
                    variant="caption"
                    color={Colors.textMuted}
                    style={styles.metadataText}
                  >
                    •
                  </DesignText>
                  <DesignText
                    variant="caption"
                    color={Colors.textMuted}
                    style={styles.metadataText}
                    accessible={true}
                    accessibilityRole="text"
                  >
                    {duration}
                  </DesignText>
                </>
              )}
              {rating && (
                <>
                  <DesignText
                    variant="caption"
                    color={Colors.textMuted}
                    style={styles.metadataText}
                  >
                    •
                  </DesignText>
                  <RatingStars rating={rating} />
                </>
              )}
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {showPlayButton && (
              <DesignButton
                variant="primary"
                size="md"
                onPress={onPlayPress}
                style={styles.playButton}
                accessibilityLabel={`Play ${title}`}
                accessibilityHint="Double tap to start playing"
              >
                ▶ Play
              </DesignButton>
            )}

            <View style={styles.secondaryButtons}>
              <DesignButton
                variant="outline"
                size="sm"
                onPress={onDownloadPress}
                style={styles.secondaryButton}
                accessibilityLabel={isDownloaded ? `Downloaded: ${title}` : `Download ${title}`}
                accessibilityHint={isDownloaded ? "Content is already downloaded" : "Double tap to download"}
              >
                {isDownloaded ? '✓ Downloaded' : '⬇ Download'}
              </DesignButton>

              <DesignButton
                variant="ghost"
                size="sm"
                onPress={onWatchlistPress}
                style={styles.secondaryButton}
                accessibilityLabel={isInWatchlist ? `Remove from watchlist: ${title}` : `Add to watchlist: ${title}`}
                accessibilityHint={isInWatchlist ? "Content is in your watchlist" : "Double tap to add to watchlist"}
              >
                {isInWatchlist ? '❤️' : '🤍'}
              </DesignButton>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.md,
    alignItems: 'center',
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  contentContainer: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
    textShadowColor: Colors.black,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: Spacing.sm,
    textShadowColor: Colors.black,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  metadataText: {
    fontSize: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
  },
  actionButtons: {
    gap: Spacing.sm,
  },
  playButton: {
    borderRadius: 25,
    backgroundColor: Colors.primary500,
    borderWidth: 0,
  },
  secondaryButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});

export default FeaturedContentCard;

// Export the component type for reuse
export type { FeaturedContentCardProps };