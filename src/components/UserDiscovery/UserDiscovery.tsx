import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface DiscoverUser {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  isVerified: boolean;
  followers: number;
  posts: number;
  bio: string;
  categories: string[];
  isFollowing: boolean;
  joinDate: string;
  trendingScore: number;
}

interface DiscoverCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

interface UserDiscoveryProps {
  onUserPress?: (userId: string) => void;
  onCategoryPress?: (categoryId: string) => void;
  onFollowPress?: (userId: string, isFollowing: boolean) => void;
}

export const UserDiscovery: React.FC<UserDiscoveryProps> = ({
  onUserPress,
  onCategoryPress,
  onFollowPress,
}) => {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'trending' | 'recommended' | 'new'>('trending');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock discover categories
  const discoverCategories: DiscoverCategory[] = [
    { id: 'all', name: 'All', icon: ICONS.GRID, count: 0, color: '#F45303' },
    { id: 'actors', name: 'Actors', icon: ICONS.PERSON, count: 234, color: '#FF6B35' },
    { id: 'musicians', name: 'Musicians', icon: ICONS.MUSIC, count: 156, color: '#4ECDC4' },
    { id: 'comedians', name: 'Comedians', icon: ICONS.MOOD, count: 89, color: '#FFE66D' },
    { id: 'directors', name: 'Directors', icon: ICONS.VIDEOCAM, count: 67, color: '#A8E6CF' },
    { id: 'influencers', name: 'Influencers', icon: ICONS.TRENDING_UP, count: 445, color: '#FF8B94' },
    { id: 'artists', name: 'Artists', icon: ICONS.PALETTE, count: 123, color: '#B4A7D6' },
  ];

  // Mock discover users
  const mockUsers: DiscoverUser[] = [
    {
      id: '1',
      name: 'Genevieve Nnaji',
      username: '@genevievennaji',
      isVerified: true,
      followers: 2450000,
      posts: 156,
      bio: 'Actress | Producer | Director\n🎬 Bringing stories to life',
      categories: ['actors', 'directors'],
      isFollowing: false,
      joinDate: '2019',
      trendingScore: 95,
    },
    {
      id: '2',
      name: 'Burna Boy',
      username: '@burnaboy',
      isVerified: true,
      followers: 8900000,
      posts: 423,
      bio: '🔥 African Giant\n🎵 Music is the weapon',
      categories: ['musicians'],
      isFollowing: true,
      joinDate: '2018',
      trendingScore: 98,
    },
    {
      id: '3',
      name: 'Tunde Ednut',
      username: '@tundeednut',
      isVerified: true,
      followers: 3200000,
      posts: 2156,
      bio: 'Comedian | Entertainment Blogger\n😂 Making Africa laugh',
      categories: ['comedians', 'influencers'],
      isFollowing: true,
      joinDate: '2017',
      trendingScore: 92,
    },
    {
      id: '4',
      name: 'Kunle Remi',
      username: '@kunleremi',
      isVerified: true,
      followers: 560000,
      posts: 89,
      bio: 'Actor | Model\n🎭 Living my dream',
      categories: ['actors'],
      isFollowing: false,
      joinDate: '2020',
      trendingScore: 88,
    },
    {
      id: '5',
      name: 'Simi',
      username: '@symplysimi',
      isVerified: true,
      followers: 4500000,
      posts: 267,
      bio: '🎵 Singer | Songwriter\n✨ Music is life',
      categories: ['musicians'],
      isFollowing: false,
      joinDate: '2019',
      trendingScore: 90,
    },
    {
      id: '6',
      name: 'Basketmouth',
      username: '@basketmouth',
      isVerified: true,
      followers: 2100000,
      posts: 834,
      bio: 'Comedian | Events Planner\n😂 King of Comedy',
      categories: ['comedians'],
      isFollowing: true,
      joinDate: '2018',
      trendingScore: 87,
    },
  ];

  const [users, setUsers] = useState<DiscoverUser[]>(mockUsers);
  const [filteredUsers, setFilteredUsers] = useState<DiscoverUser[]>(mockUsers);

  useEffect(() => {
    filterUsers();
  }, [searchQuery, selectedCategory, activeTab]);

  const filterUsers = () => {
    let filtered = users;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(user =>
        user.categories.includes(selectedCategory)
      );
    }

    // Sort by active tab
    if (activeTab === 'trending') {
      filtered.sort((a, b) => b.trendingScore - a.trendingScore);
    } else if (activeTab === 'recommended') {
      filtered.sort((a, b) => b.followers - a.followers);
    } else {
      filtered.sort((a, b) => b.joinDate.localeCompare(a.joinDate));
    }

    setFilteredUsers(filtered);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const handleFollow = (userId: string, isFollowing: boolean) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === userId ? { ...user, isFollowing: !isFollowing } : user
      )
    );
    onFollowPress?.(userId, !isFollowing);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderCategory = ({ item }: { item: DiscoverCategory }) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.categoryCard,
        {
          backgroundColor: selectedCategory === item.id ? item.color + '20' : colors.backgroundLight,
          borderColor: selectedCategory === item.id ? item.color : colors.border,
        }
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Icon name={item.icon} size={24} color={item.color} />
      <CustomText style={[styles.categoryName, { color: colors.text }]} fontSize={12} fontWeight="600">
        {item.name}
      </CustomText>
      {item.count > 0 && (
        <CustomText style={[styles.categoryCount, { color: colors.textSecondary }]} fontSize={10}>
          {item.count}
        </CustomText>
      )}
    </TouchableOpacity>
  );

  const renderUser = ({ item }: { item: DiscoverUser }) => (
    <TouchableOpacity
      style={[styles.userCard, { backgroundColor: colors.backgroundLight }]}
      onPress={() => onUserPress?.(item.id)}
      activeOpacity={0.8}
    >
      <View style={styles.userHeader}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
            {item.name.charAt(0).toUpperCase()}
          </CustomText>
          {item.isVerified && (
            <Icon name={ICONS.VERIFIED} size={14} color="#4CAF50" style={styles.verifiedBadge} />
          )}
        </View>

        <View style={styles.userInfo}>
          <View style={styles.userNameRow}>
            <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {item.name}
            </CustomText>
            <View style={styles.trendingBadge}>
              <Icon name={ICONS.TRENDING_UP} size={10} color="#FF6B35" />
              <CustomText style={styles.trendingScore} fontSize={10} color="#FF6B35">
                {item.trendingScore}
              </CustomText>
            </View>
          </View>
          <CustomText style={[styles.userUsername, { color: colors.textSecondary }]} fontSize={12}>
            {item.username}
          </CustomText>
        </View>

        <TouchableOpacity
          style={[
            styles.followButton,
            {
              backgroundColor: item.isFollowing ? colors.background : colors.primary,
              borderColor: colors.primary,
            }
          ]}
          onPress={(e) => {
            e.stopPropagation();
            handleFollow(item.id, item.isFollowing);
          }}
        >
          <CustomText
            style={[
              styles.followButtonText,
              { color: item.isFollowing ? colors.primary : '#FFFFFF' }
            ]}
            fontSize={12} fontWeight="600"
          >
            {item.isFollowing ? 'Following' : 'Follow'}
          </CustomText>
        </TouchableOpacity>
      </View>

      <CustomText style={[styles.userBio, { color: colors.textSecondary }]} fontSize={12} numberOfLines={2}>
        {item.bio}
      </CustomText>

      <View style={styles.userStats}>
        <View style={styles.statItem}>
          <CustomText style={[styles.statNumber, { color: colors.text }]} fontSize={12} fontWeight="600">
            {formatNumber(item.followers)}
          </CustomText>
          <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={10}>
            Followers
          </CustomText>
        </View>
        <View style={styles.statItem}>
          <CustomText style={[styles.statNumber, { color: colors.text }]} fontSize={12} fontWeight="600">
            {item.posts}
          </CustomText>
          <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={10}>
            Posts
          </CustomText>
        </View>
        <View style={styles.categoriesContainer}>
          {item.categories.slice(0, 2).map((category, index) => (
            <View key={index} style={[styles.categoryTag, { backgroundColor: colors.primary + '20' }]}>
              <CustomText style={[styles.categoryTagText, { color: colors.primary }]} fontSize={10}>
                {category}
              </CustomText>
            </View>
          ))}
          {item.categories.length > 2 && (
            <CustomText style={[styles.moreCategories, { color: colors.textSecondary }]} fontSize={10}>
              +{item.categories.length - 2}
            </CustomText>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.backgroundLight }]}>
        <Icon name={ICONS.SEARCH} size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search creators..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name={ICONS.CLOSE} size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
        {(['trending', 'recommended', 'new'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              { borderBottomColor: activeTab === tab ? colors.primary : 'transparent' }
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <CustomText
              style={[
                styles.tabText,
                { color: activeTab === tab ? colors.primary : colors.textSecondary }
              ]}
              fontSize={14} fontWeight="600"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Categories */}
        <View style={styles.categoriesSection}>
          <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
            Categories
          </CustomText>
          <FlatList
            data={discoverCategories}
            renderItem={renderCategory}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Users */}
        <View style={styles.usersSection}>
          <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
            {activeTab === 'trending' ? 'Trending Creators' :
             activeTab === 'recommended' ? 'Recommended for You' : 'New Creators'}
            <CustomText style={[styles.userCount, { color: colors.textSecondary }]} fontSize={14}>
              ({filteredUsers.length})
            </CustomText>
          </CustomText>

          <FlatList
            data={filteredUsers}
            renderItem={renderUser}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name={ICONS.SEARCH} size={48} color={colors.textSecondary} />
                <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                  No creators found
                </CustomText>
                <CustomText style={[styles.emptySubtext, { color: colors.textSecondary }]} fontSize={12}>
                  Try adjusting your search or filters
                </CustomText>
              </View>
            }
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderBottomWidth: 2,
    alignItems: 'center',
  },
  tabText: {
    fontWeight: '600',
  },
  categoriesSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userCount: {
    marginLeft: 8,
    fontWeight: '400',
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryCard: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginRight: 12,
    borderWidth: 1,
    minWidth: 80,
  },
  categoryName: {
    marginTop: 4,
    textAlign: 'center',
  },
  categoryCount: {
    marginTop: 2,
    textAlign: 'center',
  },
  usersSection: {
    marginBottom: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    marginTop: 4,
    textAlign: 'center',
  },
  userCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    marginBottom: 2,
  },
  userUsername: {
    fontWeight: '500',
  },
  trendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
  },
  trendingScore: {
    marginLeft: 2,
  },
  followButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  followButtonText: {
    fontWeight: '600',
  },
  userBio: {
    marginBottom: 12,
    lineHeight: 16,
  },
  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    marginBottom: 2,
  },
  statLabel: {
    fontWeight: '500',
  },
  categoriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
  },
  categoryTagText: {
    fontWeight: '600',
  },
  moreCategories: {
    marginLeft: 4,
  },
});

export default UserDiscovery;