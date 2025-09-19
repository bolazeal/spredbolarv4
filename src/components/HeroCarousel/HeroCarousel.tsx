import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  FlatList,
  Animated,
  Platform,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../EnhancedUI/AnimatedCard';
import { PulseAnimation } from '../EnhancedUI/PulseAnimation';


const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Calculate responsive heights
const CAROUSEL_HEIGHT = screenHeight * 0.5;
const CONTENT_CONTAINER_HEIGHT = screenHeight * 0.3;

interface ContentItem {
  _ID: string;
  name: string;
  title: string;
  thumbnailUrl: string;
  backgroundImageUrl?: string;
  description?: string;
  duration?: string;
  rating?: number;
  year?: string;
  genres?: string[];
  thumbnail?: string;
  image?: string;
  poster?: string;
}

interface HeroCarouselProps {
  featuredContent: ContentItem[];
  onWatchNow: (content: ContentItem) => void;
  onAddToList?: (content: ContentItem) => void;
}

// Separate component for hero items to avoid hook issues
const HeroItem: React.FC<{
  item: ContentItem;
  isActive: boolean;
  colors: any;
  scaleValue: Animated.Value;
  titleOpacity: Animated.Value;
  onWatchNow: (content: ContentItem) => void;
  onAddToList?: (content: ContentItem) => void;
}> = ({ item, isActive, colors, scaleValue, titleOpacity, onWatchNow, onAddToList }) => {
  const scaleStyle = { transform: [{ scale: isActive ? scaleValue : new Animated.Value(1) }] };

  // Animate title opacity when item becomes active
  useEffect(() => {
    if (isActive) {
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      titleOpacity.setValue(0);
    }
  }, [isActive, titleOpacity]);

  const backgroundImage = item.backgroundImageUrl || item.thumbnailUrl || item.image || item.poster;

  return (
    <Animated.View style={[styles.slide, scaleStyle]}>
      {backgroundImage ? (
        <ImageBackground
          source={{
          uri: backgroundImage || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
        }}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          {/* Enhanced Gradient Overlay */}
          <View style={[styles.gradientOverlay, { backgroundColor: 'rgba(0,0,0,0.6)' }]}>
            <View style={styles.contentContainer}>
              {/* Content Title with Animation */}
              <AnimatedCard 
                style={[styles.titleContainer, { opacity: titleOpacity }]}
                animationType="slideUp"
                delay={isActive ? 300 : 0}
              >
                <CustomText
                  style={[styles.title, { color: colors.onSurface }]}
                  fontWeight="bold"
                  numberOfLines={2}
                  fontSize={28}
                >
                  {item.title || item.name}
                </CustomText>
                
                {/* Metadata Row */}
                <View style={styles.metadataRow}>
                  {item.year && (
                    <CustomText style={styles.metadataText}>
                      {item.year}
                    </CustomText>
                  )}
                  {item.rating && (
                    <View style={styles.ratingContainer}>
                      <Icon name={ICONS.STAR} size={14} color="#FFD700" />
                      <CustomText style={[styles.metadataText, styles.ratingText]}>
                        {item.rating.toFixed(1)}
                      </CustomText>
                    </View>
                  )}
                  {item.duration && (
                    <CustomText style={styles.metadataText}>
                      {item.duration}
                    </CustomText>
                  )}
                </View>
                
                {item.genres && item.genres.length > 0 && (
                  <View style={styles.genresContainer}>
                    {item.genres.slice(0, 3).map((genre, idx) => (
                      <View key={idx} style={[styles.genreBadge, { backgroundColor: colors.primary500 }]}>
                        <CustomText 
                          style={[styles.genreText, { color: colors.onPrimary }]}
                          fontSize={10}
                        >
                          {genre}
                        </CustomText>
                      </View>
                    ))}
                  </View>
                )}
                
                {item.description && (
                  <CustomText
                    style={[styles.description, { color: colors.textSecondary }]}
                    numberOfLines={3}
                  >
                    {item.description}
                  </CustomText>
                )}
              </AnimatedCard>

              {/* Enhanced Action Buttons */}
              <AnimatedCard 
                style={styles.buttonContainer}
                animationType="slideUp"
                delay={isActive ? 600 : 0}
              >
                {/* Watch Now Button with Pulse */}
                <PulseAnimation duration={3000} maxScale={1.02}>
                  <TouchableOpacity
                    style={[styles.watchButton, { backgroundColor: colors.primary500 }]}
                    onPress={() => onWatchNow(item)}
                    activeOpacity={0.8}
                    accessibilityLabel={`Watch ${item.title || item.name} now`}
                    accessibilityRole="button"
                  >
                    <Icon 
                      name={ICONS.PLAY} 
                      size={20} 
                      color={colors.onPrimary} 
                      style={styles.playIcon}
                    />
                    <CustomText
                      style={[styles.watchButtonText, { color: colors.onPrimary }]}
                      fontWeight="bold"
                    >
                      WATCH NOW
                    </CustomText>
                  </TouchableOpacity>
                </PulseAnimation>

                {/* Add to List Button */}
                {onAddToList && (
                  <TouchableOpacity
                    style={[styles.addButton, { borderColor: colors.onSurface }]}
                    onPress={() => onAddToList(item)}
                    activeOpacity={0.8}
                    accessibilityLabel={`Add ${item.title || item.name} to my list`}
                    accessibilityRole="button"
                  >
                    <Icon 
                      name={ICONS.PLUS} 
                      size={18} 
                      color={colors.onSurface} 
                    />
                    <CustomText
                      style={[styles.addButtonText, { color: colors.onSurface }]}
                      fontWeight="medium"
                    >
                      My List
                    </CustomText>
                  </TouchableOpacity>
                )}
              </AnimatedCard>
            </View>
          </View>
        </ImageBackground>
      ) : (
        <View style={[styles.backgroundImage, { backgroundColor: '#2a2a2a' }]}>
          <View style={styles.contentContainer}>
            {/* Content Title with Animation */}
            <AnimatedCard 
              style={[styles.titleContainer, { opacity: titleOpacity }]}
              animationType="slideUp"
              delay={isActive ? 300 : 0}
            >
              <CustomText
                style={[styles.title, { color: colors.onSurface }]}
                fontWeight="bold"
                numberOfLines={2}
                fontSize={28}
              >
                {item.title || item.name}
              </CustomText>
              
              {/* Metadata Row */}
              <View style={styles.metadataRow}>
                {item.year && (
                  <CustomText style={styles.metadataText}>
                    {item.year}
                  </CustomText>
                )}
                {item.rating && (
                  <View style={styles.ratingContainer}>
                    <Icon name={ICONS.STAR} size={14} color="#FFD700" />
                    <CustomText style={[styles.metadataText, styles.ratingText]}>
                      {item.rating.toFixed(1)}
                    </CustomText>
                  </View>
                )}
                {item.duration && (
                  <CustomText style={styles.metadataText}>
                    {item.duration}
                  </CustomText>
                )}
              </View>
              
              {item.genres && item.genres.length > 0 && (
                <View style={styles.genresContainer}>
                  {item.genres.slice(0, 3).map((genre, idx) => (
                    <View key={idx} style={[styles.genreBadge, { backgroundColor: colors.primary500 }]}>
                      <CustomText 
                        style={[styles.genreText, { color: colors.onPrimary }]}
                        fontSize={10}
                      >
                        {genre}
                      </CustomText>
                    </View>
                  ))}
                </View>
              )}
              
              {item.description && (
                <CustomText
                  style={[styles.description, { color: colors.textSecondary }]}
                  numberOfLines={3}
                >
                  {item.description}
                </CustomText>
              )}
            </AnimatedCard>

            {/* Enhanced Action Buttons */}
            <AnimatedCard 
              style={styles.buttonContainer}
              animationType="slideUp"
              delay={isActive ? 600 : 0}
            >
              {/* Watch Now Button with Pulse */}
              <PulseAnimation duration={3000} maxScale={1.02}>
                <TouchableOpacity
                  style={[styles.watchButton, { backgroundColor: colors.primary500 }]}
                  onPress={() => onWatchNow(item)}
                  activeOpacity={0.8}
                  accessibilityLabel={`Watch ${item.title || item.name} now`}
                  accessibilityRole="button"
                >
                  <Icon 
                    name={ICONS.PLAY} 
                    size={20} 
                    color={colors.onPrimary} 
                    style={styles.playIcon}
                  />
                  <CustomText
                    style={[styles.watchButtonText, { color: colors.onPrimary }]}
                    fontWeight="bold"
                  >
                    WATCH NOW
                  </CustomText>
                </TouchableOpacity>
              </PulseAnimation>

              {/* Add to List Button */}
              {onAddToList && (
                <TouchableOpacity
                  style={[styles.addButton, { borderColor: colors.onSurface }]}
                  onPress={() => onAddToList(item)}
                  activeOpacity={0.8}
                  accessibilityLabel={`Add ${item.title || item.name} to my list`}
                  accessibilityRole="button"
                >
                  <Icon 
                    name={ICONS.PLUS} 
                    size={18} 
                    color={colors.onSurface} 
                  />
                  <CustomText
                    style={[styles.addButtonText, { color: colors.onSurface }]}
                    fontWeight="medium"
                  >
                    My List
                  </CustomText>
                </TouchableOpacity>
              )}
            </AnimatedCard>
          </View>
        </View>
      )}
    </Animated.View>
  );
};

