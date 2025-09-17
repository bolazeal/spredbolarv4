import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Alert,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';

interface WatchHistoryItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  watchedAt: number;
  progress: number;
  duration: string;
  genre: string;
  rating?: number;
  resumeTime?: number;
}

const WatchHistory = () => {
  const navigation = useNavigation();
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'completed' | 'in_progress'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'progress'>('recent');

  useEffect(() => {
    loadWatchHistory();
    generateMockHistory();
  }, []);

  const loadWatchHistory = async () => {
    try {
      const saved = await getDataJson('WatchHistory');
      if (saved) {
        setHistory(saved);
      }
    } catch (error) {
      console.log('Error loading watch history:', error);
    }
  };

  const generateMockHistory = () => {
    const mockHistory: WatchHistoryItem[] = [
      {
        id: '1',
        title: 'Action Hero Returns',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 30,
        progress: 65,
        duration: '2h 15m',
        genre: 'Action',
        rating: 4.5,
        resumeTime: 45,
      },
      {
        id: '2',
        title: 'Comedy Night Live',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 60 * 2,
        progress: 100,
        duration: '1h 30m',
        genre: 'Comedy',
        rating: 4.2,
      },
      {
        id: '3',
        title: 'Mystery Unfolds',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 60 * 6,
        progress: 23,
        duration: '2h 45m',
        genre: 'Mystery',
        rating: 4.8,
        resumeTime: 28,
      },
      {
        id: '4',
        title: 'Sci-Fi Adventure',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 60 * 12,
        progress: 89,
        duration: '2h 10m',
        genre: 'Sci-Fi',
        rating: 4.3,
        resumeTime: 78,
      },
      {
        id: '5',
        title: 'Drama Series S1E5',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 60 * 24,
        progress: 100,
        duration: '45m',
        genre: 'Drama',
        rating: 4.7,
      },
      {
        id: '6',
        title: 'Horror Phenomenon',
        thumbnailUrl: '',
        watchedAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
        progress: 45,
        duration: '1h 55m',
        genre: 'Horror',
        rating: 4.1,
        resumeTime: 52,
      },
    ];

    setHistory(mockHistory);
    storeDataJson('WatchHistory', mockHistory);
  };

  const clearHistory = () => {
    Alert.alert(
      'Clear Watch History',
      'Are you sure you want to clear your entire watch history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: async () => {
          setHistory([]);
          await storeDataJson('WatchHistory', []);
        }},
      ]
    );
  };

  const removeItem = async (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    await storeDataJson('WatchHistory', updated);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWatchHistory();
    setRefreshing(false);
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getFilteredHistory = () => {
    let filtered = history;

    // Apply filter
    switch (filter) {
      case 'completed':
        filtered = history.filter(item => item.progress >= 90);
        break;
      case 'in_progress':
        filtered = history.filter(item => item.progress < 90 && item.progress > 0);
        break;
    }

    // Apply sort
    switch (sortBy) {
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'progress':
        filtered.sort((a, b) => b.progress - a.progress);
        break;
      default:
        filtered.sort((a, b) => b.watchedAt - a.watchedAt);
    }

    return filtered;
  };

  const filteredHistory = getFilteredHistory();
  const totalWatched = history.length;
  const completedCount = history.filter(item => item.progress >= 90).length;
  const inProgressCount = history.filter(item => item.progress < 90 && item.progress > 0).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
          Watch History
        </CustomText>
        <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
          <Icon name={ICONS.TRASH} size={20} color="#FF4444" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <CustomText style={styles.statNumber} fontSize={24} fontWeight="bold">
            {totalWatched}
          </CustomText>
          <CustomText style={styles.statLabel} fontSize={12} color="#B0B0B0">
            Total Watched
          </CustomText>
        </View>
        <View style={styles.statCard}>
          <CustomText style={styles.statNumber} fontSize={24} fontWeight="bold">
            {completedCount}
          </CustomText>
          <CustomText style={styles.statLabel} fontSize={12} color="#B0B0B0">
            Completed
          </CustomText>
        </View>
        <View style={styles.statCard}>
          <CustomText style={styles.statNumber} fontSize={24} fontWeight="bold">
            {inProgressCount}
          </CustomText>
          <CustomText style={styles.statLabel} fontSize={12} color="#B0B0B0">
            In Progress
          </CustomText>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersList}>
          {[
            { id: 'all', label: 'All' },
            { id: 'completed', label: 'Completed' },
            { id: 'in_progress', label: 'In Progress' },
          ].map((filterOption) => (
            <TouchableOpacity
              key={filterOption.id}
              style={[styles.filterChip, filter === filterOption.id && styles.activeFilterChip]}
              onPress={() => setFilter(filterOption.id as any)}
            >
              <CustomText
                style={[styles.filterText, filter === filterOption.id && styles.activeFilterText]}
                fontSize={14}
                fontWeight="600"
              >
                {filterOption.label}
              </CustomText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F45303" />}
        showsVerticalScrollIndicator={false}
      >
        {filteredHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name={ICONS.CLOCK} size={48} color="#666" />
            <CustomText style={styles.emptyTitle} fontSize={18} fontWeight="600">
              No Watch History
            </CustomText>
            <CustomText style={styles.emptyMessage} fontSize={14} color="#999">
              Start watching content to build your history
            </CustomText>
          </View>
        ) : (
          filteredHistory.map((item, index) => (
            <AnimatedCard
              key={item.id}
              style={styles.historyCard}
              animationType="slideUp"
              delay={index * 50}
            >
              <TouchableOpacity
                style={styles.historyItem}
                onPress={() => {
                  navigation.navigate('PlayVideos' as any, {
                    item: {
                      title: item.title,
                      thumbnailUrl: item.thumbnailUrl,
                      duration: item.duration,
                      genre: item.genre,
                    },
                    resumeTime: item.resumeTime || 0,
                    shouldResume: item.progress < 90,
                  });
                }}
              >
                <View style={styles.thumbnailContainer}>
                  <View style={styles.thumbnail}>
                    <CustomText style={styles.thumbnailText} fontSize={32}>
                      🎬
                    </CustomText>
                  </View>
                  <View style={styles.progressContainer}>
                    <View style={[styles.progressBar, { width: `${item.progress}%` }]} />
                  </View>
                  {item.progress < 90 && (
                    <View style={styles.resumeButton}>
                      <Icon name={ICONS.PLAY} size={12} color="#FFFFFF" />
                    </View>
                  )}
                </View>
                
                <View style={styles.itemInfo}>
                  <CustomText style={styles.itemTitle} fontSize={16} fontWeight="600" numberOfLines={2}>
                    {item.title}
                  </CustomText>
                  <View style={styles.itemMeta}>
                    <CustomText style={styles.itemGenre} fontSize={12} color="#F45303">
                      {item.genre}
                    </CustomText>
                    <CustomText style={styles.itemDuration} fontSize={12} color="#B0B0B0">
                      {item.duration}
                    </CustomText>
                  </View>
                  <View style={styles.itemStats}>
                    <View style={styles.progressInfo}>
                      <CustomText style={styles.progressText} fontSize={11} color="#B0B0B0">
                        {item.progress}% watched
                      </CustomText>
                    </View>
                    <CustomText style={styles.watchedTime} fontSize={11} color="#666">
                      {formatTime(item.watchedAt)}
                    </CustomText>
                  </View>
                  {item.rating && (
                    <View style={styles.rating}>
                      <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                      <CustomText style={styles.ratingText} fontSize={11} color="#B0B0B0">
                        {item.rating}
                      </CustomText>
                    </View>
                  )}
                </View>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeItem(item.id)}
                >
                  <Icon name={ICONS.X} size={16} color="#666" />
                </TouchableOpacity>
              </TouchableOpacity>
            </AnimatedCard>
          ))
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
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
  clearButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.2)',
  },
  statNumber: {
    color: '#F45303',
    marginBottom: 4,
  },
  statLabel: {
    textAlign: 'center',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filtersList: {
    gap: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeFilterChip: {
    backgroundColor: '#F45303',
    borderColor: '#F45303',
  },
  filterText: {
    color: '#B0B0B0',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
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
  historyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 12,
  },
  historyItem: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: 16,
  },
  thumbnail: {
    width: 80,
    height: 120,
    borderRadius: 8,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailText: {
    opacity: 0.7,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#F45303',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  resumeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(244, 83, 3, 0.9)',
    borderRadius: 12,
    padding: 4,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 20,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  itemGenre: {
    fontWeight: '600',
  },
  itemDuration: {},
  itemStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressInfo: {},
  progressText: {},
  watchedTime: {},
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {},
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default WatchHistory;