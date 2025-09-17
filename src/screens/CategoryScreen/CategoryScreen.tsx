import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../@types/navigation';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { CustomText } from '../../components/CustomText/CustomText';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import CategoryService from '../../services/CategoryService';
import { useTheme } from '../../theme';

// Category configurations (same as enhanced version)
const CATEGORY_CONFIGS: Record<string, any> = {
  ORIGINAL: { id: 'ORIGINAL', displayName: 'Original Content', color: '#F45303' },
  MOVIES: { id: 'MOVIES', displayName: 'Movies', color: '#2196F3' },
  SERIES: { id: 'SERIES', displayName: 'TV Series', color: '#9C27B0' },
  SKIT: { id: 'SKIT', displayName: 'Comedy Skits', color: '#FF9800' },
  DRAMA: { id: 'DRAMA', displayName: 'Drama', color: '#E91E63' },
  DOCUMENTARY: { id: 'DOCUMENTARY', displayName: 'Documentaries', color: '#4CAF50' },
  SERMON: { id: 'SERMON', displayName: 'Sermons', color: '#795548' },
  COMEDY: { id: 'COMEDY', displayName: 'Comedy', color: '#FF5722' },
  ACTION: { id: 'ACTION', displayName: 'Action', color: '#F44336' },
  ROMANCE: { id: 'ROMANCE', displayName: 'Romance', color: '#E91E63' },
  HORROR: { id: 'HORROR', displayName: 'Horror', color: '#9C27B0' },
  ANIMATION: { id: 'ANIMATION', displayName: 'Animation', color: '#3F51B5' },
};

// Define types
type CategoryScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'CategoryScreen'>;
type CategoryScreenRouteProp = RouteProp<HomeStackParamList, 'CategoryScreen'>;

// Define item type (matches CategoryService interface)
interface CategoryItem {
  id: string;
  title: string;
  name?: string;
  thumbnailUrl?: string;
  description?: string;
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

const CategoryScreen = () => {
  const navigation = useNavigation<CategoryScreenNavigationProp>();
  const route = useRoute<CategoryScreenRouteProp>();
  const { colors } = useTheme();

  // Extract params - support both categoryId and title/data patterns
  const { categoryId, title = 'Category', data = [] } = route.params || {};
  const categoryConfig = categoryId ? CATEGORY_CONFIGS[categoryId] : null;

  const [items, setItems] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryId) {
      // Load data from API using categoryId
      loadCategoryData();
    } else if (data && data.length > 0) {
      // Use provided data
      setItems(data);
      setLoading(false);
    } else {
      setError('No category data available');
      setLoading(false);
    }
  }, [categoryId, data]);

  const loadCategoryData = async () => {
    try {
      setLoading(true);
      setError(null);

      const categoryService = CategoryService.getInstance();
      const response = await categoryService.getCategoryContent(categoryId!);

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
    if (categoryId) {
      await loadCategoryData();
    }
    setRefreshing(false);
  };

  const handleItemPress = (item: CategoryItem) => {
    navigation.navigate('PlayVideos' as any, { item });
  };

  const renderItem = React.useCallback(({ item }: { item: CategoryItem }) => (
    <TouchableOpacity
      style={[styles.itemContainer, { backgroundColor: colors.surface }]}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.8}
    >
      <View style={[styles.thumbnailContainer, { backgroundColor: `${categoryConfig?.color || colors.primary}20` }]}>
        <Icon name={ICONS.PLAY_CIRCLE} size={32} color={categoryConfig?.color || colors.primary} />
      </View>
      <CustomText style={styles.itemTitle} fontSize={12} fontWeight="600" numberOfLines={2}>
        {item.title || item.name || 'Untitled'}
      </CustomText>
      {item.views && (
        <CustomText style={styles.itemMeta} fontSize={10} color={colors.textMuted}>
          {formatNumber(item.views)} views
        </CustomText>
      )}
    </TouchableOpacity>
  ), [navigation, colors, categoryConfig]);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const keyExtractor = React.useCallback((item: CategoryItem, index: number) => {
    return item.id ? item.id.toString() : `item_${index}`;
  }, []);

  const renderEmpty = React.useCallback(() => (
    <View style={styles.emptyContainer}>
      <CustomText style={styles.emptyText} fontSize={16} color={colors.textMuted}>
        No content available in this category
      </CustomText>
    </View>
  ), [colors]);

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: categoryConfig?.color || colors.primary }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            {categoryConfig?.displayName || title}
          </CustomText>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.loadingContainer}>
          <LoadingSpinner size="large" color={categoryConfig?.color || colors.primary} />
          <CustomText style={styles.loadingText} fontSize={16}>
            Loading {categoryConfig?.displayName || title}...
          </CustomText>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: categoryConfig?.color || colors.primary }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            {categoryConfig?.displayName || title}
          </CustomText>
          <View style={styles.headerSpacer} />
        </View>
        <ErrorState
          title="Error Loading Content"
          message={error}
          onRetry={categoryId ? loadCategoryData : undefined}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={categoryConfig?.color || colors.primary} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: categoryConfig?.color || colors.primary }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
          {categoryConfig?.displayName || title}
        </CustomText>
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={3}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
        columnWrapperStyle={styles.columnWrapper}
        refreshControl={
          categoryId ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={categoryConfig?.color || colors.primary}
              colors={[categoryConfig?.color || colors.primary]}
            />
          ) : undefined
        }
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSpacer: {
    width: 32,
  },
  contentContainer: {
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  itemContainer: {
    flex: 1,
    margin: 4,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  thumbnailContainer: {
    aspectRatio: 2/3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    padding: 8,
    textAlign: 'center',
    minHeight: 32,
  },
  itemMeta: {
    color: '#999',
    fontSize: 10,
    textAlign: 'center',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 16,
  },
});

export default CategoryScreen;