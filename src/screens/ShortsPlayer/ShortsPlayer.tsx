import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  PanResponder,
  FlatList,
} from 'react-native';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// More reliable test video URLs
const TEST_VIDEOS = [
  {
    id: '1',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    title: 'Beach Volleyball Epic Rally',
    creator: 'sportsfan24',
    avatar: '🏐',
    likes: 12500,
    comments: 234,
    shares: 89,
    isLiked: false,
    description: 'This 5-minute rally had everyone on the edge of their seats! What a match! #beachvolleyball #sports #epic'
  },
  {
    id: '2',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    title: '5-Minute Healthy Breakfast Recipe',
    creator: 'healthyguru',
    avatar: '🥑',
    likes: 45000,
    comments: 1200,
    shares: 567,
    isLiked: true,
    description: 'Quick, nutritious breakfast that takes less than 5 minutes to make! Perfect for busy mornings. #healthy #breakfast #recipe'
  },
  {
    id: '3',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    title: 'Golden Retriever Puppies Playing',
    creator: 'puppylover',
    avatar: '🐶',
    likes: 89000,
    comments: 2100,
    shares: 890,
    isLiked: false,
    description: 'Watch these adorable golden retriever puppies play in the park! Pure joy 😍 #puppies #goldenretriever #cute'
  },
  {
    id: '4',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    title: 'Street Food Tour in Bangkok',
    creator: 'foodieadventures',
    avatar: '🍜',
    likes: 156000,
    comments: 3400,
    shares: 1200,
    isLiked: true,
    description: 'Exploring the amazing street food scene in Bangkok! Which dish should I try next? #streetfood #bangkok #travel'
  },
  {
    id: '5',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    title: 'DIY Room Decor on a Budget',
    creator: 'craftyqueen',
    avatar: '💡',
    likes: 67000,
    comments: 890,
    shares: 445,
    isLiked: false,
    description: 'Transform your room with these budget-friendly DIY decor ideas! #diy #roomdecor #budgetdecor'
  },
];

