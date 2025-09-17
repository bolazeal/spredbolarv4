/**
 * Enhanced Category Screen Component
 *
 * An improved version of the category screen with enhanced features:
 * - Better loading and error states
 * - Improved UI/UX with animations
 * - Offline support with cached data
 * - Advanced filtering and sorting options
 * - Pull-to-refresh with visual feedback
 *
 * @author SPRED Development Team
 * @version 2.0.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  RefreshControl,
  Animated,
  Easing,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { CustomText } from '../../components/CustomText/CustomText';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import CategoryService, { CategoryItem } from '../../services/CategoryService';
import { useTheme } from '../../theme';
import { NetworkStatus } from '../../components/NetworkStatus/NetworkStatus';

// Types
interface CategoryConfig {
  id: string;
  name: string;
  displayName: string;
  icon: string;
  color: string;
  description?: string;
  apiEndpoint?: string;
  layout: 'grid' | 'list' | 'carousel';
  itemStyle: 'card' | 'poster' | 'compact';
}

interface SortOption {
  id: string;
  label: string;
  value: string;
}

// Category configurations
const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  ORIGINAL: {
    id: 'ORIGINAL',
    name: 'ORIGINAL',
    displayName: 'Original Content',
    icon: ICONS.STAR,
    color: '#F45303',
    description: 'Exclusive original content from SPRED creators',
    layout: 'grid',
    itemStyle: 'card',
  },
  MOVIES: {
    id: 'MOVIES',
    name: 'MOVIES',
    displayName: 'Movies',
    icon: ICONS.PLAY_CIRCLE_FILLED,
    color: '#2196F3',
    description: 'Feature films and cinematic experiences',
    layout: 'grid',
    itemStyle: 'poster',
  },
  SERIES: {
    id: 'SERIES',
    name: 'SERIES',
    displayName: 'TV Series',
    icon: ICONS.LIVE_TV,
    color: '#9C27B0',
    description: 'Binge-worthy series and shows',
    layout: 'list',
    itemStyle: 'card',
  },
  SKIT: {
    id: 'SKIT',
    name: 'SKIT',
    displayName: 'Comedy Skits',
    icon: ICONS.VIDEO_LIBRARY,
    color: '#FF9800',
    description: 'Hilarious comedy skits and shorts',
    layout: 'grid',
    itemStyle: 'compact',
  },
  DRAMA: {
    id: 'DRAMA',
    name: 'DRAMA',
    displayName: 'Drama',
    icon: ICONS.FILM,
    color: '#E91E63',
    description: 'Emotional stories and dramatic content',
    layout: 'grid',
    itemStyle: 'card',
  },
  DOCUMENTARY: {
    id: 'DOCUMENTARY',
    name: 'DOCUMENTARY',
    displayName: 'Documentaries',
    icon: ICONS.INFO,
    color: '#4CAF50',
    description: 'Educational and informative documentaries',
    layout: 'list',
    itemStyle: 'card',
  },
  SERMON: {
    id: 'SERMON',
    name: 'SERMON',
    displayName: 'Sermons',
    icon: ICONS.ARTICLE,
    color: '#795548',
    description: 'Spiritual messages and teachings',
    layout: 'list',
    itemStyle: 'compact',
  },
  COMEDY: {
    id: 'COMEDY',
    name: 'COMEDY',
    displayName: 'Comedy',
    icon: ICONS.MOOD,
    color: '#FF5722',
    description: 'Laugh-out-loud comedy content',
    layout: 'grid',
    itemStyle: 'card',
  },
  ACTION: {
    id: 'ACTION',
    name: 'ACTION',
    displayName: 'Action',
    icon: ICONS.SPEED,
    color: '#F44336',
    description: 'High-octane action and adventure',
    layout: 'grid',
    itemStyle: 'poster',
  },
  ROMANCE: {
    id: 'ROMANCE',
    name: 'ROMANCE',
    displayName: 'Romance',
    icon: ICONS.FAVORITE,
    color: '#E91E63',
    description: 'Love stories and romantic content',
    layout: 'grid',
    itemStyle: 'card',
  },
  HORROR: {
    id: 'HORROR',
    name: 'HORROR',
    displayName: 'Horror',
    icon: ICONS.WARNING,
    color: '#9C27B0',
    description: 'Thrilling horror and suspense',
    layout: 'grid',
    itemStyle: 'poster',
  },
  ANIMATION: {
    id: 'ANIMATION',
    name: 'ANIMATION',
    displayName: 'Animation',
    icon: ICONS.VIDEO_LIBRARY,
    color: '#3F51B5',
    description: 'Animated content for all ages',
    layout: 'grid',
    itemStyle: 'compact',
  },
};

const SORT_OPTIONS: SortOption[] = [
  { id: 'popular', label: 'Most Popular', value: 'popular' },
  { id: 'recent', label: 'Most Recent', value: 'recent' },
  { id: 'rating', label: 'Highest Rated', value: 'rating' },
  { id: 'views', label: 'Most Viewed', value: 'views' },
];

/**
 * Route prop type for EnhancedCategoryScreen navigation
 */
