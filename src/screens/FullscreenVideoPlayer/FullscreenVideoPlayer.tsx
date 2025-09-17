import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  BackHandler,
  PixelRatio,
} from 'react-native';
import Video from 'react-native-video';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Constants
const COLORS = {
  primary: '#f45103',
  background: '#1a1a1a',
  surface: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#cccccc',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'rgba(0, 0, 0, 0)',
};

const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
};

interface FullscreenVideoPlayerProps {
  route: {
    params: {
      videoUrl: string;
      title: string;
      currentTime: number;
      duration: number;
      isPlaying: boolean;
    };
  };
  navigation: any;
}

export const FullscreenVideoPlayer: React.FC<FullscreenVideoPlayerProps> = ({
  route,
  navigation,
}) => {
  const { videoUrl, title, currentTime: initialTime, duration: initialDuration, isPlaying: initialPlaying } = route.params || {};

  const [isPlaying, setIsPlaying] = useState(initialPlaying || false);
  const [currentTime, setCurrentTime] = useState(initialTime || 0);
  const [duration, setDuration] = useState(initialDuration || 0);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<any>(null);

  // Seek to initial time when video loads
  useEffect(() => {
    if (videoRef.current && initialTime > 0) {
      setTimeout(() => {
        videoRef.current?.seek(initialTime);
      }, 100);
    }
  }, [initialTime]);

  // Handle back button with state return
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Pass current video state back to previous screen
      navigation.navigate('PlayVideos', {
        item: { videoState: { currentTime, duration, isPlaying } }
      });
      return true;
    });

    return () => backHandler.remove();
  }, [navigation, currentTime, duration, isPlaying]);

  // Hide controls after 3 seconds of inactivity
  useEffect(() => {
    if (isPlaying && showControls) {
      const timer = setTimeout(() => {
        setShowControls(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, showControls]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    setShowControls(true);
  };

  const handleProgress = (data: any) => {
    setCurrentTime(data.currentTime);
  };

  const handleLoad = (data: any) => {
    setDuration(data.duration);
  };

  const handleSeek = (percent: number) => {
    const seekTime = percent * duration;
    videoRef.current?.seek(seekTime);
    setCurrentTime(seekTime);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? currentTime / duration : 0;

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />

      {/* Video Player */}
      <Video
        ref={videoRef}
        source={{
          uri: videoUrl || "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        }}
        style={styles.video}
        paused={!isPlaying}
        resizeMode="cover"
        onProgress={handleProgress}
        onLoad={handleLoad}
        onError={(error) => console.log('Video error:', error)}
        onEnd={() => setIsPlaying(false)}
      />

      {/* Video Title */}
      {showControls && (
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {title || "THE CHRONICLE OF NAIJA"}
          </Text>
        </View>
      )}

      {/* Controls Overlay */}
      {showControls && (
        <View style={styles.controlsOverlay}>
          {/* Play/Pause Button */}
          <TouchableOpacity
            style={styles.playButton}
            onPress={togglePlayPause}
            activeOpacity={0.7}
          >
            <Icon
              name={isPlaying ? ICONS.PAUSE : ICONS.PLAY}
              size={32}
              color={COLORS.text}
            />
          </TouchableOpacity>

          {/* Progress Bar with Time */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${progressPercent * 100}%` }]} />
            </View>
            <Text style={styles.timeText}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </View>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              navigation.navigate('PlayVideos', {
                item: { videoState: { currentTime, duration, isPlaying } }
              });
            }}
            activeOpacity={0.7}
          >
            <Icon
              name={ICONS.ARROW_LEFT}
              size={24}
              color={COLORS.text}
            />
          </TouchableOpacity>
        </View>
      )}

      {/* Touch to show controls */}
      {!showControls && (
        <TouchableOpacity
          style={styles.touchToShowControls}
          onPress={() => setShowControls(true)}
          activeOpacity={0.7}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
    zIndex: 999999,
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
  },
  titleContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    paddingHorizontal: SPACING.md,
    zIndex: 10,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  controlsOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    backgroundColor: COLORS.overlay,
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 2,
    overflow: 'hidden',
    flex: 1,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  timeText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
    minWidth: 80,
    textAlign: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  touchToShowControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.transparent,
  },
});