import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { SocialInteraction } from '../SocialInteraction/SocialInteraction';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  isVerified?: boolean;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  timestamp: string;
  location?: string;
  stats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
    isLiked: boolean;
    isSaved: boolean;
  };
  tags?: string[];
}

interface SocialFeedProps {
  posts?: SocialPost[];
  onPostPress?: (postId: string) => void;
  onUserPress?: (userId: string) => void;
  onHashtagPress?: (hashtag: string) => void;
  refreshable?: boolean;
  showHeader?: boolean;
}

export const SocialFeed: React.FC<SocialFeedProps> = ({
  posts = [],
  onPostPress,
  onUserPress,
  onHashtagPress,
  refreshable = true,
  showHeader = true,
}) => {
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedPosts, setFeedPosts] = useState<SocialPost[]>([]);

  // Mock social posts data
  const mockPosts: SocialPost[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'Nollywood Star',
      userAvatar: undefined,
      isVerified: true,
      content: 'Just wrapped up filming an amazing scene! Can\'t wait for you all to see it. 🎬✨ #Nollywood #NewMovie',
      mediaUrl: 'https://example.com/post1.jpg',
      mediaType: 'image',
      timestamp: '2 hours ago',
      location: 'Lagos, Nigeria',
      stats: {
        likes: 1247,
        comments: 89,
        shares: 45,
        views: 5432,
        isLiked: true,
        isSaved: false,
      },
      tags: ['Nollywood', 'NewMovie'],
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Comedy Central NG',
      userAvatar: undefined,
      isVerified: true,
      content: 'New skit dropping tomorrow! Get ready to laugh your hearts out 😂🤣 Who\'s excited?',
      mediaUrl: 'https://example.com/video1.mp4',
      mediaType: 'video',
      timestamp: '4 hours ago',
      stats: {
        likes: 892,
        comments: 156,
        shares: 78,
        views: 8765,
        isLiked: false,
        isSaved: true,
      },
      tags: ['comedy', 'skit'],
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'African Music Hub',
      userAvatar: undefined,
      isVerified: true,
      content: '🎵 New music alert! Check out this amazing collaboration between top African artists. The future of African music is bright! 🌍🎶',
      mediaUrl: 'https://example.com/music1.jpg',
      mediaType: 'image',
      timestamp: '6 hours ago',
      stats: {
        likes: 2156,
        comments: 234,
        shares: 189,
        views: 12345,
        isLiked: false,
        isSaved: false,
      },
      tags: ['music', 'africa', 'collaboration'],
    },
    {
      id: '4',
      userId: 'user4',
      userName: 'Movie Buff',
      userAvatar: undefined,
      isVerified: false,
      content: 'Just watched the latest SPRED original and I\'m blown away! The cinematography, the acting, everything was perfect. Kudos to the team! 🎭👏',
      timestamp: '8 hours ago',
      stats: {
        likes: 456,
        comments: 67,
        shares: 23,
        views: 2341,
        isLiked: true,
        isSaved: true,
      },
      tags: ['review', 'SPRED'],
    },
    {
      id: '5',
      userId: 'user5',
      userName: 'Behind the Scenes',
      userAvatar: undefined,
      isVerified: true,
      content: 'Exclusive BTS footage from our latest production! See what goes into making magic happen on set 🎬✨',
      mediaUrl: 'https://example.com/bts1.mp4',
      mediaType: 'video',
      timestamp: '1 day ago',
      location: 'Abuja, Nigeria',
      stats: {
        likes: 3456,
        comments: 445,
        shares: 267,
        views: 23456,
        isLiked: false,
        isSaved: false,
      },
      tags: ['BTS', 'filmmaking'],
    },
  ];

  useEffect(() => {
    if (posts.length > 0) {
      setFeedPosts(posts);
    } else {
      setFeedPosts(mockPosts);
    }
  }, [posts]);

  const handleRefresh = async () => {
    if (!refreshable) return;

    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const handleLoadMore = async () => {
    if (loading) return;

    setLoading(true);
    // Simulate loading more posts
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Add more mock posts
    const newPosts: SocialPost[] = [
      {
        id: `post-${Date.now()}`,
        userId: 'user6',
        userName: 'Fashion Forward',
        userAvatar: undefined,
        isVerified: false,
        content: 'African fashion is taking over the world! 🌍👗 What do you think of these traditional meets modern looks?',
        mediaUrl: 'https://example.com/fashion1.jpg',
        mediaType: 'image',
        timestamp: 'Just now',
        stats: {
          likes: 0,
          comments: 0,
          shares: 0,
          views: 0,
          isLiked: false,
          isSaved: false,
        },
        tags: ['fashion', 'africa'],
      },
    ];

    setFeedPosts(prev => [...prev, ...newPosts]);
    setLoading(false);
  };

  const handleSocialInteraction = (type: string, data: any) => {
    console.log('Social interaction:', type, data);

    // Update the post stats locally
    setFeedPosts(prev =>
      prev.map(post => {
        if (post.id === data.contentId) {
          return {
            ...post,
            stats: {
              ...post.stats,
              ...(type === 'like' && {
                likes: data.likesCount,
                isLiked: data.isLiked,
              }),
              ...(type === 'comment' && {
                comments: data.commentsCount,
              }),
              ...(type === 'share' && {
                shares: data.sharesCount,
              }),
              ...(type === 'save' && {
                isSaved: data.isSaved,
              }),
            },
          };
        }
        return post;
      })
    );
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  const renderHashtag = (tag: string) => (
    <TouchableOpacity
      key={tag}
      style={styles.hashtag}
      onPress={() => onHashtagPress?.(tag)}
    >
      <CustomText style={[styles.hashtagText, { color: colors.primary }]} fontSize={12}>
        #{tag}
      </CustomText>
    </TouchableOpacity>
  );

  const renderPost = ({ item: post }: { item: SocialPost }) => (
    <View style={[styles.postContainer, { backgroundColor: colors.background }]}>
      {/* User Header */}
      <View style={styles.postHeader}>
        <TouchableOpacity
          style={styles.userHeader}
          onPress={() => onUserPress?.(post.userId)}
        >
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
              {post.userName.charAt(0).toUpperCase()}
            </CustomText>
            {post.isVerified && (
              <Icon name={ICONS.CHECK_CIRCLE} size={14} color="#4CAF50" style={styles.verifiedBadge} />
            )}
          </View>
          <View style={styles.userInfo}>
            <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {post.userName}
            </CustomText>
            <View style={styles.postMeta}>
              <CustomText style={[styles.timestamp, { color: colors.textSecondary }]} fontSize={12}>
                {formatTimestamp(post.timestamp)}
              </CustomText>
              {post.location && (
                <>
                  <CustomText style={styles.metaSeparator} fontSize={12}>•</CustomText>
                  <Icon name={ICONS.LOCATION_ON} size={12} color={colors.textSecondary} />
                  <CustomText style={[styles.location, { color: colors.textSecondary }]} fontSize={12}>
                    {post.location}
                  </CustomText>
                </>
              )}
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton}>
          <Icon name={ICONS.MORE_HORIZONTAL} size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      {post.content && (
        <TouchableOpacity
          style={styles.contentContainer}
          onPress={() => onPostPress?.(post.id)}
          activeOpacity={0.8}
        >
          <CustomText style={[styles.contentText, { color: colors.text }]} fontSize={14}>
            {post.content}
          </CustomText>
        </TouchableOpacity>
      )}

      {/* Media */}
      {post.mediaUrl && (
        <TouchableOpacity
          style={styles.mediaContainer}
          onPress={() => onPostPress?.(post.id)}
          activeOpacity={0.8}
        >
          <OptimizedImage
            source={{ uri: post.mediaUrl || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image' }}
            style={styles.mediaImage}
            resizeMode="cover"
          />
          {post.mediaType === 'video' && (
            <View style={styles.videoOverlay}>
              <Icon name={ICONS.PLAY} size={32} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>
      )}

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {post.tags.map(renderHashtag)}
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsContainer}>
        <CustomText style={[styles.statsText, { color: colors.textSecondary }]} fontSize={12}>
          {post.stats.views > 0 && `${post.stats.views.toLocaleString()} views • `}
          {post.stats.likes > 0 && `${post.stats.likes.toLocaleString()} likes • `}
          {post.stats.comments > 0 && `${post.stats.comments} comments`}
        </CustomText>
      </View>

      {/* Social Interaction */}
      <SocialInteraction
        contentId={post.id}
        contentType={post.mediaType || 'photo'}
        title={post.content.substring(0, 50) + (post.content.length > 50 ? '...' : '')}
        creator={{
          id: post.userId,
          name: post.userName,
          isVerified: post.isVerified,
          isFollowing: false,
        }}
        initialStats={post.stats}
        onInteraction={handleSocialInteraction}
        compact={true}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={feedPosts}
        renderItem={renderPost}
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
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
            <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={16}>
              No posts yet
            </CustomText>
            <CustomText style={[styles.emptySubtext, { color: colors.textSecondary }]} fontSize={14}>
              Follow creators to see their posts here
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
  postContainer: {
    marginBottom: 8,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  userName: {
    marginBottom: 2,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontWeight: '500',
  },
  metaSeparator: {
    marginHorizontal: 4,
  },
  location: {
    marginLeft: 4,
    fontWeight: '500',
  },
  moreButton: {
    padding: 4,
  },
  contentContainer: {
    marginBottom: 12,
  },
  contentText: {
    lineHeight: 20,
  },
  mediaContainer: {
    position: 'relative',
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  mediaImage: {
    width: '100%',
    height: 300,
  },
  videoOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -16 }, { translateY: -16 }],
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  hashtag: {
    marginRight: 8,
  },
  hashtagText: {
    fontWeight: '600',
  },
  statsContainer: {
    marginBottom: 12,
  },
  statsText: {
    fontWeight: '500',
  },
  loadingContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default SocialFeed;