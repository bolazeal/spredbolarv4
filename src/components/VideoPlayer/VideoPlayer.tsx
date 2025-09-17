import React, { useState, useRef, useEffect, useImperativeHandle } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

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

interface VideoPlayerProps {
  videoUrl: string;
  isFullscreen: boolean;
  onFullscreenChange: (isFullscreen: boolean) => void;
  videoHeaders?: Record<string, string>;
  onError?: (error: any) => void;
  onLoad?: (data: any) => void;
  onProgress?: (data: any) => void;
  paused?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  resizeMode?: 'cover' | 'contain' | 'stretch';
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export const VideoPlayer = React.forwardRef<any, VideoPlayerProps>(({
  videoUrl,
  isFullscreen,
  onFullscreenChange,
  videoHeaders,
  onError,
  onLoad,
  onProgress,
  paused = false,
  autoPlay = true,
  muted = false,
  loop = false,
  resizeMode = 'cover',
  showBackButton = false,
  onBackPress,
}, ref) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay && !paused);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const videoRef = useRef<any>(null);
  const navigation = useNavigation<any>();

  // Forward ref to video element
  useImperativeHandle(ref, () => ({
    seek: (time: number) => {
      videoRef.current?.seek(time);
    },
    pause: () => {
      setIsPlaying(false);
    },
    play: () => {
      setIsPlaying(true);
    },
    getCurrentTime: () => currentTime,
    getDuration: () => duration,
    isPlaying: () => isPlaying,
  }));

  // Handle external paused prop changes
  useEffect(() => {
    setIsPlaying(!paused);
  }, [paused]);

  // Handle video buffering
  const handleBuffer = (buffer: { isBuffering: boolean }) => {
    setIsBuffering(buffer.isBuffering);
  };

  // Seek to time
  const handleSeek = (time: number) => {
    videoRef.current?.seek(time);
    setCurrentTime(time);
  };

  // Handle progress bar drag
  const handleProgressDrag = (value: number) => {
    setIsDragging(true);
    setDragTime(value * duration);
  };

  const handleProgressRelease = (value: number) => {
    setIsDragging(false);
    handleSeek(value * duration);
  };

  // Update existing functions
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    setShowControls(true);
  };

  const handleProgress = (data: any) => {
    setCurrentTime(data.currentTime);
    onProgress?.(data);
  };

  const handleLoad = (data: any) => {
    setDuration(data.duration);
    onLoad?.(data);
  };

  // Handle orientation and fullscreen changes
  useEffect(() => {
    if (isFullscreen) {
      StatusBar.setHidden(true);
    } else {
      StatusBar.setHidden(false);
    }
  }, [isFullscreen]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (isDragging ? dragTime / duration : currentTime / duration) : 0;

  return (
    <View style={[
      styles.container,
      isFullscreen && styles.fullscreenContainer
    ]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
        translucent={Platform.OS === 'android'}
        hidden={isFullscreen}
      />

      {/* Video Player */}
      <Video
        ref={videoRef}
        source={{
          uri: videoUrl,
          headers: videoHeaders,
        }}
        style={styles.video}
        paused={!isPlaying}
        resizeMode={resizeMode}
        repeat={loop}
        muted={muted}
        volume={1.0}
        onProgress={handleProgress}
        onLoad={handleLoad}
        onError={onError}
        onEnd={() => setIsPlaying(false)}
        onBuffer={handleBuffer}
        onSeek={(data) => setCurrentTime(data.currentTime)}
        ignoreSilentSwitch="ignore"
        playInBackground={false}
        />

      {/* Buffering Indicator */}
      {isBuffering && (
        <View style={styles.bufferingIndicator}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.bufferingText}>Buffering...</Text>
        </View>
      )}

      {/* Controls Overlay */}
      {showControls && (
        <View style={styles.controlsOverlay}>
          {/* Top Controls */}
          <View style={styles.topControls}>
            {/* Back Button */}
            {showBackButton && (
              <TouchableOpacity
                style={styles.controlButton}
                onPress={onBackPress || (() => navigation.goBack())}
                activeOpacity={0.7}
              >
                <Icon name={ICONS.ARROW_LEFT} size={20} color={COLORS.text} />
              </TouchableOpacity>
            )}
          </View>

          {/* Center Controls */}
          <View style={styles.centerControls}>
            <TouchableOpacity
              style={styles.playPauseButton}
              onPress={togglePlayPause}
              activeOpacity={0.7}
            >
              <Icon
                name={isPlaying ? ICONS.PAUSE : ICONS.PLAY}
                size={48}
                color={COLORS.text}
              />
            </TouchableOpacity>
          </View>

          {/* Bottom Controls */}
          <View style={styles.bottomControls}>
            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progressPercent * 100}%` }]} />
              </View>
              <Text style={styles.timeText}>
                {formatTime(isDragging ? dragTime : currentTime)} / {formatTime(duration)}
              </Text>
            </View>

            {/* Fullscreen Button */}
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => {
                navigation.navigate('FullscreenVideoPlayer', {
                  videoUrl: videoUrl,
                  currentTime: currentTime,
                  duration: duration,
                  isPlaying: isPlaying
                });
              }}
              activeOpacity={0.7}
            >
              <Icon
                name={isFullscreen ? ICONS.MINIMIZE : ICONS.MAXIMIZE}
                size={20}
                color={COLORS.text}
              />
            </TouchableOpacity>
          </View>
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
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.background,
    position: 'relative',
  },
  fullscreenContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999999,
    backgroundColor: '#000',
    elevation: 999999,
  },
  video: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  bufferingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  bufferingText: {
    color: COLORS.text,
    fontSize: 12,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
  topControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
  },
  centerControls: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -32 }, { translateY: -32 }],
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playPauseButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  timeText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
    minWidth: 80,
  },
  touchToShowControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.transparent,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});