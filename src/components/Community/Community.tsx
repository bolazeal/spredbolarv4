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
  Alert,
  Share,
  Modal,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface CommunityMember {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  isVerified: boolean;
  role: 'admin' | 'moderator' | 'member';
  joinDate: string;
  isOnline: boolean;
  lastActive: string;
}

interface CommunityPost {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'image' | 'video' | 'poll';
  mediaUrl?: string;
  author: CommunityMember;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isPinned: boolean;
  tags: string[];
  isLiked: boolean;
  isSaved: boolean;
}

interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  avatar?: string;
  cover?: string;
  category: string;
  members: number;
  isPrivate: boolean;
  isVerified: boolean;
  createdAt: string;
  rules: string[];
  tags: string[];
  admins: CommunityMember[];
  isJoined: boolean;
  isRequested: boolean;
  memberRole?: 'admin' | 'moderator' | 'member';
  recentPosts: CommunityPost[];
}

interface CommunityProps {
  onGroupPress?: (group: CommunityGroup) => void;
  onUserPress?: (userId: string) => void;
  onCreateGroup?: () => void;
  onJoinGroup?: (groupId: string, isPrivate: boolean) => void;
  onLeaveGroup?: (groupId: string) => void;
  onPostPress?: (post: CommunityPost) => void;
  onLikePost?: (postId: string) => void;
  onCommentPost?: (postId: string) => void;
  onSharePost?: (post: CommunityPost) => void;
  onSearchGroups?: (query: string) => void;
}

