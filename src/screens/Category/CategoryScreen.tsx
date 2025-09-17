/**
 * Dynamic Category Screen Component
 *
 * A reusable screen that displays content for different categories (Movies, Series, etc.)
 * Features dynamic layouts, server integration, and fallback to mock data.
 *
 * @author SPRED Development Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { CustomText } from '../../components/CustomText/CustomText';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import CategoryService from '../../services/CategoryService';
import { useTheme } from '../../theme';

// Types
interface CategoryItem {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  duration?: string;
  views?: number;
  rating?: number;
  releaseDate?: string;
  genre?: string;
  uploader?: {
    name: string;
    avatar?: string;
  };
}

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

/**
 * Route prop type for CategoryScreen navigation
 */
type CategoryScreenRouteProp = RouteProp<{ CategoryScreen: { categoryId: string } }, 'CategoryScreen'>;

/**
 * CategoryScreen Component
 *
 * Displays content for a specific category with dynamic layouts and server integration.
 * Supports grid, list, and carousel layouts based on category configuration.
 *
 * Features:
 * - Dynamic content loading from server or mock data
 * - Category-specific UI themes and layouts
 * - Pull-to-refresh functionality
 * - Error handling with retry options
 * - Responsive design for different screen sizes
 *
 * @param props - Component props (none required, uses route params)
 * @returns JSX.Element - The category screen component
 */
const CategoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<CategoryScreenRouteProp>();
  const { colors } = useTheme();

  const { categoryId } = route.params;
  const categoryConfig = CATEGORY_CONFIGS[categoryId];

  const [items, setItems] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryConfig) {
      loadCategoryData();
    } else {
      setError(`Category "${categoryId}" not found`);
      setLoading(false);
    }
  }, [categoryId]);

  /**
   * Load category content from API or fallback to mock data
   */
  const loadCategoryData = async () => {
    try {
      setLoading(true);
      setError(null);

      const categoryService = CategoryService.getInstance();
      const response = await categoryService.getCategoryContent(categoryId);

      if (response.success) {
        setItems(response.data);
      } else {
        setError(response.error || 'Failed to load category content');
      }
    } catch (err) {
      setError('Failed to load category content');
      console.error('Category data loading error:', err);
    } finally {
      setLoading(false);
    }
  };


  const handleRefresh = async () => {
    setRefreshing(true);
    await loadCategoryData();
    setRefreshing(false);
  };

  const handleItemPress = (item: CategoryItem) => {
    // Navigate to video player or details screen
    navigation.navigate('PlayVideos' as any, { item });
  };

  const renderItem = ({ item }: { item: CategoryItem }) => {
    const { layout, itemStyle } = categoryConfig;

    if (layout === 'list') {
      return <ListItem item={item} onPress={() => handleItemPress(item)} />;
    }

    return <GridItem item={item} style={itemStyle} onPress={() => handleItemPress(item)} />;
  };

  const ListItem: React.FC<{ item: CategoryItem; onPress: () => void }> = ({ item, onPress }) => (
    <TouchableOpacity 
      style={[styles.listItem, { backgroundColor: colors.surface }]} 
      onPress={onPress}
    >
      <View style={styles.listItemContent}>
        <View style={[styles.listItemImage, { backgroundColor: colors.gray300 }]}>
          <Text style={styles.placeholderText}>🎬</Text>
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
  );

  const GridItem: React.FC<{ item: CategoryItem; style: string; onPress: () => void }> = ({ item, style, onPress }) => {
    const itemWidth = style === 'compact' ? Dimensions.get('window').width / 3 - 16 : Dimensions.get('window').width / 2 - 16;

    return (
      <TouchableOpacity
        style={[styles.gridItem, { width: itemWidth, backgroundColor: colors.surface }]}
        onPress={onPress}
      >
        <View style={[styles.gridItemImage, style === 'compact' && styles.compactImage, { backgroundColor: colors.gray300 }]}>
          <Text style={styles.placeholderText}>{style === 'poster' ? '🎭' : '🎬'}</Text>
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
    );
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <LoadingSpinner size="large" color={categoryConfig?.color || colors.primary} />
        <CustomText style={styles.loadingText} fontSize={16}>
          Loading {categoryConfig?.displayName}...
        </CustomText>
      </View>
    );
  }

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
      {/* Header */}
      <View style={[styles.header, { backgroundColor: categoryConfig.color }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={styles.categoryIcon}>
            <Icon name={categoryConfig.icon as any} size={32} color="#FFFFFF" />
          </View>
          <View style={styles.categoryInfo}>
            <CustomText style={styles.categoryTitle} fontSize={24} fontWeight="bold">
              {categoryConfig.displayName}
            </CustomText>
            <CustomText style={styles.categoryDescription} fontSize={14}>
              {categoryConfig.description}
            </CustomText>
          </View>
        </View>
      </View>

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
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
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
});

export default CategoryScreen;