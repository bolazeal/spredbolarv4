import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ImageBackground,
  Share,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { CustomText } from '../CustomText/CustomText';
import Icon from '../Icon/Icon';
import { ICONS } from '../../constants/icons';
import { SocialInteraction } from '../SocialInteraction/SocialInteraction';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import { LiveRating } from '../LiveRating/LiveRating';

interface UserProfile {
  id: string;
  name: string;
  username: string;
  bio: string;
  avatar?: string;
  coverImage?: string;
  isVerified: boolean;
  isFollowing: boolean;
  followers: number;
  following: number;
  posts: number;
  joinDate: string;
  location?: string;
  website?: string;
  stats: {
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    totalShares: number;
  };
  achievements: string[];
  contentCategories: string[];
}

interface UserContent {
  id: string;
  title: string;
  thumbnail: string;
  type: 'video' | 'photo' | 'short';
  views: number;
  likes: number;
  comments: number;
  timestamp: string;
  duration?: string;
}

interface UserProfileProps {
  userId: string;
  isOwnProfile?: boolean;
  onFollowPress?: (userId: string, isFollowing: boolean) => void;
  onMessagePress?: (userId: string) => void;
  onContentPress?: (contentId: string) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  userId,
  isOwnProfile = false,
  onFollowPress,
  onMessagePress,
  onContentPress,
}) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'posts' | 'liked' | 'saved'>('posts');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [userContent, setUserContent] = useState<UserContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showStatsModal, setShowStatsModal] = useState(false);

  // Mock user profile data
  const mockUser: UserProfile = {
    id: userId,
    name: 'Nollywood Star',
    username: '@nollywoodstar',
    bio: '🎬 Actor | Filmmaker | Content Creator\n🌍 Bringing African stories to the world\n🏆 Award-winning performances\n📸 Behind the scenes content',
    avatar: undefined,
    coverImage: 'https://example.com/cover.jpg',
    isVerified: true,
    isFollowing: false,
    followers: 125000,
    following: 450,
    posts: 89,
    joinDate: 'March 2021',
    location: 'Lagos, Nigeria',
    website: 'www.nollywoodstar.com',
    stats: {
      totalViews: 2450000,
      totalLikes: 485000,
      totalComments: 67000,
      totalShares: 89000,
    },
    achievements: [
      'Top Creator 2023',
      'Verified Artist',
      'Trending Now',
      'Rising Star'
    ],
    contentCategories: ['Drama', 'Comedy', 'Behind the Scenes', 'Lifestyle']
  };

  // Mock user content
  const mockContent: UserContent[] = [
    {
      id: '1',
      title: 'Behind the Scenes: New Movie',
      thumbnail: 'https://example.com/thumbnail1.jpg',
      type: 'video',
      views: 125000,
      likes: 8500,
      comments: 450,
      timestamp: '2 days ago',
      duration: '2:45'
    },
    {
      id: '2',
      title: 'Comedy Skit Gone Wrong',
      thumbnail: 'https://example.com/thumbnail2.jpg',
      type: 'short',
      views: 89000,
      likes: 6200,
      comments: 320,
      timestamp: '1 week ago',
      duration: '0:45'
    },
    {
      id: '3',
      title: 'Movie Premiere Night',
      thumbnail: 'https://example.com/thumbnail3.jpg',
      type: 'photo',
      views: 67000,
      likes: 4300,
      comments: 210,
      timestamp: '2 weeks ago'
    },
    {
      id: '4',
      title: 'Acting Tips & Tricks',
      thumbnail: 'https://example.com/thumbnail4.jpg',
      type: 'video',
      views: 234000,
      likes: 15600,
      comments: 890,
      timestamp: '3 weeks ago',
      duration: '8:12'
    },
    {
      id: '5',
      title: 'Daily Life Update',
      thumbnail: 'https://example.com/thumbnail5.jpg',
      type: 'photo',
      views: 45000,
      likes: 2800,
      comments: 150,
      timestamp: '1 month ago'
    },
    {
      id: '6',
      title: 'Q&A Session',
      thumbnail: 'https://example.com/thumbnail6.jpg',
      type: 'video',
      views: 156000,
      likes: 9800,
      comments: 560,
      timestamp: '1 month ago',
      duration: '15:30'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUser(mockUser);
      setUserContent(mockContent);
      setLoading(false);
    }, 1000);
  }, [userId]);

  const handleFollow = () => {
    if (!user) return;

    const newFollowingState = !user.isFollowing;
    setUser(prev => prev ? { ...prev, isFollowing: newFollowingState } : null);

    onFollowPress?.(userId, newFollowingState);

    Alert.alert(
      newFollowingState ? 'Following!' : 'Unfollowed',
      newFollowingState
        ? `You are now following ${user.name}`
        : `You unfollowed ${user.name}`
    );
  };

  const handleMessage = () => {
    onMessagePress?.(userId);
  };

  const handleShare = async () => {
    if (!user) return;

    try {
      await Share.share({
        message: `Check out ${user.name}'s profile on SPRED! ${user.username}`,
        url: `spred://profile/${userId}`,
      });
    } catch (error) {
      console.error('Error sharing profile:', error);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderAchievement = (achievement: string, index: number) => (
    <View key={index} style={[styles.achievementBadge, { backgroundColor: colors.primary + '20' }]}>
      <Icon name={ICONS.STAR} size={16} color={colors.primary} />
      <CustomText style={[styles.achievementText, { color: colors.primary }]} fontSize={12} fontWeight="600">
        {achievement}
      </CustomText>
    </View>
  );

  const renderContentItem = ({ item }: { item: UserContent }) => (
    <TouchableOpacity
      style={styles.contentItem}
      onPress={() => onContentPress?.(item.id)}
      activeOpacity={0.8}
    >
      <OptimizedImage
        source={{ uri: item.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image' }}
        style={styles.contentThumbnail}
        resizeMode="cover"
      />
      <View style={styles.contentOverlay}>
        {item.type === 'video' && (
          <View style={styles.videoIndicator}>
            <Icon name={ICONS.PLAY} size={12} color="#FFFFFF" />
            <CustomText style={styles.videoDuration} fontSize={10} color="#FFFFFF">
              {item.duration}
            </CustomText>
          </View>
        )}
        <View style={styles.contentStats}>
          <Icon name={ICONS.EYE} size={10} color="#FFFFFF" />
          <CustomText style={styles.statText} fontSize={10} color="#FFFFFF">
            {formatNumber(item.views)}
          </CustomText>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <Icon name={ICONS.LOADER} size={48} color={colors.primary} />
        </View>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Icon name={ICONS.ALERT_CIRCLE} size={48} color={colors.error} />
          <CustomText style={[styles.errorText, { color: colors.text }]} fontSize={16}>
            User not found
          </CustomText>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover Image */}
        <ImageBackground
          source={user.coverImage ? { uri: user.coverImage } : require('../../../assets/logo.png')}
          style={styles.coverImage}
          imageStyle={styles.coverImageStyle}
        >
          <View style={styles.coverOverlay}>
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton}>
              <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Share Button */}
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
              <Icon name={ICONS.SHARE} size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          {/* Avatar */}
          <View style={[styles.avatarContainer, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={24} fontWeight="bold">
              {user.name.charAt(0).toUpperCase()}
            </CustomText>
            {user.isVerified && (
              <View style={styles.verifiedBadge}>
                <Icon name={ICONS.CHECK_CIRCLE} size={16} color="#4CAF50" />
              </View>
            )}
          </View>

          {/* User Details */}
          <View style={styles.userDetails}>
            <View style={styles.nameRow}>
              <CustomText style={[styles.userName, { color: colors.text }]} fontSize={24} fontWeight="bold">
                {user.name}
              </CustomText>
              {user.isVerified && (
                <Icon name={ICONS.VERIFIED} size={20} color="#4CAF50" style={styles.verifiedIcon} />
              )}
            </View>
            <CustomText style={[styles.username, { color: colors.textSecondary }]} fontSize={14}>
              {user.username}
            </CustomText>

            {/* Bio */}
            <CustomText style={[styles.bio, { color: colors.text }]} fontSize={14}>
              {user.bio}
            </CustomText>

            {/* Additional Info */}
            <View style={styles.additionalInfo}>
              {user.location && (
                <View style={styles.infoRow}>
                  <Icon name={ICONS.LOCATION_ON} size={14} color={colors.textSecondary} />
                  <CustomText style={[styles.infoText, { color: colors.textSecondary }]} fontSize={12}>
                    {user.location}
                  </CustomText>
                </View>
              )}
              {user.website && (
                <View style={styles.infoRow}>
                  <Icon name={ICONS.LINK} size={14} color={colors.textSecondary} />
                  <CustomText style={[styles.infoText, { color: colors.primary }]} fontSize={12}>
                    {user.website}
                  </CustomText>
                </View>
              )}
              <View style={styles.infoRow}>
                <Icon name={ICONS.CALENDAR_TODAY} size={14} color={colors.textSecondary} />
                <CustomText style={[styles.infoText, { color: colors.textSecondary }]} fontSize={12}>
                  Joined {user.joinDate}
                </CustomText>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {!isOwnProfile && (
              <>
                <TouchableOpacity
                  style={[
                    styles.followButton,
                    {
                      backgroundColor: user.isFollowing ? colors.background : colors.primary,
                      borderColor: colors.primary,
                    }
                  ]}
                  onPress={handleFollow}
                >
                  <CustomText
                    style={[
                      styles.followButtonText,
                      { color: user.isFollowing ? colors.primary : '#FFFFFF' }
                    ]}
                    fontSize={14} fontWeight="600"
                  >
                    {user.isFollowing ? 'Following' : 'Follow'}
                  </CustomText>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.messageButton, { borderColor: colors.primary }]}
                  onPress={handleMessage}
                >
                  <Icon name={ICONS.MESSAGE} size={20} color={colors.primary} />
                  <CustomText style={[styles.messageButtonText, { color: colors.primary }]} fontSize={14}>
                    Message
                  </CustomText>
                </TouchableOpacity>
              </>
            )}
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <TouchableOpacity style={styles.statItem} onPress={() => setShowStatsModal(true)}>
              <CustomText style={[styles.statNumber, { color: colors.text }]} fontSize={16} fontWeight="bold">
                {formatNumber(user.posts)}
              </CustomText>
              <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
                Posts
              </CustomText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem} onPress={() => setShowStatsModal(true)}>
              <CustomText style={[styles.statNumber, { color: colors.text }]} fontSize={16} fontWeight="bold">
                {formatNumber(user.followers)}
              </CustomText>
              <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
                Followers
              </CustomText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem} onPress={() => setShowStatsModal(true)}>
              <CustomText style={[styles.statNumber, { color: colors.text }]} fontSize={16} fontWeight="bold">
                {formatNumber(user.following)}
              </CustomText>
              <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
                Following
              </CustomText>
            </TouchableOpacity>
          </View>

          {/* Achievements */}
          <View style={styles.achievementsContainer}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Achievements
            </CustomText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.achievementsList}>
                {user.achievements.map(renderAchievement)}
              </View>
            </ScrollView>
          </View>

          {/* Content Categories */}
          <View style={styles.categoriesContainer}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Content Categories
            </CustomText>
            <View style={styles.categoriesList}>
              {user.contentCategories.map((category, index) => (
                <View key={index} style={[styles.categoryChip, { backgroundColor: colors.primary + '20' }]}>
                  <CustomText style={[styles.categoryText, { color: colors.primary }]} fontSize={12}>
                    {category}
                  </CustomText>
                </View>
              ))}
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            {(['posts', 'liked', 'saved'] as const).map(tab => (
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

          {/* Content Grid */}
          <View style={styles.contentContainer}>
            <FlatList
              data={userContent}
              renderItem={renderContentItem}
              keyExtractor={item => item.id}
              numColumns={3}
              scrollEnabled={false}
              ListEmptyComponent={
                <View style={styles.emptyContent}>
                  <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
                  <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                    No {activeTab} content yet
                  </CustomText>
                </View>
              }
            />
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: 16,
  },
  coverImage: {
    height: 200,
    width: '100%',
  },
  coverImageStyle: {
    resizeMode: 'cover',
  },
  coverOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'space-between',
    padding: 16,
    flexDirection: 'row',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    padding: 16,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 2,
  },
  userDetails: {
    marginTop: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    marginRight: 8,
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  username: {
    marginBottom: 8,
  },
  bio: {
    lineHeight: 20,
    marginBottom: 12,
  },
  additionalInfo: {
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  followButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  followButtonText: {
    fontWeight: '600',
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
  },
  messageButtonText: {
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    marginBottom: 4,
  },
  statLabel: {
    fontWeight: '500',
  },
  achievementsContainer: {
    marginTop: 20,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  achievementsList: {
    flexDirection: 'row',
    gap: 8,
  },
  achievementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F45303',
    gap: 4,
  },
  achievementText: {
    fontWeight: '600',
  },
  categoriesContainer: {
    marginTop: 20,
  },
  categoriesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F45303',
  },
  categoryText: {
    fontWeight: '600',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginTop: 20,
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
  contentContainer: {
    marginTop: 16,
  },
  contentItem: {
    flex: 1,
    aspectRatio: 1,
    margin: 1,
    position: 'relative',
  },
  contentThumbnail: {
    width: '100%',
    height: '100%',
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  videoDuration: {
    marginLeft: 2,
  },
  contentStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  statText: {
    marginLeft: 2,
  },
  emptyContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default UserProfile;