// Create AnimatedFlatList component
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  featuredContent,
  onWatchNow,
  onAddToList,
}) => {
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const scaleValue = useRef(new Animated.Value(1)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;

  const featuredContentLength = featuredContent?.length || 0;

  const startAutoRotation = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    intervalRef.current = setInterval(() => {
      setActiveIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % featuredContentLength;
        scrollToIndex(nextIndex);
        return nextIndex;
      });
    }, 5000);
  }, [featuredContentLength]);

  // Auto-rotation effect
  useEffect(() => {
    // Only start auto rotation if we have content
    if (featuredContentLength > 0) {
      startAutoRotation();
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startAutoRotation, featuredContentLength]);

  const handleScroll = (event: any) => {
    const position = event.nativeEvent.contentOffset.x / screenWidth;
    setActiveIndex(Math.round(position));
    
    // Reset auto-rotation timer when user manually scrolls
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      startAutoRotation();
    }
  };

  const scrollToIndex = (index: number) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({ index, animated: true });
    }
  };

  const handlePaginationPress = (index: number) => {
    scrollToIndex(index);
    setActiveIndex(index);
    
    // Reset auto-rotation timer when user manually selects a slide
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      startAutoRotation();
    }
  };

  // Enhanced animation for active item
  const triggerActiveAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.05,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderHeroItem = ({ item, index }: { item: ContentItem; index: number }) => {
    const isActive = index === activeIndex;
    
    return (
      <HeroItem
        item={item}
        isActive={isActive}
        colors={colors}
        scaleValue={scaleValue}
        titleOpacity={titleOpacity}
        onWatchNow={onWatchNow}
        onAddToList={onAddToList}
      />
    );
  };

  const renderPagination = () => {
    // Don't render pagination if there's no content
    if (featuredContentLength === 0) {
      return null;
    }
    
    return (
      <View style={styles.paginationContainer}>
        {(featuredContent || []).map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.paginationDot,
              { backgroundColor: index === activeIndex ? colors.primary500 : colors.gray500 }
            ]}
            onPress={() => handlePaginationPress(index)}
            accessibilityLabel={`Go to slide ${index + 1}`}
            accessibilityRole="button"
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AnimatedFlatList
        ref={flatListRef}
        data={featuredContent || []} // Provide empty array as fallback
        renderItem={renderHeroItem as any} // Fixed: cast to any to avoid type issues
        keyExtractor={(item: any) => item?._ID || Math.random().toString()} // Fixed: add fallback for key
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={(data, index) => ({
          length: screenWidth,
          offset: screenWidth * index,
          index,
        })}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        onScrollEndDrag={handleScroll}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      />
      {renderPagination()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: CAROUSEL_HEIGHT,
    marginBottom: 16,
  },
  slide: {
    width: screenWidth,
    height: CAROUSEL_HEIGHT,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  contentContainer: {
    height: CONTENT_CONTAINER_HEIGHT,
    paddingHorizontal: 16,
    paddingBottom: 20,
    justifyContent: 'flex-end',
  },
  titleContainer: {
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metadataText: {
    color: '#CCCCCC',
    fontSize: 13,
    marginRight: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  ratingText: {
    marginLeft: 4,
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  genreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 20,
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B35',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  playIcon: {
    marginRight: 8,
  },
  watchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

export default HeroCarousel;