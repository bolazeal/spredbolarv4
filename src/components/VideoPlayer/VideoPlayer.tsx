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
  BackHandler,
  Modal,
} from 'react-native';
import Video from 'react-native-video';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

// Safe orientation handling
const safeGetOrientation = (callback: (orientation: string) => void) => {
  try {
    const { width, height } = Dimensions.get('window');
    const orientation = width > height ? 'LANDSCAPE' : 'PORTRAIT';
    callback(orientation);
  } catch (error) {
    console.log('Orientation detection error:', error);
    callback('PORTRAIT');
  }
};

const safeAddOrientationListener = (callback: (orientation: string) => void) => {
  const listener = Dimensions.addEventListener('change', ({ window: { width, height } }) => {
    const orientation = width > height ? 'LANDSCAPE' : 'PORTRAIT';
    callback(orientation);
  });
  return listener.remove;
};

const safeRemoveOrientationListener = (removeListener: () => void) => {
  try {
    removeListener();
  } catch (error) {
    console.log('Error removing orientation listener:', error);
  }
};

const safeUnlockAllOrientations = () => {
  // No-op - orientation locking handled at app level
};

const safeLockToPortrait = () => {
  // No-op - orientation locking handled at app level
};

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
  isFullscreen?: boolean;
  onFullscreenChange?: (isFullscreen: boolean) => void;
  videoHeaders?: Record<string, string>;
  onError?: (error: any) => void;
  onLoad?: (data: any) => void;
  onProgress?: (data: any) => void;
  onPlayPause?: (paused: boolean) => void;
  onLoadStart?: () => void;
  paused?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'none';
  showBackButton?: boolean;
  onBackPress?: () => void;
  autoFullscreen?: boolean;
  style?: any;
  source?: any;
}