export const Community: React.FC<CommunityProps> = ({
  onGroupPress,
  onUserPress,
  onCreateGroup,
  onJoinGroup,
  onLeaveGroup,
  onPostPress,
  onLikePost,
  onCommentPost,
  onSharePost,
  onSearchGroups,
}) => {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'myGroups' | 'discover' | 'trending'>('myGroups');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<CommunityGroup | null>(null);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All', icon: ICONS.GRID, color: '#F45303' },
    { id: 'entertainment', name: 'Entertainment', icon: ICONS.FILM, color: '#FF6B35' },
    { id: 'music', name: 'Music', icon: ICONS.MUSIC, color: '#4ECDC4' },
    { id: 'comedy', name: 'Comedy', icon: ICONS.MOOD, color: '#FFE66D' },
    { id: 'sports', name: 'Sports', icon: ICONS.SPORTS, color: '#A8E6CF' },
    { id: 'news', name: 'News', icon: ICONS.ARTICLE, color: '#FF8B94' },
    { id: 'technology', name: 'Technology', icon: ICONS.DEVICES, color: '#B4A7D6' },
    { id: 'education', name: 'Education', icon: ICONS.BOOK, color: '#95E1D3' },
  ];

  const mockGroups: CommunityGroup[] = [
    {
      id: '1',
      name: 'Nollywood Fans United',
      description: 'The largest community for Nollywood movie lovers. Discuss latest releases, behind-the-scenes, and connect with fellow fans.',
      avatar: 'https://example.com/nollywood.jpg',
      cover: 'https://example.com/nollywood-cover.jpg',
      category: 'entertainment',
      members: 125000,
      isPrivate: false,
      isVerified: true,
      createdAt: '2019',
      rules: ['Be respectful', 'No spoilers', 'Share quality content'],
      tags: ['nollywood', 'movies', 'entertainment'],
      admins: [
        {
          id: 'admin1',
          name: 'Nollywood Admin',
          username: '@nollywoodadmin',
          isVerified: true,
          role: 'admin',
          joinDate: '2019',
          isOnline: true,
          lastActive: 'now',
        }
      ],
      isJoined: true,
      isRequested: false,
      memberRole: 'admin',
      recentPosts: [
        {
          id: 'post1',
          title: 'New Movie Release Discussion',
          content: 'What do you think about the latest Nollywood blockbuster?',
          type: 'text',
          author: {
            id: 'admin1',
            name: 'Nollywood Admin',
            username: '@nollywoodadmin',
            isVerified: true,
            role: 'admin',
            joinDate: '2019',
            isOnline: true,
            lastActive: 'now',
          },
          timestamp: '2 hours ago',
          likes: 450,
          comments: 89,
          shares: 23,
          isPinned: false,
          tags: ['discussion', 'movies'],
          isLiked: false,
          isSaved: false,
        }
      ]
    },
    {
      id: '2',
      name: 'Afrobeats Global',
      description: 'Celebrating African music worldwide. Share your favorite tracks, discover new artists, and discuss the latest in Afrobeats.',
      avatar: 'https://example.com/afrobeats.jpg',
      cover: 'https://example.com/afrobeats-cover.jpg',
      category: 'music',
      members: 890000,
      isPrivate: false,
      isVerified: true,
      createdAt: '2018',
      rules: ['Support African artists', 'Share music respectfully'],
      tags: ['afrobeats', 'music', 'africa'],
      admins: [
        {
          id: 'admin2',
          name: 'Afrobeats Curator',
          username: '@afrobeatscurator',
          isVerified: true,
          role: 'admin',
          joinDate: '2018',
          isOnline: false,
          lastActive: '1 hour ago',
        }
      ],
      isJoined: true,
      isRequested: false,
      memberRole: 'member',
      recentPosts: []
    },
    {
      id: '3',
      name: 'African Tech Innovators',
      description: 'Private community for African tech professionals, entrepreneurs, and innovators. Share insights and collaborate.',
      avatar: 'https://example.com/tech.jpg',
      cover: 'https://example.com/tech-cover.jpg',
      category: 'technology',
      members: 45000,
      isPrivate: true,
      isVerified: true,
      createdAt: '2020',
      rules: ['Professional discussions only', 'No spam', 'Respect confidentiality'],
      tags: ['technology', 'innovation', 'africa'],
      admins: [
        {
          id: 'admin3',
          name: 'Tech Lead',
          username: '@techlead',
          isVerified: true,
          role: 'admin',
          joinDate: '2020',
          isOnline: true,
          lastActive: 'now',
        }
      ],
      isJoined: false,
      isRequested: true,
      recentPosts: []
    },
    {
      id: '4',
      name: 'Comedy Central Africa',
      description: 'Where Africa comes to laugh! Share comedy skits, memes, and connect with comedians across the continent.',
      avatar: 'https://example.com/comedy.jpg',
      cover: 'https://example.com/comedy-cover.jpg',
      category: 'comedy',
      members: 567000,
      isPrivate: false,
      isVerified: false,
      createdAt: '2021',
      rules: ['Keep it funny and respectful', 'No offensive content'],
      tags: ['comedy', 'entertainment', 'africa'],
      admins: [
        {
          id: 'admin4',
          name: 'Comedy Admin',
          username: '@comedyadmin',
          isVerified: false,
          role: 'admin',
          joinDate: '2021',
          isOnline: false,
          lastActive: '3 hours ago',
        }
      ],
      isJoined: false,
      isRequested: false,
      recentPosts: []
    }
  ];

  const [groups, setGroups] = useState<CommunityGroup[]>(mockGroups);
  const [filteredGroups, setFilteredGroups] = useState<CommunityGroup[]>(mockGroups);

  useEffect(() => {
    filterGroups();
  }, [searchQuery, selectedCategory, activeTab]);

  const filterGroups = () => {
    let filtered = groups;

    if (searchQuery.trim()) {
      filtered = filtered.filter(group =>
        group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(group => group.category === selectedCategory);
    }

    if (activeTab === 'myGroups') {
      filtered = filtered.filter(group => group.isJoined);
    } else if (activeTab === 'trending') {
      filtered.sort((a, b) => b.members - a.members);
    }

    setFilteredGroups(filtered);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const handleJoinGroup = (groupId: string, isPrivate: boolean) => {
    if (isPrivate) {
      setGroups(prev =>
        prev.map(group =>
          group.id === groupId ? { ...group, isRequested: true } : group
        )
      );
    } else {
      setGroups(prev =>
        prev.map(group =>
          group.id === groupId ? { ...group, isJoined: true, members: group.members + 1 } : group
        )
      );
    }
    onJoinGroup?.(groupId, isPrivate);
  };

  const handleLeaveGroup = (groupId: string) => {
    Alert.alert(
      'Leave Group',
      'Are you sure you want to leave this group?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          onPress: () => {
            setGroups(prev =>
              prev.map(group =>
                group.id === groupId ? { ...group, isJoined: false, members: group.members - 1 } : group
              )
            );
            onLeaveGroup?.(groupId);
          }
        }
      ]
    );
  };

  const handleShareGroup = async (group: CommunityGroup) => {
    try {
      await Share.share({
        message: `Join ${group.name} on SPRED!\n\n${group.description}\n\n#${group.tags.join(' #')}`,
        title: group.name,
      });
    } catch (error) {
      console.error('Error sharing group:', error);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderCategory = (item: typeof categories[0]) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.categoryChip,
        {
          backgroundColor: selectedCategory === item.id ? item.color + '20' : colors.backgroundLight,
          borderColor: selectedCategory === item.id ? item.color : colors.border,
        }
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Icon name={item.icon || 'groups'} size={16} color={selectedCategory === item.id ? item.color : colors.textSecondary} />
      <CustomText
        style={[
          styles.categoryText,
          { color: selectedCategory === item.id ? item.color : colors.textSecondary }
        ]}
        fontSize={12} fontWeight="600"
      >
        {item.name}
      </CustomText>
    </TouchableOpacity>
  );

  const renderGroup = ({ item }: { item: CommunityGroup }) => (
    <TouchableOpacity
      style={[styles.groupCard, { backgroundColor: colors.backgroundLight }]}
      onPress={() => {
        setSelectedGroup(item);
        setShowGroupModal(true);
        onGroupPress?.(item);
      }}
      activeOpacity={0.8}
    >
      <View style={styles.groupHeader}>
        <View style={[styles.groupAvatar, { backgroundColor: colors.primary }]}>
          {item.avatar ? (
            <OptimizedImage
              source={{
              uri: item.avatar || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
            }}
              style={styles.groupAvatarImage}
              resizeMode="cover"
            />
          ) : (
            <CustomText style={styles.groupAvatarText} fontSize={20} fontWeight="bold" color="#FFFFFF">
              {item.name.charAt(0).toUpperCase()}
            </CustomText>
          )}
          {item.isVerified && (
            <Icon name={ICONS.VERIFIED} size={14} color="#4CAF50" style={styles.verifiedBadge} />
          )}
          {item.isPrivate && (
            <Icon name={ICONS.LOCK} size={12} color={colors.textSecondary} style={styles.privateBadge} />
          )}
        </View>

        <View style={styles.groupInfo}>
          <View style={styles.groupNameRow}>
            <CustomText style={[styles.groupName, { color: colors.text }]} fontSize={16} fontWeight="600">
              {item.name}
            </CustomText>
            <CustomText style={[styles.memberCount, { color: colors.textSecondary }]} fontSize={12}>
              {formatNumber(item.members)} members
            </CustomText>
          </View>
          <CustomText style={[styles.groupDescription, { color: colors.textSecondary }]} fontSize={12} numberOfLines={2}>
            {item.description}
          </CustomText>
          <View style={styles.groupTags}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <View key={index} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
                <CustomText style={[styles.tagText, { color: colors.primary }]} fontSize={10}>
                  #{tag}
                </CustomText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.groupActions}>
          {item.isJoined ? (
            <TouchableOpacity
              style={[styles.joinedButton, { backgroundColor: colors.background, borderColor: colors.primary }]}
              onPress={(e) => {
                e.stopPropagation();
                handleLeaveGroup(item.id);
              }}
            >
              <CustomText style={[styles.joinedButtonText, { color: colors.primary }]} fontSize={12} fontWeight="600">
                Joined
              </CustomText>
            </TouchableOpacity>
          ) : item.isRequested ? (
            <TouchableOpacity
              style={[styles.requestedButton, { backgroundColor: colors.backgroundLight }]}
              onPress={(e) => e.stopPropagation()}
              disabled
            >
              <CustomText style={[styles.requestedButtonText, { color: colors.textSecondary }]} fontSize={12} fontWeight="600">
                Requested
              </CustomText>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.joinButton, { backgroundColor: colors.primary }]}
              onPress={(e) => {
                e.stopPropagation();
                handleJoinGroup(item.id, item.isPrivate);
              }}
            >
              <CustomText style={styles.joinButtonText} fontSize={12} fontWeight="600" color="#FFFFFF">
                {item.isPrivate ? 'Request to Join' : 'Join'}
              </CustomText>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.groupStats}>
        <TouchableOpacity
          style={styles.statItem}
          onPress={(e) => {
            e.stopPropagation();
            handleShareGroup(item);
          }}
        >
          <Icon name={ICONS.SHARE} size={16} color={colors.textSecondary} />
          <CustomText style={[styles.statText, { color: colors.textSecondary }]} fontSize={10}>
            Share
          </CustomText>
        </TouchableOpacity>
        <View style={styles.statItem}>
          <Icon name={ICONS.CALENDAR} size={16} color={colors.textSecondary} />
          <CustomText style={[styles.statText, { color: colors.textSecondary }]} fontSize={10}>
            {item.createdAt}
          </CustomText>
        </View>
        <View style={styles.statItem}>
          <Icon name={ICONS.CATEGORY} size={16} color={colors.textSecondary} />
          <CustomText style={[styles.statText, { color: colors.textSecondary }]} fontSize={10}>
            {item.category}
          </CustomText>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name={ICONS.PEOPLE} size={24} color={colors.primary} />
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Communities
        </CustomText>
        <CustomText style={[styles.headerSubtitle, { color: colors.textSecondary }]} fontSize={12}>
          Connect with like-minded people
        </CustomText>
      </View>

      {/* Search and Create */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.backgroundLight }]}>
          <Icon name={ICONS.SEARCH} size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search communities..."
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
        <TouchableOpacity
          style={[styles.createButton, { backgroundColor: colors.primary }]}
          onPress={() => {
            setShowCreateModal(true);
            onCreateGroup?.();
          }}
        >
          <Icon name={ICONS.ADD} size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
        {(['myGroups', 'discover', 'trending'] as const).map(tab => (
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
              {tab === 'myGroups' ? 'My Groups' : tab === 'discover' ? 'Discover' : 'Trending'}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map(renderCategory)}
      </ScrollView>

      {/* Groups List */}
      <FlatList
        data={filteredGroups}
        renderItem={renderGroup}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name={ICONS.GROUP} size={48} color={colors.textSecondary} />
            <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
              No communities found
            </CustomText>
            <CustomText style={[styles.emptySubtext, { color: colors.textSecondary }]} fontSize={12}>
              Try adjusting your search or create a new community
            </CustomText>
          </View>
        }
        contentContainerStyle={styles.groupsList}
      />

      {/* Group Details Modal */}
      <Modal
        visible={showGroupModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowGroupModal(false)}
      >
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          {selectedGroup && (
            <GroupDetails
              group={selectedGroup}
              onClose={() => setShowGroupModal(false)}
              onJoinGroup={handleJoinGroup}
              onLeaveGroup={handleLeaveGroup}
              onShareGroup={handleShareGroup}
              onUserPress={onUserPress}
              onPostPress={onPostPress}
              onLikePost={onLikePost}
              onCommentPost={onCommentPost}
              onSharePost={onSharePost}
            />
          )}
        </SafeAreaView>
      </Modal>

      {/* Create Group Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowCreateModal(false)}
      >
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <CreateGroupForm
            onClose={() => setShowCreateModal(false)}
            onCreateGroup={(groupData) => {
              console.log('Create group:', groupData);
              setShowCreateModal(false);
            }}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
};

// Group Details Component
const GroupDetails: React.FC<{
  group: CommunityGroup;
  onClose: () => void;
  onJoinGroup: (groupId: string, isPrivate: boolean) => void;
  onLeaveGroup: (groupId: string) => void;
  onShareGroup: (group: CommunityGroup) => void;
  onUserPress?: (userId: string) => void;
  onPostPress?: (post: CommunityPost) => void;
  onLikePost?: (postId: string) => void;
  onCommentPost?: (postId: string) => void;
  onSharePost?: (post: CommunityPost) => void;
}> = ({
  group,
  onClose,
  onJoinGroup,
  onLeaveGroup,
  onShareGroup,
  onUserPress,
  onPostPress,
  onLikePost,
  onCommentPost,
  onSharePost,
}) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'posts' | 'members' | 'about'>('posts');

  const renderAdmin = ({ item }: { item: CommunityMember }) => (
    <TouchableOpacity
      style={[styles.adminItem, { backgroundColor: colors.backgroundLight }]}
      onPress={() => onUserPress?.(item.id)}
    >
      <View style={[styles.adminAvatar, { backgroundColor: colors.primary }]}>
        <CustomText style={styles.avatarText} fontSize={14} fontWeight="bold" color="#FFFFFF">
          {item.name.charAt(0).toUpperCase()}
        </CustomText>
        {item.isVerified && (
          <Icon name={ICONS.VERIFIED} size={12} color="#4CAF50" style={styles.verifiedBadge} />
        )}
      </View>
      <View style={styles.adminInfo}>
        <CustomText style={[styles.adminName, { color: colors.text }]} fontSize={14} fontWeight="600">
          {item.name}
        </CustomText>
        <CustomText style={[styles.adminRole, { color: colors.textSecondary }]} fontSize={12}>
          {item.role}
        </CustomText>
      </View>
      <Icon name={ICONS.CHEVRON_RIGHT} size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.groupDetailsContainer}>
      {/* Header */}
      <View style={styles.groupDetailsHeader}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color={colors.text} />
        </TouchableOpacity>
        <CustomText style={[styles.groupDetailsTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
          {group.name}
        </CustomText>
        <TouchableOpacity onPress={() => onShareGroup(group)}>
          <Icon name={ICONS.SHARE} size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover and Avatar */}
        <View style={styles.groupCoverContainer}>
          {group.cover ? (
            <OptimizedImage
              source={{
              uri: group.cover || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
            }}
              style={styles.groupCover}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.groupCoverPlaceholder, { backgroundColor: colors.backgroundLight }]} />
          )}
          <View style={[styles.groupAvatarLarge, { backgroundColor: colors.primary }]}>
            {group.avatar ? (
              <OptimizedImage
                source={{
                uri: group.avatar || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
              }}
                style={styles.groupAvatarImage}
                resizeMode="cover"
              />
            ) : (
              <CustomText style={styles.groupAvatarTextLarge} fontSize={32} fontWeight="bold" color="#FFFFFF">
                {group.name.charAt(0).toUpperCase()}
              </CustomText>
            )}
            {group.isVerified && (
              <Icon name={ICONS.VERIFIED} size={18} color="#4CAF50" style={styles.verifiedBadgeLarge} />
            )}
            {group.isPrivate && (
              <Icon name={ICONS.LOCK} size={16} color="#FFFFFF" style={styles.privateBadgeLarge} />
            )}
          </View>
        </View>

        {/* Group Info */}
        <View style={styles.groupInfoContainer}>
          <View style={styles.groupTitleRow}>
            <CustomText style={[styles.groupNameLarge, { color: colors.text }]} fontSize={24} fontWeight="bold">
              {group.name}
            </CustomText>
            {group.isJoined ? (
              <TouchableOpacity
                style={[styles.leaveButton, { backgroundColor: colors.background, borderColor: colors.primary }]}
                onPress={() => onLeaveGroup(group.id)}
              >
                <CustomText style={[styles.leaveButtonText, { color: colors.primary }]} fontSize={14} fontWeight="600">
                  Leave
                </CustomText>
              </TouchableOpacity>
            ) : group.isRequested ? (
              <TouchableOpacity
                style={[styles.requestedButtonLarge, { backgroundColor: colors.backgroundLight }]}
                disabled
              >
                <CustomText style={[styles.requestedButtonTextLarge, { color: colors.textSecondary }]} fontSize={14} fontWeight="600">
                  Requested
                </CustomText>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.joinButtonLarge, { backgroundColor: colors.primary }]}
                onPress={() => onJoinGroup(group.id, group.isPrivate)}
              >
                <CustomText style={styles.joinButtonTextLarge} fontSize={14} fontWeight="600" color="#FFFFFF">
                  {group.isPrivate ? 'Request to Join' : 'Join Group'}
                </CustomText>
              </TouchableOpacity>
            )}
          </View>

          <CustomText style={[styles.groupDescriptionLarge, { color: colors.textSecondary }]} fontSize={14}>
            {group.description}
          </CustomText>

          <View style={styles.groupStatsLarge}>
            <View style={styles.statItemLarge}>
              <CustomText style={[styles.statNumberLarge, { color: colors.text }]} fontSize={18} fontWeight="bold">
                {group.members.toLocaleString()}
              </CustomText>
              <CustomText style={[styles.statLabelLarge, { color: colors.textSecondary }]} fontSize={12}>
                Members
              </CustomText>
            </View>
            <View style={styles.statItemLarge}>
              <CustomText style={[styles.statNumberLarge, { color: colors.text }]} fontSize={18} fontWeight="bold">
                {group.recentPosts.length}
              </CustomText>
              <CustomText style={[styles.statLabelLarge, { color: colors.textSecondary }]} fontSize={12}>
                Posts
              </CustomText>
            </View>
            <View style={styles.statItemLarge}>
              <CustomText style={[styles.statNumberLarge, { color: colors.text }]} fontSize={18} fontWeight="bold">
                {group.createdAt}
              </CustomText>
              <CustomText style={[styles.statLabelLarge, { color: colors.textSecondary }]} fontSize={12}>
                Created
              </CustomText>
            </View>
          </View>

          <View style={styles.groupTagsLarge}>
            {group.tags.map((tag, index) => (
              <View key={index} style={[styles.tagLarge, { backgroundColor: colors.primary + '20' }]}>
                <CustomText style={[styles.tagTextLarge, { color: colors.primary }]} fontSize={12}>
                  #{tag}
                </CustomText>
              </View>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
          {(['posts', 'members', 'about'] as const).map(tab => (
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
                {tab === 'posts' ? 'Posts' : tab === 'members' ? 'Members' : 'About'}
              </CustomText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {activeTab === 'posts' && (
          <View style={styles.postsContainer}>
            {group.recentPosts.length > 0 ? (
              group.recentPosts.map(post => (
                <TouchableOpacity
                  key={post.id}
                  style={[styles.postItem, { backgroundColor: colors.backgroundLight }]}
                  onPress={() => onPostPress?.(post)}
                >
                  <View style={styles.postHeader}>
                    <View style={[styles.postAuthorAvatar, { backgroundColor: colors.primary }]}>
                      <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold" color="#FFFFFF">
                        {post.author.name.charAt(0).toUpperCase()}
                      </CustomText>
                    </View>
                    <View style={styles.postAuthorInfo}>
                      <CustomText style={[styles.postAuthorName, { color: colors.text }]} fontSize={14} fontWeight="600">
                        {post.author.name}
                      </CustomText>
                      <CustomText style={[styles.postTimestamp, { color: colors.textSecondary }]} fontSize={12}>
                        {post.timestamp}
                      </CustomText>
                    </View>
                  </View>
                  <CustomText style={[styles.postTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
                    {post.title}
                  </CustomText>
                  <CustomText style={[styles.postContent, { color: colors.textSecondary }]} fontSize={14}>
                    {post.content}
                  </CustomText>
                  <View style={styles.postStats}>
                    <View style={styles.postStatItem}>
                      <Icon name={ICONS.HEART} size={16} color={colors.textSecondary} />
                      <CustomText style={[styles.postStatText, { color: colors.textSecondary }]} fontSize={12}>
                        {post.likes}
                      </CustomText>
                    </View>
                    <View style={styles.postStatItem}>
                      <Icon name={ICONS.COMMENT} size={16} color={colors.textSecondary} />
                      <CustomText style={[styles.postStatText, { color: colors.textSecondary }]} fontSize={12}>
                        {post.comments}
                      </CustomText>
                    </View>
                    <View style={styles.postStatItem}>
                      <Icon name={ICONS.SHARE} size={16} color={colors.textSecondary} />
                      <CustomText style={[styles.postStatText, { color: colors.textSecondary }]} fontSize={12}>
                        {post.shares}
                      </CustomText>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyPostsContainer}>
                <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
                <CustomText style={[styles.emptyPostsText, { color: colors.textSecondary }]} fontSize={14}>
                  No posts yet
                </CustomText>
              </View>
            )}
          </View>
        )}

        {activeTab === 'members' && (
          <View style={styles.membersContainer}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Admins & Moderators
            </CustomText>
            <FlatList
              data={group.admins}
              renderItem={renderAdmin}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Members ({group.members.toLocaleString()})
            </CustomText>
            <CustomText style={[styles.membersInfo, { color: colors.textSecondary }]} fontSize={14}>
              View all members in the full app experience
            </CustomText>
          </View>
        )}

        {activeTab === 'about' && (
          <View style={styles.aboutContainer}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              About This Group
            </CustomText>
            <CustomText style={[styles.aboutDescription, { color: colors.textSecondary }]} fontSize={14}>
              {group.description}
            </CustomText>

            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Rules
            </CustomText>
            {group.rules.map((rule, index) => (
              <View key={index} style={styles.ruleItem}>
                <Icon name={ICONS.CHECK} size={16} color={colors.primary} />
                <CustomText style={[styles.ruleText, { color: colors.textSecondary }]} fontSize={14}>
                  {rule}
                </CustomText>
              </View>
            ))}

            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Group Info
            </CustomText>
            <View style={styles.infoRow}>
              <CustomText style={[styles.infoLabel, { color: colors.textSecondary }]} fontSize={14}>
                Created
              </CustomText>
              <CustomText style={[styles.infoValue, { color: colors.text }]} fontSize={14}>
                {group.createdAt}
              </CustomText>
            </View>
            <View style={styles.infoRow}>
              <CustomText style={[styles.infoLabel, { color: colors.textSecondary }]} fontSize={14}>
                Privacy
              </CustomText>
              <CustomText style={[styles.infoValue, { color: colors.text }]} fontSize={14}>
                {group.isPrivate ? 'Private' : 'Public'}
              </CustomText>
            </View>
            <View style={styles.infoRow}>
              <CustomText style={[styles.infoLabel, { color: colors.textSecondary }]} fontSize={14}>
                Category
              </CustomText>
              <CustomText style={[styles.infoValue, { color: colors.text }]} fontSize={14}>
                {group.category}
              </CustomText>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

// Create Group Form Component
const CreateGroupForm: React.FC<{
  onClose: () => void;
  onCreateGroup: (groupData: any) => void;
}> = ({ onClose, onCreateGroup }) => {
  const { colors } = useTheme();
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('entertainment');
  const [isPrivate, setIsPrivate] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const handleSubmit = () => {
    if (!groupName.trim()) {
      Alert.alert('Error', 'Please enter a group name');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    const groupData = {
      name: groupName.trim(),
      description: description.trim(),
      category,
      isPrivate,
      tags,
    };

    onCreateGroup(groupData);
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <View style={styles.createGroupContainer}>
      <View style={styles.createGroupHeader}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Icon name={ICONS.CLOSE} size={24} color={colors.text} />
        </TouchableOpacity>
        <CustomText style={[styles.createGroupTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
          Create Community
        </CustomText>
        <TouchableOpacity onPress={handleSubmit} style={styles.createButton}>
          <CustomText style={[styles.createButtonText, { color: colors.primary }]} fontSize={16} fontWeight="600">
            Create
          </CustomText>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <CustomText style={[styles.inputLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Community Name
            </CustomText>
            <TextInput
              style={[styles.textInput, { backgroundColor: colors.backgroundLight, color: colors.text }]}
              placeholder="Enter community name"
              placeholderTextColor={colors.textSecondary}
              value={groupName}
              onChangeText={setGroupName}
              maxLength={50}
            />
          </View>

          <View style={styles.inputGroup}>
            <CustomText style={[styles.inputLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Description
            </CustomText>
            <TextInput
              style={[styles.textArea, { backgroundColor: colors.backgroundLight, color: colors.text }]}
              placeholder="Describe your community"
              placeholderTextColor={colors.textSecondary}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              maxLength={500}
            />
          </View>

          <View style={styles.inputGroup}>
            <CustomText style={[styles.inputLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Category
            </CustomText>
            <View style={[styles.categorySelector, { backgroundColor: colors.backgroundLight }]}>
              <CustomText style={[styles.categoryText, { color: colors.text }]} fontSize={14}>
                {category}
              </CustomText>
              <Icon name={ICONS.CHEVRON_DOWN} size={20} color={colors.textSecondary} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <CustomText style={[styles.inputLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Privacy
            </CustomText>
            <View style={styles.privacyOptions}>
              <TouchableOpacity
                style={[
                  styles.privacyOption,
                  { backgroundColor: !isPrivate ? colors.primary : colors.backgroundLight }
                ]}
                onPress={() => setIsPrivate(false)}
              >
                <CustomText style={[styles.privacyText, { color: !isPrivate ? '#FFFFFF' : colors.text }]} fontSize={14}>
                  Public
                </CustomText>
                <CustomText style={[styles.privacyDescription, { color: !isPrivate ? '#FFFFFF' : colors.textSecondary }]} fontSize={12}>
                  Anyone can join
                </CustomText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.privacyOption,
                  { backgroundColor: isPrivate ? colors.primary : colors.backgroundLight }
                ]}
                onPress={() => setIsPrivate(true)}
              >
                <CustomText style={[styles.privacyText, { color: isPrivate ? '#FFFFFF' : colors.text }]} fontSize={14}>
                  Private
                </CustomText>
                <CustomText style={[styles.privacyDescription, { color: isPrivate ? '#FFFFFF' : colors.textSecondary }]} fontSize={12}>
                  Approval required
                </CustomText>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <CustomText style={[styles.inputLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Tags
            </CustomText>
            <View style={styles.tagInputContainer}>
              <TextInput
                style={[styles.tagInput, { backgroundColor: colors.backgroundLight, color: colors.text }]}
                placeholder="Add tags"
                placeholderTextColor={colors.textSecondary}
                value={tagInput}
                onChangeText={setTagInput}
                onSubmitEditing={addTag}
              />
              <TouchableOpacity onPress={addTag} style={styles.addTagButton}>
                <Icon name={ICONS.ADD} size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.tagsContainer}>
              {tags.map((tag, index) => (
                <View key={index} style={[styles.tagItem, { backgroundColor: colors.primary + '20' }]}>
                  <CustomText style={[styles.tagItemText, { color: colors.primary }]} fontSize={12}>
                    #{tag}
                  </CustomText>
                  <TouchableOpacity onPress={() => removeTag(tag)}>
                    <Icon name={ICONS.CLOSE} size={12} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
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
  createButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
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
  groupsList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  groupCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  groupHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  groupAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  groupAvatarImage: {
    width: '100%',
    height: '100%',
  },
  groupAvatarText: {
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  privateBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  groupInfo: {
    flex: 1,
  },
  groupNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  groupName: {
    flex: 1,
    marginRight: 8,
  },
  memberCount: {
    fontWeight: '500',
  },
  groupDescription: {
    marginBottom: 8,
    lineHeight: 16,
  },
  groupTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagText: {
    fontWeight: '600',
  },
  groupActions: {
    justifyContent: 'center',
  },
  joinedButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  joinedButtonText: {
    fontWeight: '600',
  },
  requestedButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  requestedButtonText: {
    fontWeight: '600',
  },
  joinButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  joinButtonText: {
    fontWeight: '600',
  },
  groupStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingTop: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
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
  emptySubtext: {
    marginTop: 4,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
  },
  groupDetailsContainer: {
    flex: 1,
  },
  groupDetailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 4,
  },
  groupDetailsTitle: {
    flex: 1,
    textAlign: 'center',
  },
  groupCoverContainer: {
    position: 'relative',
    height: 200,
  },
  groupCover: {
    width: '100%',
    height: '100%',
  },
  groupCoverPlaceholder: {
    width: '100%',
    height: '100%',
  },
  groupAvatarLarge: {
    position: 'absolute',
    bottom: -30,
    left: 16,
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  groupAvatarTextLarge: {
    color: '#FFFFFF',
  },
  verifiedBadgeLarge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  privateBadgeLarge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  groupInfoContainer: {
    marginTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  groupTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  groupNameLarge: {
    flex: 1,
    marginRight: 12,
  },
  leaveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  leaveButtonText: {
    fontWeight: '600',
  },
  requestedButtonLarge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  requestedButtonTextLarge: {
    fontWeight: '600',
  },
  joinButtonLarge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinButtonTextLarge: {
    fontWeight: '600',
  },
  groupDescriptionLarge: {
    marginBottom: 16,
    lineHeight: 20,
  },
  groupStatsLarge: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItemLarge: {
    alignItems: 'center',
  },
  statNumberLarge: {
    marginBottom: 4,
  },
  statLabelLarge: {
    fontWeight: '500',
  },
  groupTagsLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tagLarge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagTextLarge: {
    fontWeight: '600',
  },
  postsContainer: {
    padding: 16,
  },
  postItem: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAuthorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  postAuthorInfo: {
    flex: 1,
  },
  postAuthorName: {
    marginBottom: 2,
  },
  postTimestamp: {
    fontWeight: '500',
  },
  postTitle: {
    marginBottom: 8,
    fontWeight: '600',
  },
  postContent: {
    marginBottom: 12,
    lineHeight: 18,
  },
  postStats: {
    flexDirection: 'row',
    gap: 16,
  },
  postStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  postStatText: {
    fontWeight: '500',
  },
  emptyPostsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyPostsText: {
    marginTop: 8,
    textAlign: 'center',
  },
  membersContainer: {
    padding: 16,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  adminItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  adminAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  adminInfo: {
    flex: 1,
  },
  adminName: {
    marginBottom: 2,
  },
  adminRole: {
    fontWeight: '500',
  },
  membersInfo: {
    padding: 16,
    textAlign: 'center',
  },
  aboutContainer: {
    padding: 16,
  },
  aboutDescription: {
    marginBottom: 16,
    lineHeight: 18,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ruleText: {
    marginLeft: 8,
    lineHeight: 18,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: '500',
  },
  infoValue: {
    fontWeight: '600',
  },
  createGroupContainer: {
    flex: 1,
  },
  createGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  createGroupTitle: {
    flex: 1,
    textAlign: 'center',
  },
  formContainer: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    marginBottom: 8,
  },
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
    fontSize: 14,
  },
  textArea: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  categorySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
  },
  privacyOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  privacyOption: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  privacyText: {
    fontWeight: '600',
    marginBottom: 4,
  },
  privacyDescription: {
    textAlign: 'center',
  },
  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
    fontSize: 14,
  },
  addTagButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  tagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  tagItemText: {
    fontWeight: '600',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
});

export default Community;