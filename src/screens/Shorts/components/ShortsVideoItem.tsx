import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Animated,
  Dimensions,
} from 'react-native';
import { Icon } from '../../../components/Icon/Icon';
import { ICONS } from '../../../constants/icons';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

interface ShortsVideoItemProps {
  item: any;
  index: number;
  currentIndex: number;
  onLike: (id: string) => void;
  onFollow: (id: string) => void;
  onPress: (id: string) => void;
  likeAnimation: Animated.Value;
}

const ShortsVideoItem: React.FC<ShortsVideoItemProps> = ({
  item,
  index,
  currentIndex,
  onLike,
  onFollow,
  onPress,
  likeAnimation,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<any>(null);
  const isActive = index === currentIndex;

  // Autoplay when active
  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isActive]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  // Using a placeholder for now since we don't have actual video URLs for the feed
  return (
    <TouchableOpacity 
      style={styles.videoContainer}
      onPress={() => onPress(item.id)}
      activeOpacity={0.9}
    >
      {/* Full Screen Video Background */}
      <View style={styles.videoBackground}>
        <View style={styles.videoPlaceholder}>
          <Icon name={ICONS.PLAY_CIRCLE} size={80} color="#F45303" style={styles.playIcon} />
          <Text style={styles.videoTitle}>{item.title}</Text>
        </View>
        
        {/* Gradient Overlay */}
        <View style={styles.gradientOverlay} />
      </View>

      {/* Right Side Actions */}
      <View style={styles.rightActions}>
        {/* Creator Avatar */}
        <TouchableOpacity 
          style={styles.avatarContainer}
          onPress={() => onFollow(item.id)}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>{item.avatar}</Text>
          </View>
          {!item.isFollowing && (
            <View style={styles.followButton}>
              <Icon name={ICONS.PLUS} size={14} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>

        {/* Like Button */}
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => onLike(item.id)}
        >
          <Animated.View style={{ transform: [{ scale: likeAnimation }] }}>
            <Icon 
              name={item.isLiked ? ICONS.HEART : ICONS.HEART_OUTLINE} 
              size={28} 
              color={item.isLiked ? '#FF3040' : '#FFFFFF'} 
              style={styles.actionIcon}
            />
          </Animated.View>
          <Text style={styles.actionCount}>{formatNumber(item.likes)}</Text>
        </TouchableOpacity>

        {/* Comment Button */}
        <TouchableOpacity style={styles.actionButton}>
          <Icon name={ICONS.COMMENT} size={28} color="#FFFFFF" style={styles.actionIcon} />
          <Text style={styles.actionCount}>{formatNumber(item.comments)}</Text>
        </TouchableOpacity>

        {/* Share Button */}
        <TouchableOpacity style={styles.actionButton}>
          <Icon name={ICONS.SHARE} size={28} color="#FFFFFF" style={styles.actionIcon} />
          <Text style={styles.actionCount}>{formatNumber(item.shares)}</Text>
        </TouchableOpacity>

        {/* More Options */}
        <TouchableOpacity style={styles.actionButton}>
          <Icon name={ICONS.MORE_VERTICAL} size={28} color="#FFFFFF" style={styles.actionIcon} />
        </TouchableOpacity>
      </View>

      {/* Bottom Info */}
      <View style={styles.bottomInfo}>
        <View style={styles.creatorInfo}>
          <Text style={styles.creatorName}>@{item.creator}</Text>
          {!item.isFollowing && (
            <TouchableOpacity 
              style={styles.followTextButton}
              onPress={() => onFollow(item.id)}
            >
              <Text style={styles.followText}>• Follow</Text>
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.description} numberOfLines={3}>
          {item.description}
        </Text>
        <Text style={styles.musicInfo}>
          <Icon name={ICONS.MUSIC} size={14} color="#FFFFFF" /> Original Sound - {item.creator} • 0:15
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    width: screenWidth,
    height: screenHeight,
    position: 'relative',
  },
  videoBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1a1a1a',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  playIcon: {
    marginBottom: 16,
  },
  videoTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  rightActions: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    alignItems: 'center',
    gap: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  followButton: {
    position: 'absolute',
    bottom: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F45303',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: {

  },
  actionCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 80,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  creatorName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  followTextButton: {
    marginLeft: 8,
  },
  followText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    marginBottom: 8,
  },
  musicInfo: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default ShortsVideoItem;