const ShortsPlayer = ({ route, navigation }: any) => {
  const { videoId } = route.params || {};
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const videoRefs = useRef<{[key: string]: any}>({});
  const navigationRef = useNavigation();

  // Find the starting video index
  useEffect(() => {
    if (videoId) {
      const startIndex = TEST_VIDEOS.findIndex(video => video.id === videoId);
      if (startIndex !== -1) {
        setCurrentVideoIndex(startIndex);
        // Scroll to the specific video
        setTimeout(() => {
          flatListRef.current?.scrollToIndex({ index: startIndex, animated: false });
        }, 100);
      }
    } else {
      // When accessing directly from Shorts button, start from the beginning
      setCurrentVideoIndex(0);
    }
  }, [videoId]);

  const currentVideo = TEST_VIDEOS[currentVideoIndex];

  // Handle viewable items to play/pause videos
  const onViewableItemsChanged = useRef(({ changed }: any) => {
    changed.forEach((item: any) => {
      const videoRef = videoRefs.current[item.item.id];
      if (videoRef) {
        if (item.isViewable) {
          videoRef.play();
        } else {
          videoRef.pause();
        }
      }
    });
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
    minimumViewTime: 300,
  }).current;

  // Handle video end - auto advance to next video
  const handleVideoEnd = () => {
    if (currentVideoIndex < TEST_VIDEOS.length - 1) {
      goToNextVideo();
    }
  };

  // Navigation functions
  const goToNextVideo = () => {
    if (currentVideoIndex < TEST_VIDEOS.length - 1) {
      const nextIndex = currentVideoIndex + 1;
      setCurrentVideoIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }
  };

  const goToPreviousVideo = () => {
    if (currentVideoIndex > 0) {
      const prevIndex = currentVideoIndex - 1;
      setCurrentVideoIndex(prevIndex);
      flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
    }
  };

  // Render individual video item
  const renderVideoItem = ({ item, index }: { item: any; index: number }) => (
    <View style={styles.videoItem}>
      <VideoPlayer
        ref={(ref) => {
          if (ref) videoRefs.current[item.id] = ref;
        }}
        videoUrl={item.url}
        isFullscreen={isFullscreen}
        onFullscreenChange={handleFullscreenChange}
        paused={index !== currentVideoIndex}
        onError={handleVideoError}
        onLoad={() => console.log('Video loaded successfully:', item.title)}
        onEnd={index === currentVideoIndex ? handleVideoEnd : undefined}
        autoPlay={index === currentVideoIndex}
        showBackButton={false}
      />

      {/* Video Overlay UI */}
      <View style={styles.overlayContainer}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name={ICONS.CLOSE} size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Right Side Actions */}
        <View style={styles.rightActions}>
          {/* Creator Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{item.avatar}</Text>
            </View>
          </View>

          {/* Like Button */}
          <TouchableOpacity style={styles.actionButton} onPress={() => handleLike(item.id)}>
            <Icon
              name={item.isLiked ? ICONS.HEART : ICONS.HEART_OUTLINE}
              size={28}
              color={item.isLiked ? '#FF3040' : '#FFFFFF'}
            />
            <Text style={styles.actionCount}>{item.likes}</Text>
          </TouchableOpacity>

          {/* Comment Button */}
          <TouchableOpacity style={styles.actionButton} onPress={() => handleComment(item.id)}>
            <Icon name={ICONS.COMMENT} size={28} color="#FFFFFF" />
            <Text style={styles.actionCount}>{item.comments}</Text>
          </TouchableOpacity>

          {/* Share Button */}
          <TouchableOpacity style={styles.actionButton} onPress={() => handleShare(item.id)}>
            <Icon name={ICONS.SHARE} size={28} color="#FFFFFF" />
            <Text style={styles.actionCount}>{item.shares}</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Info */}
        <View style={styles.bottomInfo}>
          <Text style={styles.creatorName}>@{item.creator}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        {/* Volume Control */}
        <TouchableOpacity style={styles.volumeButton} onPress={handleVolumeToggle}>
          <Icon
            name={volume > 0 ? ICONS.VOLUME_UP : ICONS.VOLUME_OFF}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleVolumeToggle = () => {
    setVolume(prev => prev === 0 ? 1 : 0);
  };

  const handleLike = (videoId: string) => {
    // In a real app, this would update the video data
    const video = TEST_VIDEOS.find(v => v.id === videoId);
    if (video) {
      video.isLiked = !video.isLiked;
      video.likes += video.isLiked ? 1 : -1;
    }
    console.log('Liked video:', videoId);
  };

  const handleComment = (videoId: string) => {
    // In a real app, this would open the comments section
    console.log('Open comments for video:', videoId);
  };

  const handleShare = (videoId: string) => {
    // In a real app, this would open the share dialog
    console.log('Share video:', videoId);
  };

  const handleFullscreenChange = (fullscreen: boolean) => {
    setIsFullscreen(fullscreen);
  };

  const handleVideoError = (error: any) => {
    console.log('Video error:', error);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={TEST_VIDEOS}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        horizontal={false}
        pagingEnabled={true}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        initialScrollIndex={currentVideoIndex}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(data, index) => (
          { length: screenHeight, offset: screenHeight * index, index }
        )}
        onScroll={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          const newIndex = Math.round(offsetY / screenHeight);
          if (newIndex !== currentVideoIndex && newIndex >= 0 && newIndex < TEST_VIDEOS.length) {
            setCurrentVideoIndex(newIndex);
          }
        }}
        scrollEventThrottle={16}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  videoItem: {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: '#000000',
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  topHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    zIndex: 10,
  },
  backButton: {
    padding: 8,
  },
  rightActions: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    alignItems: 'center',
    gap: 20,
    zIndex: 10,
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
  actionButton: {
    alignItems: 'center',
    gap: 4,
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
    zIndex: 10,
  },
  creatorName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    marginBottom: 8,
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  volumeButton: {
    position: 'absolute',
    bottom: 50,
    right: 12,
    padding: 8,
    zIndex: 10,
  },
});

export default ShortsPlayer;