type EnhancedCategoryScreenRouteProp = RouteProp<{ EnhancedCategoryScreen: { categoryId: string } }, 'EnhancedCategoryScreen'>;

/**
 * EnhancedCategoryScreen Component
 *
 * An enhanced version of the category screen with improved features and UX
 *
 * Features:
 * - Enhanced loading and error states with animations
 * - Offline support with cached data
 * - Advanced filtering and sorting options
 * - Pull-to-refresh with visual feedback
 * - Network status monitoring
 * - Better responsive design
 *
 * @param props - Component props (none required, uses route params)
 * @returns JSX.Element - The enhanced category screen component
 */
const EnhancedCategoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<EnhancedCategoryScreenRouteProp>();
  const { colors } = useTheme();

  const { categoryId } = route.params;
  const categoryConfig = CATEGORY_CONFIGS[categoryId];

  const [items, setItems] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    if (categoryConfig) {
      loadCategoryData();
      animateIn();
    } else {
      setError(`Category "${categoryId}" not found`);
      setLoading(false);
    }
  }, [categoryId]);

  /**
   * Animate component entrance
   */
  const animateIn = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  };

  /**
   * Load category content from API or fallback to cached/mock data
   */
  const loadCategoryData = async (refresh = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      setNetworkError(false);

      const categoryService = CategoryService.getInstance();
      const response = await categoryService.getCategoryContent(
        categoryId,
        refresh ? 1 : page,
        20,
        sortBy
      );

      if (response.success) {
        // Cache the data for offline use
        await cacheCategoryData(categoryId, response.data, response.totalCount);
        
        if (refresh || page === 1) {
          setItems(response.data);
        } else {
          setItems(prevItems => [...prevItems, ...response.data]);
        }
        
        setTotalCount(response.totalCount);
        setHasMore(response.hasMore);
        setPage(refresh ? 1 : page);
      } else {
        // Try to load from cache if API fails
        const cachedData = await getCachedCategoryData(categoryId);
        if (cachedData) {
          setItems(cachedData.items);
          setTotalCount(cachedData.totalCount);
          setNetworkError(true);
        } else {
          setError(response.error || 'Failed to load category content');
        }
      }
    } catch (err) {
      // Try to load from cache if API fails
      const cachedData = await getCachedCategoryData(categoryId);
      if (cachedData) {
        setItems(cachedData.items);
        setTotalCount(cachedData.totalCount);
        setNetworkError(true);
      } else {
        setError('Failed to load category content');
        console.error('Category data loading error:', err);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /**
   * Cache category data for offline use
   */
  const cacheCategoryData = async (categoryId: string, data: CategoryItem[], totalCount: number) => {
    try {
      const cacheData = {
        items: data,
        totalCount,
        timestamp: Date.now(),
      };
      await AsyncStorage.setItem(`category_${categoryId}`, JSON.stringify(cacheData));
    } catch (err) {
      console.warn('Failed to cache category data:', err);
    }
  };

  /**
   * Get cached category data
   */
  const getCachedCategoryData = async (categoryId: string) => {
    try {
      const cached = await AsyncStorage.getItem(`category_${categoryId}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        // Check if cache is less than 1 hour old
        if (Date.now() - parsed.timestamp < 3600000) {
          return parsed;
        }
      }
      return null;
    } catch (err) {
      console.warn('Failed to get cached category data:', err);
      return null;
    }
  };

  /**
   * Handle pull-to-refresh
   */
  const handleRefresh = async () => {
    await loadCategoryData(true);
  };

  /**
   * Load more items for pagination
   */
  const loadMore = () => {
    if (!loading && hasMore && !refreshing) {
      setPage(prevPage => prevPage + 1);
      loadCategoryData();
    }
  };

  /**
   * Handle sort option change
   */
  const handleSortChange = (sortOption: string) => {
    setSortBy(sortOption);
    setPage(1);
    loadCategoryData(true);
  };

  /**
   * Handle item press
   */
  const handleItemPress = (item: CategoryItem) => {
    // Navigate to video player or details screen
    navigation.navigate('PlayVideos' as any, { item });
  };

  /**
   * Render category item based on layout and style
   */
  const renderItem = ({ item }: { item: CategoryItem }) => {
    const { layout, itemStyle } = categoryConfig;

    if (layout === 'list') {
      return <ListItem item={item} onPress={() => handleItemPress(item)} />;
    }

    return <GridItem item={item} style={itemStyle} onPress={() => handleItemPress(item)} />;
  };

  /**
   * List item component
   */
  const ListItem: React.FC<{ item: CategoryItem; onPress: () => void }> = ({ item, onPress }) => (
    <Animated.View 
      style={[
        styles.listItem, 
        { backgroundColor: colors.surface },
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <View style={styles.listItemContent}>
          <View style={[styles.listItemImage, { backgroundColor: colors.gray300 }]}>
            {item.thumbnailUrl ? (
              <Text style={styles.placeholderText}>🎬</Text>
            ) : (
              <Text style={styles.placeholderText}>🖼️</Text>
            )}
          </View>
          <View style={styles.listItemDetails}>
            <CustomText style={styles.listItemTitle} fontSize={16} fontWeight="600" numberOfLines={2}>
              {item.title}
            </CustomText>
            <CustomText style={styles.listItemMeta} fontSize={12} color={colors.textMuted}>
              {item.views ? `${formatNumber(item.views)} views • ` : ''}
              {item.duration} • {item.uploader?.name}
            </CustomText>
            {item.rating && (
              <View style={styles.ratingContainer}>
                <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                <CustomText style={styles.ratingText} fontSize={12}>
                  {item.rating}
                </CustomText>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  /**
   * Grid item component
   */
  const GridItem: React.FC<{ item: CategoryItem; style: string; onPress: () => void }> = ({ item, style, onPress }) => {
    const itemWidth = style === 'compact' ? Dimensions.get('window').width / 3 - 16 : Dimensions.get('window').width / 2 - 16;

    return (
      <Animated.View 
        style={[
          styles.gridItem, 
          { width: itemWidth, backgroundColor: colors.surface },
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
          <View style={[styles.gridItemImage, style === 'compact' && styles.compactImage, { backgroundColor: colors.gray300 }]}>
            {item.thumbnailUrl ? (
              <Text style={styles.placeholderText}>{style === 'poster' ? '🎭' : '🎬'}</Text>
            ) : (
              <Text style={styles.placeholderText}>🖼️</Text>
            )}
          </View>
          <View style={styles.gridItemDetails}>
            <CustomText style={styles.gridItemTitle} fontSize={12} fontWeight="600" numberOfLines={2}>
              {item.title}
            </CustomText>
            {style !== 'compact' && (
              <CustomText style={styles.gridItemMeta} fontSize={10} color={colors.textMuted}>
                {item.views ? `${formatNumber(item.views)} views` : item.duration}
              </CustomText>
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  /**
   * Format large numbers (e.g., 1000 -> 1K)
   */
  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  /**
   * Render loading footer for pagination
   */
  const renderFooter = () => {
    if (!loading || page === 1) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={categoryConfig?.color || colors.primary} />
        <Text style={[styles.footerLoaderText, { color: colors.textMuted }]}>Loading more...</Text>
      </View>
    );
  };

  /**
   * Render sort options
   */
  const renderSortOptions = () => (
    <View style={styles.sortContainer}>
      <Text style={[styles.sortLabel, { color: colors.text }]}>Sort by:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sortOptions}>
        {SORT_OPTIONS.map(option => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.sortOption,
              sortBy === option.value && { backgroundColor: categoryConfig?.color },
              { borderColor: categoryConfig?.color }
            ]}
            onPress={() => handleSortChange(option.value)}
          >
            <Text 
              style={[
                styles.sortOptionText,
                sortBy === option.value ? { color: '#FFFFFF' } : { color: categoryConfig?.color }
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  // Show loading state
  if (loading && items.length === 0) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <LoadingSpinner size="large" color={categoryConfig?.color || colors.primary} />
        <CustomText style={styles.loadingText} fontSize={16}>
          Loading {categoryConfig?.displayName}...
        </CustomText>
      </View>
    );
  }

  // Show error state
  if (error || !categoryConfig) {
    return (
      <ErrorState
        title="Category Not Found"
        message={error || `The category "${categoryId}" is not available.`}
        onRetry={loadCategoryData}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Network status indicator */}
      {networkError && <NetworkStatus isConnected={false} />}
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: categoryConfig.color }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={[styles.categoryIcon, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
            <Icon name={categoryConfig.icon as any} size={32} color="#FFFFFF" />
          </View>
          <View style={styles.categoryInfo}>
            <CustomText style={styles.categoryTitle} fontSize={24} fontWeight="bold">
              {categoryConfig.displayName}
            </CustomText>
            <CustomText style={styles.categoryDescription} fontSize={14}>
              {categoryConfig.description}
            </CustomText>
            <CustomText style={styles.itemCount} fontSize={12}>
              {formatNumber(totalCount)} items
            </CustomText>
          </View>
        </View>
      </View>

      {/* Sort options */}
      {renderSortOptions()}

      {/* Content */}
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={categoryConfig.layout === 'grid' ? (categoryConfig.itemStyle === 'compact' ? 3 : 2) : 1}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={categoryConfig.color}
            colors={[categoryConfig.color]}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 16,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  categoryDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    marginBottom: 4,
  },
  itemCount: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  sortLabel: {
    marginRight: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  sortOptions: {
    flex: 1,
  },
  sortOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  sortOptionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  contentContainer: {
    padding: 16,
  },
  listItem: {
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  listItemContent: {
    flexDirection: 'row',
    padding: 12,
  },
  listItemImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  listItemDetails: {
    flex: 1,
  },
  listItemTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  listItemMeta: {
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#FFD700',
    marginLeft: 4,
  },
  gridItem: {
    borderRadius: 12,
    margin: 8,
    overflow: 'hidden',
  },
  gridItemImage: {
    aspectRatio: 16 / 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactImage: {
    aspectRatio: 1,
  },
  gridItemDetails: {
    padding: 8,
  },
  gridItemTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  gridItemMeta: {
    color: '#999',
  },
  placeholderText: {
    fontSize: 24,
    color: '#666',
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  footerLoaderText: {
    marginTop: 8,
    fontSize: 14,
  },
});

export default EnhancedCategoryScreen;