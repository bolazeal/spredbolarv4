import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { ContentRowSkeleton } from '../SkeletonLoader';
import { ErrorState } from '../ErrorState';
import { AnimatedCard } from '../EnhancedUI/AnimatedCard';
import { transformMovieForDetails } from '../../utils/movieDetailsHelper';
import { useNavigation } from '@react-navigation/native';
import AccessibilityUtils from '../../utils/accessibility';
import { LiveRating } from '../LiveRating/LiveRating';

import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

const { width: screenWidth } = Dimensions.get('window');

// Calculate responsive item width based on screen size
const getItemWidth = () => {
  if (screenWidth < 400) return 120; // Smaller phones
  if (screenWidth < 600) return 140; // Regular phones
  return 160; // Tablets and larger screens
};

// Calculate thumbnail height with better aspect ratio
const getThumbnailHeight = () => {
  const width = getItemWidth();
  return width * 1.4; // Slightly different aspect ratio for better visual density
};

interface ContentItem {
  _ID: string;
  name: string;
  title: string;
  thumbnailUrl: string;
  backgroundImageUrl?: string;
  description?: string;
  duration?: string;
  categoryId?: string;
  contentTypeId?: string;
  watchProgress?: number; // 0-100 for continue watching
  rating?: number;
  year?: string;
  thumbnail?: string;
  image?: string;
  poster?: string;
  fallbackImageSource?: { uri: string }; // Add fallback image source
}

