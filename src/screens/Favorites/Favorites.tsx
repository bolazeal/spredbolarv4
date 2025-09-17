import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  RefreshControl,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';

interface FavoriteItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  addedAt: number;
  genre: string;
  rating?: number;
  duration: string;
  category: 'movies' | 'series' | 'documentaries' | 'all';
  type: string;
}

const Favorites = () => {
  const navigation = useNavigation();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'movies' | 'series' | 'documentaries'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    loadFavorites();
    generateMockFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await getDataJson('Favorites');
      if (saved) {
        setFavorites(saved);
      }
    } catch (error) {
      console.log('Error loading favorites:', error);
    }
  };

  const generateMockFavorites = () => {
    const mockFavorites: FavoriteItem[] = [
      {
        id: '1',
        title: 'Action Hero Returns',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24,
        genre: 'Action',
        rating: 4.5,
        duration: '2h 15m',
        category: 'movies',
        type: 'Movie',
      },
      {
        id: '2',
        title: 'Mystery Series S1',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
        genre: 'Mystery',
        rating: 4.8,
        duration: '8 episodes',
        category: 'series',
        type: 'Series',
      },
      {
        id: '3',
        title: 'Nature Documentary',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
        genre: 'Documentary',
        rating: 4.6,
        duration: '1h 45m',
        category: 'documentaries',
        type: 'Documentary',
      },
      {
        id: '4',
        title: 'Comedy Special',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
        genre: 'Comedy',
        rating: 4.3,
        duration: '1h 30m',
        category: 'movies',
        type: 'Movie',
      },
      {
        id: '5',
        title: 'Sci-Fi Epic Series',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
        genre: 'Sci-Fi',
        rating: 4.7,
        duration: '12 episodes',
        category: 'series',
        type: 'Series',
      },
      {
        id: '6',
        title: 'History of Cinema',
        thumbnailUrl: '',
        addedAt: Date.now() - 1000 * 60 * 60 * 24 * 6,
        genre: 'Documentary',
        rating: 4.4,
        duration: '2h 30m',
        category: 'documentaries',
        type: 'Documentary',
      },
    ];

    setFavorites(mockFavorites);
    storeDataJson('Favorites', mockFavorites);
  };

  const removeFavorite = async (id: string) => {
    Alert.alert(
      'Remove from Favorites',
      'Are you sure you want to remove this from your favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: async () => {
          const updated = favorites.filter(item => item.id !== id);
          setFavorites(updated);
          await storeDataJson('Favorites', updated);
        }},
      ]
    );
  };

  const clearAllFavorites = () => {
    Alert.alert(
      'Clear All Favorites',
      'Are you sure you want to remove all favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: async () => {
          setFavorites([]);
          await storeDataJson('Favorites', []);
        }},
      ]
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days}d ago`;
  };

  const getFilteredFavorites = () => {
    if (activeCategory === 'all') {
      return favorites;
    }
    return favorites.filter(item => item.category === activeCategory);
  };

  const filteredFavorites = getFilteredFavorites();
  const categories = [
    { id: 'all', label: 'All', count: favorites.length },
    { id: 'movies', label: 'Movies', count: favorites.filter(f => f.category === 'movies').length },
    { id: 'series', label: 'Series', count: favorites.filter(f => f.category === 'series').length },
    { id: 'documentaries', label: 'Docs', count: favorites.filter(f => f.category === 'documentaries').length },
  ];

  const renderGridItem = ({ item, index }: { item: FavoriteItem; index: number }) => (
    <AnimatedCard
      style={styles.gridItem}
      animationType="scale"
      delay={index * 50}
    >
      <TouchableOpacity
        style={styles.gridItemContent}
        onPress={() => {
          navigation.navigate('PlayVideos' as any, {
            item: {
              title: item.title,
              thumbnailUrl: item.thumbnailUrl,
              duration: item.duration,
              genre: item.genre,
            },
          });
        }}
      >
        <View style={styles.gridThumbnail}>
          <CustomText style={styles.gridThumbnailText} fontSize={24}>
            {item.category === 'movies' ? '🎬' : item.category === 'series' ? '📺' : '📖'}
          </CustomText>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => removeFavorite(item.id)}
          >
            <Icon name={ICONS.HEART} size={16} color="#F45303" />
          </TouchableOpacity>
        </View>
        <View style={styles.gridItemInfo}>
          <CustomText style={styles.gridItemTitle} fontSize={12} fontWeight="600" numberOfLines={2}>
            {item.title}
          </CustomText>
          <CustomText style={styles.gridItemGenre} fontSize={10} color="#F45303">
            {item.genre}
          </CustomText>
          {item.rating && (
            <View style={styles.gridRating}>
              <Icon name={ICONS.STAR} size={10} color="#FFD700" />
              <CustomText style={styles.gridRatingText} fontSize={10} color="#B0B0B0">
                {item.rating}
              </CustomText>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </AnimatedCard>
  );

  const renderListItem = ({ item, index }: { item: FavoriteItem; index: number }) => (
    <AnimatedCard
      style={styles.listItem}
      animationType="slideUp"
      delay={index * 50}
    >
      <TouchableOpacity
        style={styles.listItemContent}
        onPress={() => {
          navigation.navigate('PlayVideos' as any, {
            item: {
              title: item.title,
              thumbnailUrl: item.thumbnailUrl,
              duration: item.duration,
              genre: item.genre,
            },
          });
        }}
      >
        <View style={styles.listThumbnail}>
          <CustomText style={styles.listThumbnailText} fontSize={32}>
            {item.category === 'movies' ? '🎬' : item.category === 'series' ? '📺' : '📖'}
          </CustomText>
        </View>
        
        <View style={styles.listItemInfo}>
          <CustomText style={styles.listItemTitle} fontSize={16} fontWeight="600" numberOfLines={1}>
            {item.title}
          </CustomText>
          <View style={styles.listItemMeta}>
            <CustomText style={styles.listItemGenre} fontSize={12} color="#F45303">
              {item.genre}
            </CustomText>
            <CustomText style={styles.listItemDuration} fontSize={12} color="#B0B0B0">
              {item.duration}
            </CustomText>
          </View>
          <View style={styles.listItemStats}>
            {item.rating && (
              <View style={styles.listRating}>
                <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                <CustomText style={styles.listRatingText} fontSize={11} color="#B0B0B0">
                  {item.rating}
                </CustomText>
              </View>
            )}
            <CustomText style={styles.addedTime} fontSize={11} color="#666">
              Added {formatTime(item.addedAt)}
            </CustomText>
          </View>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFavorite(item.id)}
        >
          <Icon name={ICONS.HEART} size={20} color="#F45303" />
        </TouchableOpacity>
      </TouchableOpacity>
    </AnimatedCard>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
          My Favorites
        </CustomText>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.viewModeButton}
            onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            <Icon name={viewMode === 'grid' ? ICONS.LIST : ICONS.GRID} size={20} color="#F45303" />
          </TouchableOpacity>
          <TouchableOpacity onPress={clearAllFavorites} style={styles.clearButton}>
            <Icon name={ICONS.TRASH} size={20} color="#FF4444" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[styles.categoryChip, activeCategory === category.id && styles.activeCategoryChip]}
              onPress={() => setActiveCategory(category.id as any)}
            >
              <CustomText
                style={[styles.categoryText, activeCategory === category.id && styles.activeCategoryText]}
                fontSize={14}
                fontWeight="600"
              >
                {category.label} ({category.count})
              </CustomText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {filteredFavorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name={ICONS.HEART} size={48} color="#666" />
          <CustomText style={styles.emptyTitle} fontSize={18} fontWeight="600">
            No Favorites Yet
          </CustomText>
          <CustomText style={styles.emptyMessage} fontSize={14} color="#999">
            {activeCategory === 'all' 
              ? 'Start adding content to your favorites'
              : `No ${activeCategory} in your favorites yet`
            }
          </CustomText>
        </View>
      ) : (
        <FlatList
          data={filteredFavorites}
          renderItem={viewMode === 'grid' ? renderGridItem : renderListItem}
          keyExtractor={(item) => item.id}
          numColumns={viewMode === 'grid' ? 2 : 1}
          key={viewMode} // Force re-render when view mode changes
          contentContainerStyle={styles.listContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F45303" />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  viewModeButton: {
    padding: 8,
  },
  clearButton: {
    padding: 8,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  categoriesList: {
    gap: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeCategoryChip: {
    backgroundColor: '#F45303',
    borderColor: '#F45303',
  },
  categoryText: {
    color: '#B0B0B0',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    textAlign: 'center',
    lineHeight: 20,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  // Grid styles
  gridItem: {
    flex: 1,
    margin: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  gridItemContent: {
    padding: 12,
  },
  gridThumbnail: {
    aspectRatio: 2/3,
    backgroundColor: '#111',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  gridThumbnailText: {
    opacity: 0.7,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    padding: 4,
  },
  gridItemInfo: {
    alignItems: 'center',
  },
  gridItemTitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 16,
  },
  gridItemGenre: {
    fontWeight: '600',
    marginBottom: 4,
  },
  gridRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  gridRatingText: {},
  // List styles
  listItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 12,
  },
  listItemContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  listThumbnail: {
    width: 60,
    height: 90,
    borderRadius: 8,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  listThumbnailText: {
    opacity: 0.7,
  },
  listItemInfo: {
    flex: 1,
  },
  listItemTitle: {
    color: '#FFFFFF',
    marginBottom: 8,
  },
  listItemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  listItemGenre: {
    fontWeight: '600',
  },
  listItemDuration: {},
  listItemStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  listRatingText: {},
  addedTime: {},
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
});

export default Favorites;