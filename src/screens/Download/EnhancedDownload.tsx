import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Image,
  View,
  StatusBar,
  FlatList,
  Alert,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useIsFocused } from '@react-navigation/native';

const EnhancedDownload = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [videoList, setVideoList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [totalSize, setTotalSize] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  const [filterType, setFilterType] = useState('all');
  const [downloadProgress, setDownloadProgress] = useState({});
  const [activeDownloads, setActiveDownloads] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'

  useEffect(() => {
    if (isFocused) {
      fetchVideoList();
    }
  }, [isFocused]);

  const generateThumbnail = async (videoPath) => {
    return null;
  };

  const fetchVideoList = async () => {
    setLoading(true);
    try {
      // Mock data for demonstration
      const mockFiles = [
        {
          id: '1',
          name: 'Action Movie 2024.mp4',
          thumbnail: '',
          size: 1024 * 1024 * 500, // 500MB
          duration: '02:15:30',
          path: '/storage/downloads/action_movie.mp4',
          downloadDate: new Date().toLocaleDateString(),
          quality: 'HD',
          type: 'movie',
          progress: 100,
          isDownloading: false,
          downloadSpeed: '0 MB/s',
          timeRemaining: '0s',
        },
        {
          id: '2',
          name: 'Comedy Series S01E01.mp4',
          thumbnail: '',
          size: 1024 * 1024 * 300, // 300MB
          duration: '00:45:20',
          path: '/storage/downloads/comedy_series.mp4',
          downloadDate: new Date().toLocaleDateString(),
          quality: 'HD',
          type: 'series',
          progress: 100,
          isDownloading: false,
          downloadSpeed: '0 MB/s',
          timeRemaining: '0s',
        }
      ];
      
      const totalFileSize = mockFiles.reduce((sum, file) => sum + file.size, 0);
      setVideoList(mockFiles);
      setTotalSize(totalFileSize);
    } catch (error) {
      setVideoList([]);
      setTotalSize(0);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchVideoList();
    setRefreshing(false);
  };

  const handleDeleteSelected = () => {
    Alert.alert(
      'Delete Downloads',
      `Are you sure you want to delete ${selectedItems.length} item(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: confirmDelete },
      ]
    );
  };
  
  const confirmDelete = async () => {
    try {
      // Mock delete - remove from list
      const updatedList = videoList.filter(item => !selectedItems.includes(item.id));
      setVideoList(updatedList);
      setSelectedItems([]);
      setIsSelectionMode(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete some files');
    }
  };
  
  const toggleSelection = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const truncateText = (text, maxLength = 25) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const getSortedAndFilteredVideos = () => {
    let filtered = videoList;
    
    if (filterType !== 'all') {
      filtered = videoList.filter(item => item.type === filterType);
    }
    
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'size':
          return b.size - a.size;
        case 'date':
        default:
          return new Date(b.downloadDate).getTime() - new Date(a.downloadDate).getTime();
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Downloads</Text>
        </View>
        <View style={styles.headerRight}>
          {videoList.length > 0 && (
            <TouchableOpacity 
              onPress={() => setIsSelectionMode(!isSelectionMode)}
              style={styles.selectButton}
            >
              <Icon name={ICONS.CHECKLIST} size={20} color="#FF6B35" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* Storage Info */}
      {videoList.length > 0 && (
        <View style={styles.storageCard}>
          <View style={styles.storageInfo}>
            <Icon name={ICONS.STORAGE} size={24} color="#FF6B35" />
            <View style={styles.storageDetails}>
              <Text style={styles.storageText}>
                {videoList.length} Downloads
              </Text>
              <Text style={styles.storageSizeText}>
                Total: {formatFileSize(totalSize)}
              </Text>
            </View>
          </View>
          {isSelectionMode && selectedItems.length > 0 && (
            <TouchableOpacity onPress={handleDeleteSelected} style={styles.deleteButton}>
              <Icon name={ICONS.DELETE} size={18} color="#FFFFFF" />
              <Text style={styles.deleteButtonText}>
                Delete ({selectedItems.length})
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      
      {/* Loading State */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <Text style={styles.loadingText}>Loading downloads...</Text>
        </View>
      ) : videoList.length === 0 ? (
        /* Empty State */
        <View style={styles.emptyState}>
          <Icon name={ICONS.FILE_DOWNLOAD} size={64} color="#666" />
          <Text style={styles.emptyTitle}>No Downloads Yet</Text>
          <Text style={styles.emptyText}>Downloaded videos will appear here for offline viewing</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => navigation.goBack()}>
            <Icon name={ICONS.EXPLORE} size={16} color="#FFFFFF" />
            <Text style={styles.browseButtonText}>Browse Content</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Enhanced Controls */}
          <View style={styles.controlsContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersRow}>
              <TouchableOpacity 
                style={[styles.filterButton, filterType === 'all' && styles.activeFilter]}
                onPress={() => setFilterType('all')}
              >
                <Text style={[styles.filterText, filterType === 'all' && styles.activeFilterText]}>All</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, filterType === 'movie' && styles.activeFilter]}
                onPress={() => setFilterType('movie')}
              >
                <Text style={[styles.filterText, filterType === 'movie' && styles.activeFilterText]}>Movies</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, filterType === 'series' && styles.activeFilter]}
                onPress={() => setFilterType('series')}
              >
                <Text style={[styles.filterText, filterType === 'series' && styles.activeFilterText]}>Series</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, activeDownloads.length > 0 && styles.activeFilter]}
                onPress={() => setFilterType('downloading')}
              >
                <Icon name={ICONS.DOWNLOAD} size={12} color={activeDownloads.length > 0 ? '#fff' : '#999'} />
                <Text style={[styles.filterText, activeDownloads.length > 0 && styles.activeFilterText]}>Active</Text>
              </TouchableOpacity>
            </ScrollView>
            
            <View style={styles.viewControls}>
              <TouchableOpacity 
                style={[styles.viewButton, viewMode === 'list' && styles.activeViewButton]}
                onPress={() => setViewMode('list')}
              >
                <Icon name={ICONS.LIST} size={18} color={viewMode === 'list' ? '#FF6B35' : '#666'} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.viewButton, viewMode === 'grid' && styles.activeViewButton]}
                onPress={() => setViewMode('grid')}
              >
                <Icon name={ICONS.GRID_VIEW} size={18} color={viewMode === 'grid' ? '#FF6B35' : '#666'} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.sortButton} onPress={() => {
                const nextSort = sortBy === 'date' ? 'name' : sortBy === 'name' ? 'size' : 'date';
                setSortBy(nextSort);
              }}>
                <Icon name={ICONS.SORT} size={18} color="#FF6B35" />
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Downloads List/Grid */}
          <FlatList
            data={getSortedAndFilteredVideos()}
            keyExtractor={(item) => item.id}
            numColumns={viewMode === 'grid' ? 2 : 1}
            key={viewMode} // Force re-render when view mode changes
            renderItem={({ item, index }) => (
              viewMode === 'grid' ? (
                <View style={styles.gridItem}>
                  <TouchableOpacity
                    onPress={() => {
                      if (isSelectionMode) {
                        toggleSelection(item.id);
                      } else {
                        navigation.navigate('PlayDownloadedVideos', { movie: item });
                      }
                    }}
                    onLongPress={() => {
                      setIsSelectionMode(true);
                      toggleSelection(item.id);
                    }}
                    style={styles.gridItemContent}
                  >
                    {isSelectionMode && (
                      <View style={styles.gridSelectionIndicator}>
                        <Icon 
                          name={selectedItems.includes(item.id) ? ICONS.CHECK_CIRCLE : ICONS.CIRCLE} 
                          size={20} 
                          color={selectedItems.includes(item.id) ? '#FF6B35' : '#666'} 
                        />
                      </View>
                    )}
                    
                    <View style={styles.gridThumbnailContainer}>
                      {item.thumbnail ? (
                        <Image
                        source={{
                          uri: item.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                        }}
                        style={styles.gridThumbnail}
                      />
                      ) : (
                        <View style={styles.gridThumbnailPlaceholder}>
                          <Icon name={ICONS.PLAY} size={32} color="#FF6B35" />
                        </View>
                      )}
                      <View style={styles.gridPlayOverlay}>
                        <Icon name={ICONS.FILE_DOWNLOAD} size={14} color="#FFFFFF" />
                      </View>
                      <View style={styles.gridDurationBadge}>
                        <Text style={styles.gridDurationText}>{item.duration}</Text>
                      </View>
                      {item.isDownloading && (
                        <View style={styles.progressOverlay}>
                          <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
                          </View>
                          <Text style={styles.progressText}>{item.progress}%</Text>
                        </View>
                      )}
                    </View>
                    
                    <View style={styles.gridInfo}>
                      <Text style={styles.gridTitle} numberOfLines={2}>
                        {truncateText(item.name, 20)}
                      </Text>
                      <Text style={styles.gridSize}>{formatFileSize(item.size)}</Text>
                      <View style={styles.gridBadges}>
                        <View style={styles.gridQualityBadge}>
                          <Text style={styles.gridQualityText}>{item.quality}</Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.downloadItem}>
                  <TouchableOpacity
                    onPress={() => {
                      if (isSelectionMode) {
                        toggleSelection(item.id);
                      } else {
                        navigation.navigate('PlayDownloadedVideos', { movie: item });
                      }
                    }}
                    onLongPress={() => {
                      setIsSelectionMode(true);
                      toggleSelection(item.id);
                    }}
                    style={styles.downloadItemContent}
                  >
                    {isSelectionMode && (
                      <View style={styles.selectionIndicator}>
                        <Icon 
                          name={selectedItems.includes(item.id) ? ICONS.CHECK_CIRCLE : ICONS.CIRCLE} 
                          size={20} 
                          color={selectedItems.includes(item.id) ? '#FF6B35' : '#666'} 
                        />
                      </View>
                    )}
                    
                    <View style={styles.thumbnailContainer}>
                      {item.thumbnail ? (
                        <Image
                          source={{
                            uri: item.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                          }}
                          style={styles.thumbnail}
                        />
                      ) : (
                        <View style={styles.thumbnailPlaceholder}>
                          <Icon name={ICONS.PLAY} size={24} color="#FF6B35" />
                        </View>
                      )}
                      <View style={styles.playOverlay}>
                        <Icon name={item.isDownloading ? ICONS.DOWNLOAD : ICONS.FILE_DOWNLOAD} size={16} color="#FFFFFF" />
                      </View>
                      <View style={styles.durationBadge}>
                        <Text style={styles.durationText}>{item.duration}</Text>
                      </View>
                      {item.isDownloading && (
                        <View style={styles.downloadProgressOverlay}>
                          <View style={styles.circularProgress}>
                            <Text style={styles.progressPercentage}>{item.progress}%</Text>
                          </View>
                        </View>
                      )}
                    </View>
                    
                    <View style={styles.downloadInfo}>
                      <Text style={styles.downloadTitle} numberOfLines={2}>
                        {truncateText(item.name, 30)}
                      </Text>
                      <View style={styles.downloadMetaRow}>
                        <Text style={styles.downloadSize}>
                          {formatFileSize(item.size)}
                        </Text>
                        <Text style={styles.downloadDate}>{item.downloadDate}</Text>
                      </View>
                      {item.isDownloading ? (
                        <View style={styles.downloadingInfo}>
                          <View style={styles.progressBarContainer}>
                            <View style={styles.progressBarTrack}>
                              <View style={[styles.progressBarFill, { width: `${item.progress}%` }]} />
                            </View>
                            <Text style={styles.downloadSpeed}>{item.downloadSpeed}</Text>
                          </View>
                          <Text style={styles.timeRemaining}>ETA: {item.timeRemaining}</Text>
                        </View>
                      ) : (
                        <View style={styles.downloadMeta}>
                          <View style={styles.statusBadge}>
                            <Icon name={ICONS.CHECK} size={10} color="#FFFFFF" />
                            <Text style={styles.statusText}>Downloaded</Text>
                          </View>
                          <View style={styles.qualityBadge}>
                            <Text style={styles.qualityText}>{item.quality}</Text>
                          </View>
                        </View>
                      )}
                    </View>
                    
                    <TouchableOpacity style={styles.moreButton}>
                      <Icon name={ICONS.MORE_VERTICAL} size={20} color="#999" />
                    </TouchableOpacity>
                  </TouchableOpacity>
                </View>
              )
            )}
            contentContainerStyle={styles.downloadsList}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#FF6B35']}
                tintColor="#FF6B35"
              />
            }
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#111',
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    borderRadius: 20,
  },
  storageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#111',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 53, 0.3)',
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
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  storageSizeText: {
    color: '#B0B0B0',
    fontSize: 12,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF4444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 6,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#B0B0B0',
    fontSize: 14,
    marginTop: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filtersRow: {
    flex: 1,
    marginRight: 12,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#333',
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: '#FF6B35',
  },
  filterText: {
    color: '#999',
    fontSize: 12,
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  sortText: {
    color: '#FF6B35',
    fontSize: 12,
    fontWeight: '600',
  },
  downloadsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  downloadItem: {
    backgroundColor: '#111',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  downloadItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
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
    height: 60,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  thumbnailPlaceholder: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255, 107, 53, 0.9)',
    borderRadius: 10,
    padding: 4,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  downloadInfo: {
    flex: 1,
  },
  downloadTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    lineHeight: 18,
  },
  downloadMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  downloadSize: {
    fontSize: 12,
    color: '#B0B0B0',
  },
  downloadDate: {
    fontSize: 12,
    color: '#B0B0B0',
  },
  downloadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  qualityBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
  },
  qualityText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  moreButton: {
    padding: 8,
  },
  viewControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  activeViewButton: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
  },
  gridItem: {
    flex: 1,
    margin: 6,
    backgroundColor: '#111',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  gridItemContent: {
    padding: 8,
  },
  gridSelectionIndicator: {
    position: 'absolute',
    top: 8,
    left: 8,
    zIndex: 10,
  },
  gridThumbnailContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  gridThumbnail: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  gridThumbnailPlaceholder: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridPlayOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255, 107, 53, 0.9)',
    borderRadius: 8,
    padding: 4,
  },
  gridDurationBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  gridDurationText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '600',
  },
  gridInfo: {
    alignItems: 'center',
  },
  gridTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  gridSize: {
    fontSize: 10,
    color: '#B0B0B0',
    marginBottom: 6,
  },
  gridBadges: {
    flexDirection: 'row',
    gap: 4,
  },
  gridQualityBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 6,
  },
  gridQualityText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
  },
  progressOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 4,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 3,
    backgroundColor: '#333',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B35',
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '600',
  },
  downloadProgressOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularProgress: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  progressPercentage: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  downloadingInfo: {
    marginTop: 4,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressBarTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    overflow: 'hidden',
    marginRight: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FF6B35',
  },
  downloadSpeed: {
    fontSize: 10,
    color: '#FF6B35',
    fontWeight: '600',
    minWidth: 50,
  },
  timeRemaining: {
    fontSize: 10,
    color: '#999',
  },
});

export default EnhancedDownload;