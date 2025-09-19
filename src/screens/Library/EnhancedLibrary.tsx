import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HomeStackParamList, LibraryStackParamList } from '../../@types/navigation';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';
import CustomText from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';

const { width: screenWidth } = Dimensions.get('window');

// Types
interface DownloadedVideo {
  id: string;
  name: string;
  thumbnail?: string;
  size: number;
  duration: string;
  path: string;
  downloadDate: string;
}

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

interface LibraryItem {
  id: string;
  type: 'download' | 'favorite';
  data: DownloadedVideo | FavoriteItem;
}

const EnhancedLibrary = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'downloads' | 'mylist'>('downloads');
  const [downloads, setDownloads] = useState<DownloadedVideo[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [totalDownloadSize, setTotalDownloadSize] = useState(0);
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size' | 'rating'>('date');
  const [filterGenre, setFilterGenre] = useState<string>('all');
  const [showSortMenu, setShowSortMenu] = useState(false);

  useEffect(() => {
    loadLibraryData();
  }, []);

  const loadLibraryData = async () => {
    setLoading(true);
    try {
      // Load downloaded videos
      const savedDownloads = await getDataJson('Downloads');
      if (savedDownloads) {
        setDownloads(savedDownloads);
        setTotalDownloadSize(savedDownloads.reduce((total, item) => total + item.size, 0));
      } else {
        // Mock data for demonstration
        const mockDownloads: DownloadedVideo[] = [
          {
            id: '1',
            name: 'Sample Video 1',
            thumbnail: '',
            size: 52428800, // 50MB
            duration: '2:30',
            path: '/mock/path/video1.mp4',
            downloadDate: new Date().toLocaleDateString(),
          },
          {
            id: '2',
            name: 'Sample Video 2',
            thumbnail: '',
            size: 104857600, // 100MB
            duration: '5:15',
            path: '/mock/path/video2.mp4',
            downloadDate: new Date().toLocaleDateString(),
          },
        ];
        setDownloads(mockDownloads);
        setTotalDownloadSize(mockDownloads.reduce((total, item) => total + item.size, 0));
      }

      // Load favorites
      const savedFavorites = await getDataJson('Favorites');
      if (savedFavorites) {
        setFavorites(savedFavorites);
      } else {
        // Mock data for demonstration
        const mockFavorites: FavoriteItem[] = [
          {
            id: 'fav1',
            title: 'Favorite Movie 1',
            thumbnailUrl: '',
            addedAt: Date.now() - 1000 * 60 * 60 * 24,
            genre: 'Action',
            rating: 4.5,
            duration: '2h 15m',
            category: 'movies',
            type: 'Movie',
          },
          {
            id: 'fav2',
            title: 'Favorite Series',
            thumbnailUrl: '',
            addedAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
            genre: 'Mystery',
            rating: 4.8,
            duration: '8 episodes',
            category: 'series',
            type: 'Series',
          },
        ];
        setFavorites(mockFavorites);
      }
    } catch (error) {
      console.log('Error loading library data:', error);
      // Fallback to mock data
      const mockDownloads: DownloadedVideo[] = [
        {
          id: '1',
          name: 'Sample Video 1',
          thumbnail: '',
          size: 52428800, // 50MB
          duration: '2:30',
          path: '/mock/path/video1.mp4',
          downloadDate: new Date().toLocaleDateString(),
        },
        {
          id: '2',
          name: 'Sample Video 2',
          thumbnail: '',
          size: 104857600, // 100MB
          duration: '5:15',
          path: '/mock/path/video2.mp4',
          downloadDate: new Date().toLocaleDateString(),
        },
      ];
      setDownloads(mockDownloads);
      setTotalDownloadSize(mockDownloads.reduce((total, item) => total + item.size, 0));

      const mockFavorites: FavoriteItem[] = [
        {
          id: 'fav1',
          title: 'Favorite Movie 1',
          thumbnailUrl: '',
          addedAt: Date.now() - 1000 * 60 * 60 * 24,
          genre: 'Action',
          rating: 4.5,
          duration: '2h 15m',
          category: 'movies',
          type: 'Movie',
        },
        {
          id: 'fav2',
          title: 'Favorite Series',
          thumbnailUrl: '',
          addedAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
          genre: 'Mystery',
          rating: 4.8,
          duration: '8 episodes',
          category: 'series',
          type: 'Series',
        },
      ];
      setFavorites(mockFavorites);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLibraryData();
    setRefreshing(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days}d ago`;
  };

  const toggleSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleDeleteSelected = () => {
    Alert.alert(
      'Delete Items',
      `Are you sure you want to delete ${selectedItems.length} item(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: confirmDelete },
      ]
    );
  };

  const confirmDelete = async () => {
    try {
      if (activeTab === 'downloads') {
        // Delete downloaded videos
        const updatedDownloads = downloads.filter(item => !selectedItems.includes(item.id));
        setDownloads(updatedDownloads);
        setTotalDownloadSize(updatedDownloads.reduce((total, item) => total + item.size, 0));
        await storeDataJson('Downloads', updatedDownloads);
      } else {
        // Delete favorites
        const updatedFavorites = favorites.filter(item => !selectedItems.includes(item.id));
        setFavorites(updatedFavorites);
        await storeDataJson('Favorites', updatedFavorites);
      }
      setSelectedItems([]);
      setIsSelectionMode(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete some items');
    }
  };

  const playVideo = (item: LibraryItem) => {
    if (item.type === 'download') {
      navigation.navigate('PlayDownloadedVideos' as any, {
        movie: (item.data as DownloadedVideo)
      });
    } else {
      navigation.navigate('PlayVideos' as any, {
        item: {
          title: (item.data as FavoriteItem).title,
          thumbnailUrl: (item.data as FavoriteItem).thumbnailUrl,
          duration: (item.data as FavoriteItem).duration,
          genre: (item.data as FavoriteItem).genre,
        }
      });
    }
  };

  const renderLibraryItem = ({ item, index }: { item: LibraryItem; index: number }) => (
    <AnimatedCard 
      style={styles.libraryItem} 
      animationType="slideUp" 
      delay={index * 50}
    >
      <TouchableOpacity
        onPress={() => {
          if (isSelectionMode) {
            toggleSelection(item.id);
          } else {
            playVideo(item);
          }
        }}
        onLongPress={() => {
          setIsSelectionMode(true);
          toggleSelection(item.id);
        }}
        style={styles.libraryItemContent}
      >
        {isSelectionMode && (
          <View style={styles.selectionIndicator}>
            <Icon 
              name={selectedItems.includes(item.id) ? ICONS.CHECK : ICONS.CIRCLE} 
              size={20} 
              color={selectedItems.includes(item.id) ? '#FF6B35' : '#666'} 
            />
          </View>
        )}
        
        <View style={styles.thumbnailContainer}>
          {(item.data as DownloadedVideo).thumbnail || (item.data as FavoriteItem).thumbnailUrl ? (
            <View style={styles.thumbnail}>
              <Text style={styles.thumbnailText}>🎬</Text>
            </View>
          ) : (
            <View style={styles.thumbnailPlaceholder}>
              <Text style={styles.thumbnailText}>
                {item.type === 'download' ? '📥' : '❤️'}
              </Text>
            </View>
          )}
          <View style={styles.playOverlay}>
            <Icon 
              name={item.type === 'download' ? ICONS.DOWNLOAD : ICONS.HEART} 
              size={16} 
              color="#FFFFFF" 
            />
          </View>
        </View>
        
        <View style={styles.itemInfo}>
          <CustomText style={styles.itemTitle} fontSize={14} fontWeight="bold" numberOfLines={2}>
            {item.type === 'download' 
              ? (item.data as DownloadedVideo).name 
              : (item.data as FavoriteItem).title}
          </CustomText>
          
          {item.type === 'download' ? (
            <>
              <CustomText style={styles.itemMeta} fontSize={12} color="#B0B0B0">
                {formatFileSize((item.data as DownloadedVideo).size)} • {(item.data as DownloadedVideo).downloadDate}
              </CustomText>
              <CustomText style={styles.itemDuration} fontSize={12} color="#F45303">
                {(item.data as DownloadedVideo).duration}
              </CustomText>
            </>
          ) : (
            <>
              <CustomText style={styles.itemMeta} fontSize={12} color="#B0B0B0">
                {(item.data as FavoriteItem).genre} • {(item.data as FavoriteItem).duration}
              </CustomText>
              <View style={styles.favoriteMeta}>
                {(item.data as FavoriteItem).rating && (
                  <View style={styles.ratingContainer}>
                    <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                    <CustomText style={styles.ratingText} fontSize={12} color="#B0B0B0">
                      {(item.data as FavoriteItem).rating}
                    </CustomText>
                  </View>
                )}
                <CustomText style={styles.addedTime} fontSize={12} color="#666">
                  Added {formatTime((item.data as FavoriteItem).addedAt)}
                </CustomText>
              </View>
            </>
          )}
        </View>
      </TouchableOpacity>
    </AnimatedCard>
  );

  const getSortedAndFilteredItems = (): LibraryItem[] => {
    let items: LibraryItem[] = [];

    if (activeTab === 'downloads') {
      items = downloads.map(download => ({
        id: download.id,
        type: 'download',
        data: download
      }));
    } else {
      items = favorites.map(favorite => ({
        id: favorite.id,
        type: 'favorite',
        data: favorite
      }));
    }

    // Filter by genre for favorites
    if (activeTab === 'mylist' && filterGenre !== 'all') {
      items = items.filter(item =>
        (item.data as FavoriteItem).genre === filterGenre
      );
    }

    // Sort items
    items.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.data as any).name?.localeCompare((b.data as any).name) ||
                 (a.data as any).title?.localeCompare((b.data as any).title);
        case 'size':
          if (activeTab === 'downloads') {
            return (b.data as DownloadedVideo).size - (a.data as DownloadedVideo).size;
          }
          return 0;
        case 'rating':
          if (activeTab === 'mylist') {
            return ((b.data as FavoriteItem).rating || 0) - ((a.data as FavoriteItem).rating || 0);
          }
          return 0;
        case 'date':
        default:
          if (activeTab === 'downloads') {
            return new Date((b.data as DownloadedVideo).downloadDate).getTime() -
                   new Date((a.data as DownloadedVideo).downloadDate).getTime();
          } else {
            return (b.data as FavoriteItem).addedAt - (a.data as FavoriteItem).addedAt;
          }
      }
    });

    return items;
  };

  const getLibraryItems = (): LibraryItem[] => {
    return getSortedAndFilteredItems();
  };

  const getAvailableGenres = (): string[] => {
    const genres = favorites.map(fav => fav.genre);
    return ['all', ...Array.from(new Set(genres))];
  };

  const libraryItems = getLibraryItems();

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        <View style={styles.header}>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            Library
          </CustomText>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <CustomText style={styles.loadingText} fontSize={14} color="#B0B0B0">
            Loading library...
          </CustomText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            Library
          </CustomText>
        </View>
        <View style={styles.headerActions}>
          {libraryItems.length > 0 && (
            <TouchableOpacity
              onPress={() => setIsSelectionMode(!isSelectionMode)}
              style={styles.selectButton}
            >
              <Icon
                name={isSelectionMode ? ICONS.X : ICONS.CHECK}
                size={20}
                color="#FF6B35"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* Storage Info for Downloads */}
      {activeTab === 'downloads' && downloads.length > 0 && (
        <AnimatedCard style={styles.storageCard} animationType="slideUp">
          <View style={styles.storageInfo}>
            <Icon name={ICONS.DOWNLOAD} size={24} color="#FF6B35" />
            <View style={styles.storageDetails}>
              <CustomText style={styles.storageText} fontSize={16} fontWeight="bold">
                {downloads.length} Downloads
              </CustomText>
              <CustomText style={styles.storageSizeText} fontSize={12} color="#B0B0B0">
                Total: {formatFileSize(totalDownloadSize)}
              </CustomText>
            </View>
          </View>
          {isSelectionMode && selectedItems.length > 0 && (
            <TouchableOpacity onPress={handleDeleteSelected} style={styles.deleteButton}>
              <Icon name={ICONS.TRASH} size={18} color="#FFFFFF" />
              <CustomText style={styles.deleteButtonText} fontSize={12} fontWeight="bold">
                Delete ({selectedItems.length})
              </CustomText>
            </TouchableOpacity>
          )}
        </AnimatedCard>
      )}
      
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'downloads' && styles.activeTab]}
          onPress={() => setActiveTab('downloads')}
        >
          <View style={styles.tabContent}>
            <Icon
              name={ICONS.DOWNLOAD}
              size={20}
              color={activeTab === 'downloads' ? '#FFFFFF' : '#B0B0B0'}
            />
            <CustomText
              style={[styles.tabText, activeTab === 'downloads' && styles.activeTabText]}
              fontSize={16}
              fontWeight="600"
            >
              Downloads
            </CustomText>
          </View>
          {activeTab === 'downloads' && (
            <View style={styles.tabIndicator} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'mylist' && styles.activeTab]}
          onPress={() => setActiveTab('mylist')}
        >
          <View style={styles.tabContent}>
            <Icon
              name={ICONS.HEART}
              size={20}
              color={activeTab === 'mylist' ? '#FFFFFF' : '#B0B0B0'}
            />
            <CustomText
              style={[styles.tabText, activeTab === 'mylist' && styles.activeTabText]}
              fontSize={16}
              fontWeight="600"
            >
              My List
            </CustomText>
          </View>
          {activeTab === 'mylist' && (
            <View style={styles.tabIndicator} />
          )}
        </TouchableOpacity>
      </View>

      {/* Sort and Filter Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setShowSortMenu(!showSortMenu)}
          >
            <Icon name={ICONS.SORT} size={16} color="#FFFFFF" />
            <CustomText style={styles.controlText} fontSize={14} color="#FFFFFF">
              Sort: {sortBy === 'date' ? 'Date' : sortBy === 'name' ? 'Name' : sortBy === 'size' ? 'Size' : 'Rating'}
            </CustomText>
            <Icon name={showSortMenu ? ICONS.CHEVRON_UP : ICONS.CHEVRON_DOWN} size={16} color="#FFFFFF" />
          </TouchableOpacity>

          {activeTab === 'mylist' && (
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => {
                const genres = getAvailableGenres();
                const currentIndex = genres.indexOf(filterGenre);
                const nextIndex = (currentIndex + 1) % genres.length;
                setFilterGenre(genres[nextIndex]);
              }}
            >
              <Icon name={ICONS.FILTER} size={16} color="#FFFFFF" />
              <CustomText style={styles.controlText} fontSize={14} color="#FFFFFF">
                Genre: {filterGenre === 'all' ? 'All' : filterGenre}
              </CustomText>
            </TouchableOpacity>
          )}
        </View>

        {/* Sort Menu */}
        {showSortMenu && (
          <View style={styles.sortMenu}>
            <TouchableOpacity
              style={[styles.sortOption, sortBy === 'date' && styles.activeSortOption]}
              onPress={() => {
                setSortBy('date');
                setShowSortMenu(false);
              }}
            >
              <CustomText style={[styles.sortOptionText, sortBy === 'date' && styles.activeSortOptionText]} fontSize={14}>
                Date Added
              </CustomText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortOption, sortBy === 'name' && styles.activeSortOption]}
              onPress={() => {
                setSortBy('name');
                setShowSortMenu(false);
              }}
            >
              <CustomText style={[styles.sortOptionText, sortBy === 'name' && styles.activeSortOptionText]} fontSize={14}>
                Name
              </CustomText>
            </TouchableOpacity>
            {activeTab === 'downloads' && (
              <TouchableOpacity
                style={[styles.sortOption, sortBy === 'size' && styles.activeSortOption]}
                onPress={() => {
                  setSortBy('size');
                  setShowSortMenu(false);
                }}
              >
                <CustomText style={[styles.sortOptionText, sortBy === 'size' && styles.activeSortOptionText]} fontSize={14}>
                  File Size
                </CustomText>
              </TouchableOpacity>
            )}
            {activeTab === 'mylist' && (
              <TouchableOpacity
                style={[styles.sortOption, sortBy === 'rating' && styles.activeSortOption]}
                onPress={() => {
                  setSortBy('rating');
                  setShowSortMenu(false);
                }}
              >
                <CustomText style={[styles.sortOptionText, sortBy === 'rating' && styles.activeSortOptionText]} fontSize={14}>
                  Rating
                </CustomText>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
      
      {/* Library Content */}
      {libraryItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon 
            name={activeTab === 'downloads' ? ICONS.DOWNLOAD : ICONS.HEART} 
            size={48} 
            color="#666" 
          />
          <CustomText style={styles.emptyTitle} fontSize={18} fontWeight="600">
            No {activeTab === 'downloads' ? 'Downloads' : 'Favorites'} Yet
          </CustomText>
          <CustomText style={styles.emptyMessage} fontSize={14} color="#999">
            {activeTab === 'downloads' 
              ? 'Downloaded videos will appear here for offline viewing' 
              : 'Add videos to your list to watch them later'}
          </CustomText>
        </View>
      ) : (
        <FlatList
          data={libraryItems}
          keyExtractor={(item) => item.id}
          renderItem={renderLibraryItem}
          contentContainerStyle={styles.libraryList}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B35" />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  headerTitle: {
    color: '#FFFFFF',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
  },
  storageCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storageDetails: {
    marginLeft: 12,
  },
  storageText: {
    color: '#FFFFFF',
  },
  storageSizeText: {
    marginTop: 2,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    marginLeft: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    position: 'relative',
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activeTab: {
    // No background needed, using indicator instead
  },
  tabText: {
    color: '#B0B0B0',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    width: '60%',
    height: 3,
    backgroundColor: '#FF6B35',
    borderRadius: 2,
  },
  controlsContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 8,
  },
  controlText: {
    flex: 1,
  },
  sortMenu: {
    backgroundColor: '#333',
    borderRadius: 8,
    marginTop: 8,
    padding: 4,
  },
  sortOption: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  activeSortOption: {
    backgroundColor: '#FF6B35',
  },
  sortOptionText: {
    color: '#B0B0B0',
  },
  activeSortOptionText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  libraryList: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  libraryItem: {
    marginBottom: 12,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  libraryItemContent: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  selectionIndicator: {
    marginRight: 12,
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: 12,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#444',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailText: {
    fontSize: 24,
  },
  playOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 4,
    padding: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  itemMeta: {
    marginBottom: 4,
  },
  itemDuration: {
    color: '#F45303',
  },
  favoriteMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    marginLeft: 2,
  },
  addedTime: {
    marginTop: 2,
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
});

export default EnhancedLibrary;