import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface TrendingItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  type: 'video' | 'short' | 'live';
  creator: {
    id: string;
    name: string;
    avatar?: string;
    isVerified?: boolean;
  };
  stats: {
    views: number;
    likes: number;
    comments: number;
    trending: number; // Trending score
  };
  hashtags: string[];
  duration?: string;
  category: string;
}

interface TrendingProps {
  onItemPress?: (item: TrendingItem) => void;
  onCreatorPress?: (creatorId: string) => void;
  onHashtagPress?: (hashtag: string) => void;
  refreshable?: boolean;
}

export const Trending: React.FC<TrendingProps> = ({
  onItemPress,
  onCreatorPress,
  onHashtagPress,
  refreshable = true,
}) => {
  const { colors } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [trendingItems, setTrendingItems] = useState<TrendingItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All', icon: ICONS.EXPLORE },
    { id: 'music', name: 'Music', icon: ICONS.MUSIC },
    { id: 'comedy', name: 'Comedy', icon: ICONS.MOOD },
    { id: 'nollywood', name: 'Nollywood', icon: ICONS.FILM },
    { id: 'gaming', name: 'Gaming', icon: ICONS.SPORTS },
    { id: 'news', name: 'News', icon: ICONS.ARTICLE },
    { id: 'sports', name: 'Sports', icon: ICONS.SPORTS },
    { id: 'lifestyle', name: 'Lifestyle', icon: ICONS.HEART },
  ];

  // Mock trending data
  const mockTrendingData: TrendingItem[] = [
    {
      id: '1',
      title: 'Epic Nollywood Movie Scene',
      description: 'This scene is breaking the internet! 🔥 Watch the amazing performance',
      thumbnail: 'https://example.com/trending1.jpg',
      type: 'video',
      creator: {
        id: 'creator1',
        name: 'Nollywood Star',
        isVerified: true,
      },
      stats: {
        views: 2450000,
        likes: 156000,
        comments: 8900,
        trending: 95,
      },
      hashtags: ['nollywood', 'drama', 'viral'],
      duration: '2:45',
      category: 'nollywood',
    },
    {
      id: '2',
      title: 'Latest Afrobeats Hit',
      description: 'New music that\'s taking over the charts! 🎵',
      thumbnail: 'https://example.com/trending2.jpg',
      type: 'video',
      creator: {
        id: 'creator2',
        name: 'AfroBeats King',
        isVerified: true,
      },
      stats: {
        views: 1890000,
        likes: 123000,
        comments: 6700,
        trending: 92,
      },
      hashtags: ['afrobeats', 'music', 'new'],
      duration: '3:20',
      category: 'music',
    },
    {
      id: '3',
      title: 'Comedy Skit Gone Viral',
      description: 'This comedy skit has everyone laughing! 😂',
      thumbnail: 'https://example.com/trending3.jpg',
      type: 'short',
      creator: {
        id: 'creator3',
        name: 'Comedy Central NG',
        isVerified: true,
      },
      stats: {
        views: 3450000,
        likes: 234000,
        comments: 12300,
        trending: 98,
      },
      hashtags: ['comedy', 'viral', 'skit'],
      duration: '0:45',
      category: 'comedy',
    },
    {
      id: '4',
      title: 'Live Football Match',
      description: 'Watch the match live with us! ⚽',
      thumbnail: 'https://example.com/trending4.jpg',
      type: 'live',
      creator: {
        id: 'creator4',
        name: 'Sports Hub',
        isVerified: true,
      },
      stats: {
        views: 567000,
        likes: 45000,
        comments: 2300,
        trending: 88,
      },
      hashtags: ['football', 'live', 'sports'],
      category: 'sports',
    },
    {
      id: '5',
      title: 'Cooking Show',
      description: 'Learn to make delicious African dishes! 🍲',
      thumbnail: 'https://example.com/trending5.jpg',
      type: 'video',
      creator: {
        id: 'creator5',
        name: 'Chef Africa',
        isVerified: false,
      },
      stats: {
        views: 890000,
        likes: 67000,
        comments: 3400,
        trending: 85,
      },
      hashtags: ['cooking', 'food', 'african'],
      duration: '12:30',
      category: 'lifestyle',
    },
    {
      id: '6',
      title: 'Breaking News',
      description: 'Latest updates from around Africa 📰',
      thumbnail: 'https://example.com/trending6.jpg',
      type: 'live',
      creator: {
        id: 'creator6',
        name: 'Africa News',
        isVerified: true,
      },
      stats: {
        views: 1230000,
        likes: 89000,
        comments: 5600,
        trending: 90,
      },
      hashtags: ['news', 'africa', 'breaking'],
      category: 'news',
    },
  ];

  useEffect(() => {
    loadTrendingData();
  }, [activeCategory]);

  const loadTrendingData = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    let filteredData = mockTrendingData;
    if (activeCategory !== 'all') {
      filteredData = mockTrendingData.filter(item => item.category === activeCategory);
    }

    // Sort by trending score
    filteredData.sort((a, b) => b.stats.trending - a.stats.trending);

    setTrendingItems(filteredData);
    setLoading(false);
  };

  const handleRefresh = async () => {
    if (!refreshable) return;

    setRefreshing(true);
    await loadTrendingData();
    setRefreshing(false);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderCategoryChip = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.categoryChip,
        {
          backgroundColor: activeCategory === item.id ? colors.primary : colors.backgroundLight,
          borderColor: colors.primary,
        }
      ]}
      onPress={() => setActiveCategory(item.id)}
    >
      <Icon
        name={item.icon}
        size={16}
        color={activeCategory === item.id ? '#FFFFFF' : colors.primary}
      />
      <CustomText
        style={[
          styles.categoryText,
          { color: activeCategory === item.id ? '#FFFFFF' : colors.primary }
        ]}
        fontSize={12} fontWeight="600"
      >
        {item.name}
      </CustomText>
    </TouchableOpacity>
  );

  const renderTrendingItem = ({ item, index }: { item: TrendingItem; index: number }) => (
    <TouchableOpacity
      style={styles.trendingItem}
      onPress={() => onItemPress?.(item)}
      activeOpacity={0.8}
    >
      {/* Ranking Number */}
      <View style={styles.rankingContainer}>
        <CustomText style={[styles.rankingNumber, { color: colors.text }]} fontSize={20} fontWeight="bold">
          #{index + 1}
        </CustomText>
        <View style={[styles.trendingIndicator, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.trendingScore} fontSize={10} color="#FFFFFF">
            {item.stats.trending}
          </CustomText>
        </View>
      </View>

      {/* Thumbnail */}
      <View style={styles.thumbnailContainer}>
        <OptimizedImage
          source={{ uri: item.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image' }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.thumbnailOverlay}>
          {item.type === 'live' && (
            <View style={styles.liveBadge}>
              <CustomText style={styles.liveText} fontSize={10} color="#FFFFFF" fontWeight="bold">
                LIVE
              </CustomText>
            </View>
          )}
          {item.type === 'video' && item.duration && (
            <View style={styles.durationBadge}>
              <CustomText style={styles.durationText} fontSize={10} color="#FFFFFF">
                {item.duration}
              </CustomText>
            </View>
          )}
          <View style={styles.statsOverlay}>
            <Icon name={ICONS.EYE} size={12} color="#FFFFFF" />
            <CustomText style={styles.statsText} fontSize={10} color="#FFFFFF">
              {formatNumber(item.stats.views)}
            </CustomText>
          </View>
        </View>
      </View>

      {/* Content Info */}
      <View style={styles.contentInfo}>
        {/* Creator */}
        <TouchableOpacity
          style={styles.creatorRow}
          onPress={() => onCreatorPress?.(item.creator.id)}
        >
          <View style={[styles.creatorAvatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold">
              {item.creator.name.charAt(0).toUpperCase()}
            </CustomText>
            {item.creator.isVerified && (
              <Icon name={ICONS.CHECK_CIRCLE} size={10} color="#4CAF50" style={styles.verifiedBadge} />
            )}
          </View>
          <View style={styles.creatorInfo}>
            <CustomText style={[styles.creatorName, { color: colors.text }]} fontSize={12} fontWeight="600">
              {item.creator.name}
            </CustomText>
            <CustomText style={[styles.creatorMeta, { color: colors.textSecondary }]} fontSize={10}>
              {formatNumber(item.stats.views)} views
            </CustomText>
          </View>
        </TouchableOpacity>

        {/* Title */}
        <CustomText
          style={[styles.title, { color: colors.text }]}
          fontSize={14}
          fontWeight="600"
          numberOfLines={2}
        >
          {item.title}
        </CustomText>

        {/* Description */}
        <CustomText
          style={[styles.description, { color: colors.textSecondary }]}
          fontSize={12}
          numberOfLines={2}
        >
          {item.description}
        </CustomText>

        {/* Hashtags */}
        <View style={styles.hashtagsContainer}>
          {item.hashtags.slice(0, 3).map(hashtag => (
            <TouchableOpacity
              key={hashtag}
              style={styles.hashtag}
              onPress={() => onHashtagPress?.(hashtag)}
            >
              <CustomText style={[styles.hashtagText, { color: colors.primary }]} fontSize={10}>
                #{hashtag}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Engagement Stats */}
        <View style={styles.engagementStats}>
          <View style={styles.engagementItem}>
            <Icon name={ICONS.HEART} size={12} color="#FF1744" />
            <CustomText style={[styles.engagementText, { color: colors.textSecondary }]} fontSize={10}>
              {formatNumber(item.stats.likes)}
            </CustomText>
          </View>
          <View style={styles.engagementItem}>
            <Icon name={ICONS.COMMENT} size={12} color={colors.textSecondary} />
            <CustomText style={[styles.engagementText, { color: colors.textSecondary }]} fontSize={10}>
              {formatNumber(item.stats.comments)}
            </CustomText>
          </View>
          <View style={styles.engagementItem}>
            <Icon name={ICONS.TRENDING_UP} size={12} color="#4CAF50" />
            <CustomText style={[styles.engagementText, { color: colors.textSecondary }]} fontSize={10}>
              {item.stats.trending}
            </CustomText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading && trendingItems.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name={ICONS.TRENDING_UP} size={24} color={colors.primary} />
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Trending Now
        </CustomText>
        <CustomText style={[styles.headerSubtitle, { color: colors.textSecondary }]} fontSize={12}>
          What's hot in Africa right now
        </CustomText>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map(renderCategoryChip)}
      </ScrollView>

      {/* Trending List */}
      <FlatList
        data={trendingItems}
        renderItem={renderTrendingItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          refreshable ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          ) : undefined
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
            <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
              No trending content available
            </CustomText>
          </View>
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
  header: {
    padding: 16,
    alignItems: 'center',
  },
  headerTitle: {
    marginTop: 8,
  },
  headerSubtitle: {
    marginTop: 4,
  },
  categoriesContainer: {
    maxHeight: 60,
  },
  categoriesContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    gap: 4,
  },
  categoryText: {
    fontWeight: '600',
  },
  trendingItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  rankingContainer: {
    alignItems: 'center',
    marginRight: 12,
    width: 40,
  },
  rankingNumber: {
    marginBottom: 4,
  },
  trendingIndicator: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    alignItems: 'center',
  },
  trendingScore: {
    fontWeight: 'bold',
  },
  thumbnailContainer: {
    width: 120,
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  thumbnailOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  liveBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#FF0000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveText: {},
  durationBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {},
  statsOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  statsText: {
    marginLeft: 2,
  },
  contentInfo: {
    flex: 1,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  creatorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 10,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  creatorInfo: {
    flex: 1,
  },
  creatorName: {
    marginBottom: 2,
  },
  creatorMeta: {
    fontWeight: '500',
  },
  title: {
    marginBottom: 4,
    lineHeight: 18,
  },
  description: {
    marginBottom: 8,
    lineHeight: 16,
  },
  hashtagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 8,
  },
  hashtag: {
    marginRight: 4,
  },
  hashtagText: {
    fontWeight: '600',
  },
  engagementStats: {
    flexDirection: 'row',
    gap: 12,
  },
  engagementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  engagementText: {
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default Trending;