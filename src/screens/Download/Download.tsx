import {
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  View,
  StatusBar,
  FlatList,
  Alert,
  Dimensions,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import { EmptyState } from '../../components/ErrorState';
import { AlertModal, useAlertModal } from '../../components/AlertModal/AlertModal';
import { truncateText } from '../../helpers/utils';
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';
import { api } from '../../helpers/api/api';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';

const { width: screenWidth } = Dimensions.get('window');



const Download = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { showAlert, AlertModal } = useAlertModal();
  const [videoList, setVideoList] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [totalSize, setTotalSize] = useState(0);
  const [activeTab, setActiveTab] = useState('downloads'); // 'downloads' or 'myList'
  const [watchList, setWatchList] = useState([]);
  const [watchListLoading, setWatchListLoading] = useState(false);
  const [watchListSortBy, setWatchListSortBy] = useState('dateAdded'); // 'dateAdded', 'title', 'year'

  useEffect(() => {
    if (isFocused) {
      fetchVideoList();
      fetchRecommended();
      fetchWatchList();
    }
  }, [isFocused]);

  const fetchRecommended = async () => {
    try {
      const user = await getDataJson('User');
      const config = {
        headers: {
          mobileAppByPassIVAndKey: 'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
          username: 'SpredMediaAdmin',
          password: 'SpredMediaLoveSpreding@2023',
          Authorization: `Bearer ${user?.token}`,
        },
      };
      let response = await axios.get(api.getAllMovies, config);
      setRecommended(response?.data?.data?.slice(0, 10) || []);
    } catch (error) { }
  };

  const fetchWatchList = async () => {
    setWatchListLoading(true);
    try {
      const data = await getDataJson('WatchLater');
      setWatchList(data || []);
    } catch (error) {
      console.log('Error fetching watch list:', error);
      setWatchList([]);
      showAlert({
        title: 'Error',
        message: 'Failed to load your watch list',
        icon: ICONS.ALERT_CIRCLE,
        iconColor: '#FF4444',
        buttons: [{ text: 'OK', style: 'default' }],
      });
    } finally {
      setWatchListLoading(false);
    }
  };

  const removeFromWatchList = async (movieId) => {
    try {
      const updatedList = watchList.filter(item => item.id !== movieId);
      setWatchList(updatedList);
      // Update AsyncStorage
      await storeDataJson('WatchLater', updatedList);
    } catch (error) {
      console.log('Error removing from watch list:', error);
      showAlert({
        title: 'Error',
        message: 'Failed to remove item from watch list',
        icon: ICONS.ALERT_CIRCLE,
        iconColor: '#FF4444',
        buttons: [{ text: 'OK', style: 'default' }],
      });
    }
  };

  const getSortedWatchList = () => {
    return [...watchList].sort((a, b) => {
      switch (watchListSortBy) {
        case 'title':
          return (a.title || a.name || '').localeCompare(b.title || b.name || '');
        case 'year':
          return (b.year || 0) - (a.year || 0);
        case 'dateAdded':
        default:
          return (b.dateAdded || 0) - (a.dateAdded || 0);
      }
    });
  };

  const fetchVideoList = async () => {
    setLoading(true);
    try {
      // Mock data for now - replace with actual file system access later
      const mockDownloads = [
        {
          id: '1',
          name: 'Sample Video 1.mp4',
          thumbnail: '',
          size: 52428800, // 50MB
          duration: '2:30',
          path: '/mock/path/video1.mp4',
          downloadDate: new Date().toLocaleDateString(),
        },
        {
          id: '2',
          name: 'Sample Video 2.mp4',
          thumbnail: '',
          size: 104857600, // 100MB
          duration: '5:15',
          path: '/mock/path/video2.mp4',
          downloadDate: new Date().toLocaleDateString(),
        },
      ];
      
      setVideoList(mockDownloads);
      setTotalSize(mockDownloads.reduce((total, item) => total + item.size, 0));
    } catch (error) {
      setVideoList([]);
      setTotalSize(0);
    } finally {
      setLoading(false);
    }
  };

  const renderDownloads = () => {
    return videoList.length === 0 ? (
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'white' }}>No Video Downloaded Yet</Text>
      </View>
    ) : (
      videoList.map((movie, index) => {
        return (
          <TouchableOpacity
            key={index}
            onPress={() =>
              navigation.navigate('PlayDownloadedVideos' as any, {
                movie,
              })
            }
          >
            <View style={{ display: 'flex', flexDirection: 'row', marginVertical: 10 }}>
              <View>
                <Image
                      source={{
                        uri: movie.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                      }}
                      style={{ width: 80, height: 80, borderRadius: 5 }}
                    />
              </View>
              <View style={{ marginLeft: 10, justifyContent: 'center' }}>
                <CustomText fontSize={14} fontWeight="700">{truncateText(movie?.name)}</CustomText>
                <CustomText fontSize={14} fontWeight="400">{Math.ceil(movie?.size / 1048576)}Mb</CustomText>
              </View>
            </View>
          </TouchableOpacity>
        );
      })
    );
  };

  const renderRecommended = () => {
    return recommended.map(movie => (
      <View key={movie.key} style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
        <View>
          <Image
            source={{
              uri: movie.thumbnailUrl || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
            }}
            style={{ width: 80, height: 80, borderRadius: 5 }}
          />
        </View>
        <View style={{ marginLeft: 10 }}>
          <CustomText fontSize={14} fontWeight="700">{movie.title}</CustomText>
          <CustomText fontSize={14} fontWeight="400">{movie.duration}</CustomText>
        </View>
        <View>
          <Image source={require('../../../assets/videodownload.png')} />
        </View>
      </View>
    ));
  };

  const renderWatchListItem = ({ item, index }) => (
    <AnimatedCard
      style={styles.watchListItem}
      animationType="slideUp"
      delay={index * 30}
    >
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('PlayVideos' as any, {
            item: item,
          })
        }
        onLongPress={() => {
          showAlert({
            title: 'Remove from List',
            message: `Remove "${item.title || item.name}" from your watch list?`,
            icon: ICONS.DELETE,
            iconColor: '#FF6B35',
            buttons: [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Remove',
                style: 'destructive',
                onPress: () => removeFromWatchList(item.id)
              },
            ],
          });
        }}
        style={styles.watchListItemContent}
      >
        <View style={styles.thumbnailContainer}>
          {item.thumbnailUrl || item.thumbnail || item.image ? (
            <Image
              source={{ uri: item.thumbnailUrl || item.thumbnail || item.image }}
              style={styles.thumbnail}
            />
          ) : (
            <View style={styles.thumbnailPlaceholder}>
              <Icon name={ICONS.PLAY} size={24} color="#FF6B35" />
            </View>
          )}
          <View style={styles.playOverlay}>
            <Icon name={ICONS.PLAY} size={16} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.watchListInfo}>
          <CustomText style={styles.watchListTitle} fontSize={14} fontWeight="bold" numberOfLines={2}>
            {truncateText(item?.title || item?.name)}
          </CustomText>
          <CustomText style={styles.watchListMeta} fontSize={12} color="#B0B0B0">
            {item?.year || 'N/A'} • {item?.duration || 'N/A'}
          </CustomText>
          <View style={styles.watchListBadges}>
            <View style={styles.watchListBadge}>
              <Icon name={ICONS.BOOKMARK} size={10} color="#FFFFFF" />
              <CustomText style={styles.watchListBadgeText} fontSize={10} fontWeight="bold">
                In My List
              </CustomText>
            </View>
            {item.genre && (
              <View style={styles.genreBadge}>
                <CustomText style={styles.genreText} fontSize={10} fontWeight="600">
                  {item.genre}
                </CustomText>
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => {
            showAlert({
              title: 'Remove from List',
              message: `Remove "${item.title || item.name}" from your watch list?`,
              icon: ICONS.DELETE,
              iconColor: '#FF6B35',
              buttons: [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Remove',
                  style: 'destructive',
                  onPress: () => removeFromWatchList(item.id)
                },
              ],
            });
          }}
        >
          <Icon name={ICONS.CLOSE} size={20} color="#666" />
        </TouchableOpacity>
      </TouchableOpacity>
    </AnimatedCard>
  );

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
      // Mock deletion - replace with actual file deletion later
      const updatedList = videoList.filter(item => !selectedItems.includes(item.id));
      setVideoList(updatedList);
      setTotalSize(updatedList.reduce((total, item) => total + item.size, 0));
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
            Downloads
          </CustomText>
        </View>
        <View style={styles.headerRight}>
          {activeTab === 'downloads' && videoList.length > 0 && (
            <TouchableOpacity
              onPress={() => setIsSelectionMode(!isSelectionMode)}
              style={styles.selectButton}
            >
              <Icon name={ICONS.CHECK_SQUARE} size={20} color="#FF6B35" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'downloads' && styles.activeTab]}
          onPress={() => setActiveTab('downloads')}
        >
          <Icon name={ICONS.DOWNLOAD} size={16} color={activeTab === 'downloads' ? '#FF6B35' : '#B0B0B0'} />
          <Text style={[styles.tabText, activeTab === 'downloads' && styles.activeTabText]}>
            Downloads
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'myList' && styles.activeTab]}
          onPress={() => setActiveTab('myList')}
        >
          <Icon name={ICONS.BOOKMARK} size={16} color={activeTab === 'myList' ? '#FF6B35' : '#B0B0B0'} />
          <Text style={[styles.tabText, activeTab === 'myList' && styles.activeTabText]}>
            My List
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      {activeTab === 'downloads' ? (
        <>
          {/* Storage Info */}
          {videoList.length > 0 && (
            <AnimatedCard style={styles.storageCard} animationType="slideUp">
              <View style={styles.storageInfo}>
                <Icon name={ICONS.HARD_DRIVE} size={24} color="#FF6B35" />
                <View style={styles.storageDetails}>
                  <CustomText style={styles.storageText} fontSize={16} fontWeight="bold">
                    {videoList.length} Downloads
                  </CustomText>
                  <CustomText style={styles.storageSizeText} fontSize={12} color="#B0B0B0">
                    Total: {formatFileSize(totalSize)}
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

          {/* Downloads List */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FF6B35" />
              <CustomText style={styles.loadingText} fontSize={14} color="#B0B0B0">
                Loading downloads...
              </CustomText>
            </View>
          ) : videoList.length === 0 ? (
            <EmptyState
              title="No Downloads Yet"
              message="Downloaded videos will appear here for offline viewing"
            />
          ) : (
            <FlatList
              data={videoList}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <AnimatedCard
                  style={styles.downloadItem}
                  animationType="slideUp"
                  delay={index * 50}
                >
                  <TouchableOpacity
                    onPress={() => {
                      if (isSelectionMode) {
                        toggleSelection(item.id);
                      } else {
                        navigation.navigate('PlayDownloadedVideos' as any, { movie: item });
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
                        <Icon name={ICONS.DOWNLOAD} size={16} color="#FFFFFF" />
                      </View>
                    </View>

                    <View style={styles.downloadInfo}>
                      <CustomText style={styles.downloadTitle} fontSize={14} fontWeight="bold" numberOfLines={2}>
                        {truncateText(item.name)}
                      </CustomText>
                      <CustomText style={styles.downloadSize} fontSize={12} color="#B0B0B0">
                        {formatFileSize(item.size)} • {item.downloadDate}
                      </CustomText>
                      <View style={styles.downloadMeta}>
                        <View style={styles.statusBadge}>
                          <Icon name={ICONS.CHECK} size={10} color="#FFFFFF" />
                          <CustomText style={styles.statusText} fontSize={10} fontWeight="bold">
                            Downloaded
                          </CustomText>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </AnimatedCard>
              )}
              contentContainerStyle={styles.downloadsList}
              showsVerticalScrollIndicator={false}
            />
          )}
        </>
      ) : (
        /* My List Tab */
        <>
          {/* Watch List Header */}
          <View style={styles.watchListHeader}>
            <View style={styles.watchListStats}>
              <CustomText style={styles.watchListCount} fontSize={16} fontWeight="bold">
                {watchList.length} Movies in List
              </CustomText>
            </View>
            {watchList.length > 0 && (
              <View style={styles.sortControls}>
                <TouchableOpacity
                  style={[styles.sortButton, watchListSortBy === 'dateAdded' && styles.activeSort]}
                  onPress={() => setWatchListSortBy('dateAdded')}
                >
                  <Icon name={ICONS.SCHEDULE} size={14} color={watchListSortBy === 'dateAdded' ? '#FF6B35' : '#666'} />
                  <Text style={[styles.sortText, watchListSortBy === 'dateAdded' && styles.activeSortText]}>Date</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.sortButton, watchListSortBy === 'title' && styles.activeSort]}
                  onPress={() => setWatchListSortBy('title')}
                >
                  <Icon name={ICONS.SORT} size={14} color={watchListSortBy === 'title' ? '#FF6B35' : '#666'} />
                  <Text style={[styles.sortText, watchListSortBy === 'title' && styles.activeSortText]}>Title</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.sortButton, watchListSortBy === 'year' && styles.activeSort]}
                  onPress={() => setWatchListSortBy('year')}
                >
                  <Icon name={ICONS.CALENDAR} size={14} color={watchListSortBy === 'year' ? '#FF6B35' : '#666'} />
                  <Text style={[styles.sortText, watchListSortBy === 'year' && styles.activeSortText]}>Year</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Watch List Content */}
          {watchListLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FF6B35" />
              <CustomText style={styles.loadingText} fontSize={14} color="#B0B0B0">
                Loading your watch list...
              </CustomText>
            </View>
          ) : watchList.length === 0 ? (
            <EmptyState
              title="Your Watch List is Empty"
              message="Add movies to your watch list using the 'Add to List' button on movie details."
            />
          ) : (
            <FlatList
              data={getSortedWatchList()}
              keyExtractor={(item) => item.id || item.key || Math.random().toString()}
              renderItem={renderWatchListItem}
              contentContainerStyle={styles.watchListContainer}
              showsVerticalScrollIndicator={false}
              refreshing={watchListLoading}
              onRefresh={fetchWatchList}
            />
          )}
        </>
      )}

      {/* Custom Alert Modal */}
      <AlertModal />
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    marginRight: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  selectButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
  },
  storageCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#333',
  },
  storageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storageDetails: {
    marginLeft: 16,
  },
  storageText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  storageSizeText: {
    marginTop: 4,
    color: '#B0B0B0',
    fontSize: 14,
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  downloadsList: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  downloadItem: {
    marginBottom: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#333',
  },
  downloadItemContent: {
    flexDirection: 'row',
    padding: 16,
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
  },
  thumbnailPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#444',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 4,
    padding: 2,
  },
  downloadInfo: {
    flex: 1,
  },
  downloadTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  downloadSize: {
    marginBottom: 8,
  },
  downloadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    color: '#FFFFFF',
    marginLeft: 2,
  },
  watchListBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  watchListBadgeText: {
    color: '#FFFFFF',
    marginLeft: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 6,
    backgroundColor: '#2a2a2a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  tabText: {
    color: '#B0B0B0',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  watchListItem: {
    marginBottom: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#333',
  },
  watchListItemContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  watchListInfo: {
    flex: 1,
  },
  watchListTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  watchListMeta: {
    marginBottom: 8,
  },
  watchListBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  genreBadge: {
    backgroundColor: '#444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  genreText: {
    color: '#B0B0B0',
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  watchListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  watchListStats: {
    flex: 1,
  },
  watchListCount: {
    color: '#FFFFFF',
  },
  sortControls: {
    flexDirection: 'row',
    gap: 8,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeSort: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  sortText: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '600',
  },
  activeSortText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  watchListContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
});

export { default as EnhancedDownload } from './EnhancedDownload';
export default Download;
