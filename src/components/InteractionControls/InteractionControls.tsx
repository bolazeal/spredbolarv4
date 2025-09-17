import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { InteractionControlsProps } from '../../types';

export const InteractionControls: React.FC<InteractionControlsProps> = ({
  video,
  onLike,
  onShare,
  onComment,
  onFollow,
}) => {
  const { colors } = useTheme();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this video: ${video.title}`,
        url: video.url,
      });
    } catch (error) {
      console.error('Error sharing video:', error);
    }
  };

  const handleLike = () => {
    onLike(video.id);
  };

  const handleComment = () => {
    onComment(video.id);
  };

  const handleFollow = () => {
    onFollow(video.creator);
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <View style={styles.container}>
      {/* Creator info and follow button */}
      <View style={styles.creatorSection}>
        <View style={[styles.avatar, { backgroundColor: colors.primary500 }]}>
          <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
            {video.creator.charAt(0).toUpperCase()}
          </CustomText>
        </View>
        <TouchableOpacity
          style={[
            styles.followButton,
            {
              backgroundColor: video.isFollowing ? colors.backgroundLight : colors.primary500,
              borderColor: colors.primary500,
            },
          ]}
          onPress={handleFollow}
        >
          <Icon
            name={video.isFollowing === true ? ICONS.CHECK : ICONS.PLUS}
            size={12}
            color={video.isFollowing === true ? colors.primary500 : colors.white}
          />
        </TouchableOpacity>
      </View>

      {/* Interaction buttons */}
      <View style={styles.actionsContainer}>
        {/* Like button */}
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Icon
            name={video.isLiked === true ? ICONS.HEART : ICONS.HEART}
            size={28}
            color={video.isLiked === true ? colors.error : colors.white}
          />
          <CustomText style={[styles.actionText, { color: colors.white }]} fontSize={12}>
            {formatCount(video.likes)}
          </CustomText>
        </TouchableOpacity>

        {/* Comment button */}
        <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
          <Icon name={ICONS.MESSAGE} size={28} color={colors.white} />
          <CustomText style={[styles.actionText, { color: colors.white }]} fontSize={12}>
            Comment
          </CustomText>
        </TouchableOpacity>

        {/* Share button */}
        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Icon name={ICONS.SHARE} size={28} color={colors.white} />
          <CustomText style={[styles.actionText, { color: colors.white }]} fontSize={12}>
            Share
          </CustomText>
        </TouchableOpacity>

        {/* More options */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('More Options', 'Additional options coming soon!')}
        >
          <Icon name={ICONS.MORE_HORIZONTAL} size={28} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Video info */}
      <View style={styles.infoContainer}>
        <CustomText style={[styles.creatorName, { color: colors.white }]} fontSize={14} fontWeight="600">
          @{video.creator}
        </CustomText>
        <CustomText style={[styles.videoTitle, { color: colors.white }]} fontSize={14}>
          {video.title}
        </CustomText>
        <CustomText style={[styles.videoStats, { color: colors.textSecondary }]} fontSize={12}>
          {formatCount(video.views)} views
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    alignItems: 'center',
  },
  creatorSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  followButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsContainer: {
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 8,
  },
  actionText: {
    marginTop: 4,
    textAlign: 'center',
  },
  infoContainer: {
    position: 'absolute',
    bottom: -80,
    right: -12,
    left: -200,
    paddingHorizontal: 12,
  },
  creatorName: {
    marginBottom: 4,
  },
  videoTitle: {
    marginBottom: 4,
    lineHeight: 18,
  },
  videoStats: {
    marginBottom: 8,
  },
});