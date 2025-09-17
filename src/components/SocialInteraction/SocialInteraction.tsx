import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface SocialInteractionProps {
  contentId: string;
  contentType: 'video' | 'photo' | 'short';
  title: string;
  creator: {
    id: string;
    name: string;
    avatar?: string;
    isVerified?: boolean;
    isFollowing?: boolean;
  };
  initialStats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
    isLiked?: boolean;
    isSaved?: boolean;
  };
  onInteraction?: (type: 'like' | 'comment' | 'share' | 'follow' | 'save', data: any) => void;
  style?: any;
  compact?: boolean;
}

interface SocialStats {
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isLiked: boolean;
  isSaved: boolean;
}

export const SocialInteraction: React.FC<SocialInteractionProps> = ({
  contentId,
  contentType,
  title,
  creator,
  initialStats,
  onInteraction,
  style,
  compact = false,
}) => {
  const { colors } = useTheme();
  const [stats, setStats] = useState<SocialStats>({
    likes: initialStats.likes,
    comments: initialStats.comments,
    shares: initialStats.shares,
    views: initialStats.views,
    isLiked: initialStats.isLiked || false,
    isSaved: initialStats.isSaved || false,
  });
  const [isFollowing, setIsFollowing] = useState(creator.isFollowing || false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);

  // Animation values
  const likeScale = new Animated.Value(1);
  const heartOpacity = new Animated.Value(0);
  const buttonScale = new Animated.Value(1);

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const handleLike = () => {
    const newLikedState = !stats.isLiked;
    const newLikesCount = newLikedState ? stats.likes + 1 : stats.likes - 1;

    setStats(prev => ({
      ...prev,
      likes: newLikesCount,
      isLiked: newLikedState,
    }));

    // Animate like button
    if (newLikedState) {
      setIsAnimating(true);
      Animated.sequence([
        Animated.timing(likeScale, {
          toValue: 1.3,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(likeScale, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(() => setIsAnimating(false));

      // Show floating heart animation
      heartOpacity.setValue(1);
      Animated.timing(heartOpacity, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start();
    }

    onInteraction?.('like', {
      contentId,
      isLiked: newLikedState,
      likesCount: newLikesCount,
    });
  };

  const handleFollow = () => {
    const newFollowingState = !isFollowing;
    setIsFollowing(newFollowingState);

    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onInteraction?.('follow', {
      creatorId: creator.id,
      isFollowing: newFollowingState,
    });

    Alert.alert(
      newFollowingState ? 'Following!' : 'Unfollowed',
      newFollowingState
        ? `You are now following ${creator.name}`
        : `You unfollowed ${creator.name}`
    );
  };

  const handleComment = () => {
    setShowCommentModal(true);
    onInteraction?.('comment', { contentId });
  };

  const handleShare = () => {
    setStats(prev => ({
      ...prev,
      shares: prev.shares + 1,
    }));

    onInteraction?.('share', {
      contentId,
      title,
      sharesCount: stats.shares + 1
    });

    // For now, just show alert - in real app would open share sheet
    Alert.alert('Share', `Share "${title}" with friends!`);
  };

  const handleSave = () => {
    const newSavedState = !stats.isSaved;
    setStats(prev => ({
      ...prev,
      isSaved: newSavedState,
    }));

    onInteraction?.('save', {
      contentId,
      isSaved: newSavedState,
    });

    Alert.alert(
      newSavedState ? 'Saved!' : 'Removed',
      newSavedState
        ? 'Content saved to your library'
        : 'Content removed from your library'
    );
  };

  const renderCompactMode = () => (
    <View style={[styles.compactContainer, style]}>
      {/* Like Button */}
      <TouchableOpacity
        style={styles.compactButton}
        onPress={handleLike}
        activeOpacity={0.7}
      >
        <Animated.View style={{ transform: [{ scale: likeScale }] }}>
          <Icon
            name={ICONS.HEART}
            size={compact ? 20 : 24}
            color={stats.isLiked ? '#FF1744' : colors.textSecondary}
          />
        </Animated.View>
        <CustomText
          style={[styles.compactText, { color: stats.isLiked ? '#FF1744' : colors.textSecondary }]}
          fontSize={12}
        >
          {formatCount(stats.likes)}
        </CustomText>
      </TouchableOpacity>

      {/* Comment Button */}
      <TouchableOpacity
        style={styles.compactButton}
        onPress={handleComment}
        activeOpacity={0.7}
      >
        <Icon name={ICONS.COMMENT} size={compact ? 20 : 24} color={colors.textSecondary} />
        <CustomText style={[styles.compactText, { color: colors.textSecondary }]} fontSize={12}>
          {formatCount(stats.comments)}
        </CustomText>
      </TouchableOpacity>

      {/* Share Button */}
      <TouchableOpacity
        style={styles.compactButton}
        onPress={handleShare}
        activeOpacity={0.7}
      >
        <Icon name={ICONS.SHARE} size={compact ? 20 : 24} color={colors.textSecondary} />
        <CustomText style={[styles.compactText, { color: colors.textSecondary }]} fontSize={12}>
          {formatCount(stats.shares)}
        </CustomText>
      </TouchableOpacity>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.compactButton}
        onPress={handleSave}
        activeOpacity={0.7}
      >
        <Icon
          name={stats.isSaved ? ICONS.BOOKMARK : 'bookmark-border'}
          size={compact ? 20 : 24}
          color={stats.isSaved ? '#FFC107' : colors.textSecondary}
        />
      </TouchableOpacity>
    </View>
  );

  const renderFullMode = () => (
    <View style={[styles.fullContainer, style]}>
      {/* Creator Section */}
      <View style={styles.creatorSection}>
        <View style={styles.creatorInfo}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
              {creator.name.charAt(0).toUpperCase()}
            </CustomText>
            {creator.isVerified && (
              <Icon name={ICONS.CHECK_CIRCLE} size={14} color="#4CAF50" style={styles.verifiedBadge} />
            )}
          </View>
          <View style={styles.creatorDetails}>
            <CustomText style={[styles.creatorName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {creator.name}
            </CustomText>
            <CustomText style={[styles.viewCount, { color: colors.textSecondary }]} fontSize={12}>
              {formatCount(stats.views)} views
            </CustomText>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={[
              styles.followButton,
              {
                backgroundColor: isFollowing ? colors.background : colors.primary,
                borderColor: colors.primary,
              },
            ]}
            onPress={handleFollow}
          >
            <CustomText
              style={[
                styles.followButtonText,
                { color: isFollowing ? colors.primary : '#FFFFFF' }
              ]}
              fontSize={12}
              fontWeight="600"
            >
              {isFollowing ? 'Following' : 'Follow'}
            </CustomText>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Title */}
      <CustomText style={[styles.title, { color: colors.text }]} fontSize={14} numberOfLines={2}>
        {title}
      </CustomText>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        {/* Like */}
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Animated.View style={{ transform: [{ scale: likeScale }] }}>
            <Icon
              name={ICONS.HEART}
              size={28}
              color={stats.isLiked ? '#FF1744' : colors.text}
            />
          </Animated.View>
          <CustomText style={[styles.actionText, { color: stats.isLiked ? '#FF1744' : colors.text }]} fontSize={12}>
            {formatCount(stats.likes)}
          </CustomText>
        </TouchableOpacity>

        {/* Comment */}
        <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
          <Icon name={ICONS.COMMENT} size={28} color={colors.text} />
          <CustomText style={[styles.actionText, { color: colors.text }]} fontSize={12}>
            {formatCount(stats.comments)}
          </CustomText>
        </TouchableOpacity>

        {/* Share */}
        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Icon name={ICONS.SHARE} size={28} color={colors.text} />
          <CustomText style={[styles.actionText, { color: colors.text }]} fontSize={12}>
            {formatCount(stats.shares)}
          </CustomText>
        </TouchableOpacity>

        {/* Save */}
        <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
          <Icon
            name={stats.isSaved ? ICONS.BOOKMARK : 'bookmark-border'}
            size={28}
            color={stats.isSaved ? '#FFC107' : colors.text}
          />
        </TouchableOpacity>

        {/* More */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('More Options', 'Additional features coming soon!')}
        >
          <Icon name={ICONS.MORE_HORIZONTAL} size={28} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Floating Heart Animation */}
      <Animated.View style={[styles.floatingHeart, { opacity: heartOpacity }]}>
        <Icon name={ICONS.HEART} size={40} color="#FF1744" />
      </Animated.View>
    </View>
  );

  return (
    <View>
      {compact ? renderCompactMode() : renderFullMode()}
    </View>
  );
};

const styles = StyleSheet.create({
  compactContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 25,
  },
  compactButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  compactText: {
    marginTop: 2,
    fontWeight: '500',
  },
  fullContainer: {
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 12,
  },
  creatorSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  creatorInfo: {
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
    borderRadius: 10,
    padding: 2,
  },
  creatorDetails: {
    flex: 1,
  },
  creatorName: {
    marginBottom: 2,
  },
  viewCount: {
    fontWeight: '500',
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  followButtonText: {
    fontWeight: '600',
  },
  title: {
    marginBottom: 16,
    lineHeight: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    minWidth: 50,
  },
  actionText: {
    marginTop: 4,
    fontWeight: '500',
  },
  floatingHeart: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    zIndex: 1000,
  },
});

export default SocialInteraction;