// Separate component for content items to avoid hook issues
const ContentRowItem: React.FC<{
  item: ContentItem;
  colors: any;
  onItemPress: (item: ContentItem) => void;
  showProgress?: boolean;
}> = ({ item, colors, onItemPress, showProgress = false }) => {
  const navigation = useNavigation();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;

  const handleLongPress = () => {
    // Ensure all properties are properly formatted before navigation
    const safeItem = {
      ...item,
      _ID: item._ID || Math.random().toString(36).substr(2, 9),
      title: item.title || item.name || 'Untitled Content',
      name: item.name || item.title || 'Untitled Content',
      thumbnailUrl: item.thumbnailUrl || item.thumbnail || item.image || item.poster || 'https://via.placeholder.com/120x180',
      description: item.description || 'No description available',
      duration: item.duration || 'N/A',
      year: item.year || 'N/A',
      rating: item.rating || 0,
    };
    
    const movieData = transformMovieForDetails(safeItem);
    // Fix navigation parameter to match the type definition
    (navigation as any).navigate('MovieDetails', { movie: movieData, movieId: safeItem._ID });
  };

  // Enhanced hover/press animation
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 1.05,
      friction: 8,
      tension: 50,
      useNativeDriver: true,
    }).start();

    // Animate title opacity on press
    Animated.timing(titleOpacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  // Improved image error handling with retry mechanism
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 2;

  const handleImageErrorWithRetry = () => {
    if (retryCount < maxRetries) {
      console.log(`Retrying image load for ${item.title || item.name}, attempt ${retryCount + 1}`);
      setRetryCount(prev => prev + 1);
      // Reset image state to trigger reload
      setImageLoaded(false);
      setImageError(false);
    } else {
      console.log(`Max retries reached for ${item.title || item.name}, showing fallback`);
      setImageError(true);
      setImageLoaded(true);
    }
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 8,
      tension: 50,
      useNativeDriver: true,
    }).start();
    
    // Reset title opacity
    Animated.timing(titleOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  // Shimmer animation for loading state and timeout fallback
  useEffect(() => {
    if (!imageLoaded) {
      const shimmerAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      shimmerAnimation.start();
      
      // Force show content after 2 seconds if image hasn't loaded
      const timeout = setTimeout(() => {
        if (!imageLoaded) {
          console.log('Image loading timeout for:', item.title || item.name);
          console.log('Attempted URL:', item.thumbnailUrl || item.thumbnail || item.image || item.poster);
          
          // If we have a fallback image, try that instead
          if (item.fallbackImageSource) {
            console.log('Switching to fallback image due to timeout:', item.fallbackImageSource.uri);
          } else {
            // No fallback, show error placeholder
            console.log('No fallback image available, showing placeholder');
          }
          setImageError(true);
          setImageLoaded(true);
        }
      }, 2000); // Reduced timeout for better UX
      
      return () => {
        shimmerAnimation.stop();
        clearTimeout(timeout);
      };
    }
  }, [imageLoaded, shimmerAnim, item.title, item.name, item.thumbnailUrl, item.fallbackImageSource]);

  const handleImageLoad = () => {
    console.log('Image loaded successfully for:', item.title || item.name);
    console.log('Image URL:', item.thumbnailUrl || item.thumbnail || item.image || item.poster);
    setImageLoaded(true);
    setImageError(false); // Ensure error state is cleared
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500, // Increased duration for smoother fade
      useNativeDriver: true,
    }).start();
  };

  const handleImageError = () => {
    console.log('Image failed to load for:', item.title || item.name);
    console.log('Failed URL:', item.thumbnailUrl || item.thumbnail || item.image || item.poster);

    // Try retry mechanism first
    handleImageErrorWithRetry();
  };
  
  // Generate a unique color based on the item title
  const generateColorFromTitle = () => {
    const title = item.title || item.name || 'Content';
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    // Generate a bright, vibrant color from the hash
    const r = Math.min(255, Math.max(150, (hash & 0xFF0000) >> 16)); // Brighter colors
    const g = Math.min(255, Math.max(150, (hash & 0x00FF00) >> 8));
    const b = Math.min(255, Math.max(150, hash & 0x0000FF));
    
    return `rgb(${r}, ${g}, ${b})`;
  };
  
  const fallbackColor = generateColorFromTitle();

  // Enhanced fallback image generation
  const generateFallbackImageUrl = (width: number, height: number, text: string) => {
    const encodedText = encodeURIComponent(text);
    return `https://via.placeholder.com/${width}x${height}/${fallbackColor.slice(1)}/FFFFFF?text=${encodedText}`;
  };

  const shimmerTranslateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-getItemWidth(), getItemWidth()],
  });

  const accessibilityLabel = AccessibilityUtils.getContentItemLabel(
    item.title || item.name || 'Content',
    showProgress ? item.watchProgress : undefined,
    item.duration
  );

  // Fix: Ensure we're not rendering raw strings
  const itemTitle = item.title || item.name || 'Content';
  const itemYear = item.year || '';
  const itemDuration = item.duration || '';

  return (
    <TouchableOpacity
      style={[styles.contentItem, { transform: [{ scale: scaleValue }] }]}
      onPress={() => onItemPress(item)}
      onLongPress={handleLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8} // More pronounced press effect
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityHint={AccessibilityUtils.getButtonHint('open content details')}
    >
      <View style={styles.thumbnailContainer}>
        {!imageLoaded && (
          <View style={[styles.thumbnail, styles.imagePlaceholder, { backgroundColor: colors.gray700 }]}>
            {/* Shimmer overlay */}
            <Animated.View
              style={[
                styles.shimmerOverlay,
                {
                  transform: [{ translateX: shimmerTranslateX }],
                },
              ]}
            />
          </View>
        )}
        
        {/* Try to load primary image first */}
        {(item.thumbnailUrl || item.thumbnail || item.image || item.poster) && !imageError && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Image
              key={`primary-${retryCount}`} // Force re-render on retry
              source={{
                    uri: item.thumbnailUrl || item.thumbnail || item.image || item.poster || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                  }}
              style={styles.thumbnail}
              resizeMode="cover"
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          </Animated.View>
        )}
        
        {/* Try fallback image if main image fails */}
        {item.fallbackImageSource && (imageError || (!item.thumbnailUrl && !item.thumbnail && !item.image && !item.poster)) && imageLoaded && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Image
              key={`fallback-${retryCount}`}
              source={item.fallbackImageSource}
              style={styles.thumbnail}
              resizeMode="cover"
              onLoad={() => {
                console.log('Fallback image loaded successfully for:', item.title || item.name);
                setImageError(false); // Clear error state if fallback loads
              }}
              onError={() => {
                console.log('Even fallback image failed to load for:', item.title || item.name);
                console.log('Fallback URL was:', item.fallbackImageSource?.uri);
                setImageError(true);
              }}
            />
          </Animated.View>
        )}

        {/* Generate dynamic fallback if no fallback source provided */}
        {!item.fallbackImageSource && (imageError || (!item.thumbnailUrl && !item.thumbnail && !item.image && !item.poster)) && imageLoaded && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Image
              key={`generated-fallback-${retryCount}`}
              source={{ uri: generateFallbackImageUrl(getItemWidth(), getThumbnailHeight(), (item.title || item.name || 'Content').slice(0, 2).toUpperCase()) }}
              style={styles.thumbnail}
              resizeMode="cover"
              onLoad={() => {
                console.log('Generated fallback image loaded for:', item.title || item.name);
                setImageError(false);
              }}
              onError={() => {
                console.log('Generated fallback image failed for:', item.title || item.name);
                // Keep error state to show text fallback
              }}
            />
          </Animated.View>
        )}
        
        {/* Show colored placeholder if both primary and fallback images fail */}
        {(imageError || (!item.thumbnailUrl && !item.thumbnail && !item.image && !item.poster)) && imageLoaded && !item.fallbackImageSource && (
          <View 
            style={[
              styles.thumbnail, 
              styles.errorPlaceholder, 
              { backgroundColor: fallbackColor }
            ]}
          >
            <CustomText style={[styles.errorText, { color: '#FFFFFF' }]} fontSize={24} fontWeight="bold">
              {(item.title || item.name || 'Content').slice(0, 1).toUpperCase()}
            </CustomText>
            <CustomText style={[styles.errorText, { color: '#FFFFFF', marginTop: 8 }]} fontSize={12} fontWeight="500" numberOfLines={2}>
              {item.title || item.name || 'Content'}
            </CustomText>
          </View>
        )}
        
        {/* Rating badge */}
        {item.rating && (
          <View
            style={styles.ratingBadge}
            accessibilityLabel={AccessibilityUtils.getRatingLabel(item.rating)}
            accessibilityRole="text"
          >
            <View style={[styles.ratingBadgeBackground, { backgroundColor: 'rgba(0,0,0,0.8)' }]}>
              <LiveRating 
                initialRating={item.rating}
                movieId={item._ID}
                isLive={false}
                size="small"
              />
            </View>
          </View>
        )}
        
        {/* Progress Bar for Continue Watching */}
        {showProgress && item.watchProgress && item.watchProgress > 0 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressBar,
                  {
                    width: `${item.watchProgress}%`,
                    backgroundColor: colors.primary500,
                  },
                ]}
              />
            </View>
          </View>
        )}
      </View>
      
      {/* Content Title with animation */}
      <Animated.View style={{ opacity: titleOpacity }}>
        <CustomText
          style={[styles.contentTitle, { color: colors.text }]}
          numberOfLines={2}
          fontSize={14}
        >
          {itemTitle}
        </CustomText>
      </Animated.View>
      
      {/* Additional metadata */}
      <View style={styles.metadataContainer}>
        {itemYear ? (
          <CustomText style={[styles.metadataText, { color: colors.textSecondary }]} fontSize={12}>
            {itemYear}
          </CustomText>
        ) : null}
        {itemDuration ? (
          <CustomText style={[styles.metadataText, { color: colors.textSecondary }]} fontSize={12}>
            {itemDuration}
          </CustomText>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

interface ContentRowProps {
  title?: string;
  data: ContentItem[];
  onItemPress: (item: ContentItem) => void;
  showProgress?: boolean;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

// Create AnimatedFlatList component
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export const ContentRow: React.FC<ContentRowProps> = ({
  title,
  data,
  onItemPress,
  showProgress = false,
  loading = false,
  error = null,
  onRetry,
}) => {
  const { colors } = useTheme();
  
  // Debug log to see what data is being passed
  useEffect(() => {
    console.log(`ContentRow "${title}" received ${data?.length || 0} items`);
    if (data?.length > 0) {
      console.log('First item sample:', {
        _ID: data[0]._ID,
        title: data[0].title,
        name: data[0].name,
        thumbnailUrl: data[0].thumbnailUrl,
        fallbackImageSource: data[0].fallbackImageSource
      });
    }
  }, [title, data]);

  if (loading) {
    return <ContentRowSkeleton />;
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <ErrorState 
          title="Content Loading Error" 
          message={error} 
          onRetry={onRetry}
        />
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <CustomText style={[styles.emptyText, { color: colors.textSecondary }]}>
          No content available
        </CustomText>
      </View>
    );
  }

  return (
    <AnimatedFlatList
      data={data}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.contentRow}
      renderItem={({ item }) => (
        <ContentRowItem
          item={item as ContentItem}
          colors={colors}
          onItemPress={onItemPress}
          showProgress={showProgress}
        />
      )}
      keyExtractor={(item: ContentItem) => item._ID || Math.random().toString()}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <CustomText style={[styles.emptyText, { color: colors.textSecondary }]}>
            No content available
          </CustomText>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  contentRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  contentItem: {
    width: getItemWidth(),
    marginRight: 16,
  },
  thumbnailContainer: {
    position: 'relative',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  thumbnail: {
    width: '100%',
    height: getThumbnailHeight(),
    borderRadius: 10,
    backgroundColor: '#333',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  errorPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  errorText: {
    textAlign: 'center',
    padding: 6,
  },
  ratingBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
  },
  ratingBadgeBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  ratingText: {
    color: '#FFD700',
    marginLeft: 3,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  progressBackground: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#F45303',
  },
  contentTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'left',
  },
  metadataContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  metadataText: {
    fontSize: 11,
    color: '#999',
  },
  errorContainer: {
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  emptyContainer: {
    paddingHorizontal: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
  },
});

export default ContentRow;