export const VideoPlayer = React.forwardRef<any, VideoPlayerProps>(({
  videoUrl,
  isFullscreen = false,
  onFullscreenChange,
  videoHeaders,
  onError,
  onLoad,
  onProgress,
  onPlayPause,
  onLoadStart,
  paused = false,
  autoPlay = true,
  muted = false,
  loop = false,
  resizeMode = 'cover',
  showBackButton = false,
  onBackPress,
  autoFullscreen = true,
  style,
  source,
}, ref) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay && !paused);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);
  const [internalFullscreen, setInternalFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentOrientation, setCurrentOrientation] = useState('PORTRAIT');

  const videoRef = useRef<any>(null);
  const navigation = useNavigation<any>();
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const actualFullscreen = isFullscreen || internalFullscreen;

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

  // Auto-hide controls
  useEffect(() => {
    if (showControls && !isPlaying && !isBuffering && !isLoading) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls, isPlaying, isBuffering, isLoading]);

  // Handle Android back button in fullscreen mode
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (actualFullscreen) {
        exitFullscreen();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [actualFullscreen]);

  // Orientation handling
  useEffect(() => {
    if (!autoFullscreen) return;

    const handleOrientationChange = (orientation: string) => {
      setCurrentOrientation(orientation);
      console.log('📱 VideoPlayer - Orientation changed to:', orientation);
    };

    // Get initial orientation
    safeGetOrientation((orientation) => {
      setCurrentOrientation(orientation);
      console.log('📱 VideoPlayer - Initial orientation:', orientation);
    });

    // Listen for orientation changes
    const removeListener = safeAddOrientationListener(handleOrientationChange);

    return () => {
      safeRemoveOrientationListener(removeListener);
    };
  }, [autoFullscreen]);

  // Auto-toggle fullscreen based on orientation
  useEffect(() => {
    if (!autoFullscreen) return;

    if (currentOrientation.includes('LANDSCAPE') && !actualFullscreen) {
      console.log('🔄 VideoPlayer - Auto-entering fullscreen due to landscape orientation');
      enterFullscreen();
    } else if (currentOrientation === 'PORTRAIT' && actualFullscreen && !isFullscreen) {
      console.log('🔄 VideoPlayer - Auto-exiting fullscreen due to portrait orientation');
      exitFullscreen();
    }
  }, [currentOrientation, actualFullscreen, autoFullscreen, isFullscreen]);

  // Handle video buffering
  const handleBuffer = (buffer: { isBuffering: boolean }) => {
    setIsBuffering(buffer.isBuffering);
  };

  // Fullscreen management
  const enterFullscreen = () => {
    console.log('🔄 Entering fullscreen mode');
    setInternalFullscreen(true);
    StatusBar.setHidden(true);
    safeUnlockAllOrientations();
    onFullscreenChange?.(true);
  };

  const exitFullscreen = () => {
    console.log('🔄 Exiting fullscreen mode');
    setInternalFullscreen(false);
    StatusBar.setHidden(false);
    safeLockToPortrait();
    onFullscreenChange?.(false);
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
    const newPlayingState = !isPlaying;
    setIsPlaying(newPlayingState);
    setShowControls(true);
    onPlayPause?.(!newPlayingState);
  };

  const handleProgress = (data: any) => {
    setCurrentTime(data.currentTime);
    onProgress?.(data);
  };

  const handleLoad = (data: any) => {
    setDuration(data.duration);
    setIsLoading(false);
    onLoad?.(data);
  };

  const handleLoadStart = () => {
    console.log('🔄 Video load started');
    setIsLoading(true);
    onLoadStart?.();
  };

  const handleError = (error: any) => {
    console.error('❌ Video error:', error);
    setIsLoading(false);
    setIsBuffering(false);
    onError?.(error);
  };

  const handleVideoPress = () => {
    setShowControls(!showControls);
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

  const videoSource = source || {
  uri: videoUrl,
  headers: videoHeaders,
};

const containerStyle = actualFullscreen ? styles.fullscreenContainer : [styles.container, style];

return (
  <View style={containerStyle}>
    <StatusBar
      barStyle="light-content"
      backgroundColor={COLORS.background}
      translucent={Platform.OS === 'android'}
      hidden={actualFullscreen}
    />

    {/* Video Player */}
    <Video
      ref={videoRef}
      source={videoSource}
      style={actualFullscreen ? styles.fullscreenVideo : styles.video}
      paused={!isPlaying}
      resizeMode={resizeMode}
      repeat={loop}
      muted={muted}
      volume={1.0}
      onProgress={handleProgress}
      onLoad={handleLoad}
      onLoadStart={handleLoadStart}
      onError={handleError}
      onEnd={() => setIsPlaying(false)}
      onBuffer={handleBuffer}
      onSeek={(data) => setCurrentTime(data.currentTime)}
      ignoreSilentSwitch="ignore"
      playInBackground={false}
      playWhenInactive={false}
    />

    {/* Touch overlay for controls */}
    <TouchableOpacity
      style={StyleSheet.absoluteFillObject}
      onPress={handleVideoPress}
      activeOpacity={1}
    >
      {/* Loading Indicator */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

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
            {(showBackButton || actualFullscreen) && (
              <TouchableOpacity
                style={styles.controlButton}
                onPress={actualFullscreen ? exitFullscreen : (onBackPress || (() => navigation.goBack()))}
                activeOpacity={0.7}
              >
                <Icon name={actualFullscreen ? ICONS.MINIMIZE : ICONS.ARROW_LEFT} size={20} color={COLORS.text} />
              </TouchableOpacity>
            )}
          </View>

          {/* Center Play/Pause Button for fullscreen */}
          {actualFullscreen && (
            <TouchableOpacity
              style={styles.largePlayPauseButton}
              onPress={togglePlayPause}
              activeOpacity={0.7}
            >
              <Icon
                name={isPlaying ? ICONS.PAUSE : ICONS.PLAY}
                size={48}
                color={COLORS.text}
              />
            </TouchableOpacity>
          )}

          {/* Bottom Controls */}
          <View style={styles.bottomControls}>
            {/* Play/Pause Button */}
            <TouchableOpacity
              style={styles.smallPlayPauseButton}
              onPress={togglePlayPause}
              activeOpacity={0.7}
            >
              <Icon
                name={isPlaying ? ICONS.PAUSE : ICONS.PLAY}
                size={16}
                color={COLORS.text}
              />
            </TouchableOpacity>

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
              onPress={actualFullscreen ? exitFullscreen : enterFullscreen}
              activeOpacity={0.7}
            >
              <Icon
                name={actualFullscreen ? ICONS.MINIMIZE : ICONS.MAXIMIZE}
                size={16}
                color={COLORS.text}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </TouchableOpacity>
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
  fullscreenVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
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
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    padding: SPACING.md,
  },
  loadingText: {
    color: COLORS.text,
    fontSize: 12,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
  bufferingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    padding: SPACING.md,
  },
  bufferingText: {
    color: COLORS.text,
    fontSize: 12,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
  largePlayPauseButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -40 }, { translateY: -40 }],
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
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controlButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallPlayPauseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginHorizontal: SPACING.sm,
  },
  timeText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '500',
    minWidth: 70,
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