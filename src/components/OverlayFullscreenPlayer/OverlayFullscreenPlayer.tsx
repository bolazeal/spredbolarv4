import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    StyleSheet,
    ActivityIndicator,
    Text,
    BackHandler,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { safeGetOrientation, safeAddOrientationListener, safeRemoveOrientationListener, safeUnlockAllOrientations, DeviceOrientation } from '../../utils/OrientationUtils';

const getScreenDimensions = () => {
  try {
    return Dimensions.get('window');
  } catch (error) {
    // Fallback for test environment
    return { width: 375, height: 812 };
  }
};

interface OverlayFullscreenPlayerProps {
    source: any;
    style?: any;
    paused?: boolean;
    onPlayPause?: (paused: boolean) => void;
    onLoad?: (data: any) => void;
    onError?: (error: any) => void;
    onLoadStart?: () => void;
    resizeMode?: 'contain' | 'cover' | 'stretch' | 'none';
    onFullscreenChange?: (isFullscreen: boolean) => void;
}

const OverlayFullscreenPlayer: React.FC<OverlayFullscreenPlayerProps> = ({
    source,
    style,
    paused = false,
    onPlayPause,
    onLoad,
    onError,
    onLoadStart,
    resizeMode = 'contain',
    onFullscreenChange,
}) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isVideoPaused, setIsVideoPaused] = useState(paused);
    const [showControls, setShowControls] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [currentOrientation, setCurrentOrientation] = useState<DeviceOrientation>('PORTRAIT');
    const videoRef = useRef<Video>(null);
    const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        setIsVideoPaused(paused);
    }, [paused]);

    useEffect(() => {
        // Auto-hide controls after 3 seconds
        if (showControls && !isVideoPaused && !isLoading) {
            controlsTimeoutRef.current = setTimeout(() => {
                setShowControls(false);
            }, 3000);
        }

        return () => {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
        };
    }, [showControls, isVideoPaused, isLoading]);

    useEffect(() => {
        const handleOrientationChange = (orientation: DeviceOrientation) => {
            setCurrentOrientation(orientation);
            console.log('📱 Orientation changed to:', orientation);
        };

        // Get initial orientation
        safeGetOrientation((orientation) => {
            setCurrentOrientation(orientation);
            console.log('📱 Initial orientation:', orientation);
        });

        // Listen for orientation changes
        const removeListener = safeAddOrientationListener(handleOrientationChange);

        return () => {
            safeRemoveOrientationListener(removeListener);
        };
    }, []);

    useEffect(() => {
        // Auto-enter fullscreen when device rotates to landscape
        if (currentOrientation.includes('LANDSCAPE') && !isFullscreen) {
            console.log('🔄 Auto-entering fullscreen due to landscape orientation');
            setIsFullscreen(true);
            StatusBar.setHidden(true);
            onFullscreenChange?.(true);
        } 
        // Auto-exit fullscreen when device rotates to portrait
        else if (currentOrientation === 'PORTRAIT' && isFullscreen) {
            console.log('🔄 Auto-exiting fullscreen due to portrait orientation');
            setIsFullscreen(false);
            StatusBar.setHidden(false);
            onFullscreenChange?.(false);
        }
    }, [currentOrientation, isFullscreen]);

    useEffect(() => {
        // Handle Android back button in fullscreen mode
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (isFullscreen) {
                exitFullscreen();
                return true; // Prevent default back action
            }
            return false; // Allow default back action
        });

        return () => backHandler.remove();
    }, [isFullscreen]);

    const enterFullscreen = () => {
        console.log('🔄 Manually entering fullscreen mode');
        setIsFullscreen(true);
        StatusBar.setHidden(true);
        onFullscreenChange?.(true);
    };

    const exitFullscreen = () => {
        console.log('🔄 Manually exiting fullscreen mode');
        setIsFullscreen(false);
        StatusBar.setHidden(false);
        onFullscreenChange?.(false);
    };

    const togglePlayPause = () => {
        const newPausedState = !isVideoPaused;
        setIsVideoPaused(newPausedState);
        onPlayPause?.(newPausedState);
        setShowControls(true);
    };

    const handleVideoPress = () => {
        setShowControls(!showControls);
    };

    const handleLoad = (data: any) => {
        console.log('✅ Video loaded successfully:', data);
        setIsLoading(false);
        onLoad?.(data);
    };

    const handleError = (error: any) => {
        console.error('❌ Video error:', error);
        setIsLoading(false);
        onError?.(error);
    };

    const handleLoadStart = () => {
        console.log('🔄 Video load started');
        setIsLoading(true);
        onLoadStart?.();
    };

    // Determine container and video styles
    const containerStyle = isFullscreen ? styles.fullscreenContainer : style;
    const videoStyle = isFullscreen ? styles.fullscreenVideo : styles.normalVideo;

    return (
        <View style={containerStyle}>
            {/* Single Video Component */}
            <Video
                ref={videoRef}
                source={source}
                style={videoStyle}
                paused={isVideoPaused}
                controls={false}
                resizeMode={resizeMode}
                onLoad={handleLoad}
                onError={handleError}
                onLoadStart={handleLoadStart}
                repeat={false}
                playInBackground={false}
                playWhenInactive={false}
                ignoreSilentSwitch="ignore"
            />

            {/* Touch overlay for controls */}
            <TouchableOpacity
                style={StyleSheet.absoluteFillObject}
                onPress={handleVideoPress}
                activeOpacity={1}
            >
                {/* Loading indicator */}
                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#fff" />
                        <Text style={styles.loadingText}>Loading...</Text>
                    </View>
                )}

                {/* Controls */}
                {showControls && (
                    <View style={styles.controlsOverlay}>
                        {/* Play/Pause button */}
                        <TouchableOpacity
                            style={styles.playPauseButton}
                            onPress={togglePlayPause}
                        >
                            <Icon
                                name={isVideoPaused === true ? 'play-arrow' : 'pause'}
                                size={isFullscreen ? 60 : 40}
                                color="#fff"
                            />
                        </TouchableOpacity>

                        {/* Fullscreen toggle button */}
                        <TouchableOpacity
                            style={[
                                styles.fullscreenButton,
                                isFullscreen && styles.exitFullscreenButton
                            ]}
                            onPress={isFullscreen ? exitFullscreen : enterFullscreen}
                        >
                            <Icon
                                name={isFullscreen === true ? 'fullscreen-exit' : 'fullscreen'}
                                size={isFullscreen ? 30 : 24}
                                color="#fff"
                            />
                        </TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    normalVideo: {
        width: '100%',
        height: '100%',
    },
    fullscreenContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#000',
        zIndex: 9999,
    },
    fullscreenVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#000',
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    loadingText: {
        color: '#fff',
        marginTop: 10,
        fontSize: 14,
    },
    controlsOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    playPauseButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 50,
        padding: 15,
    },
    fullscreenButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 25,
        padding: 10,
    },
    exitFullscreenButton: {
        bottom: 30,
        right: 30,
        padding: 15,
    },
});

export default OverlayFullscreenPlayer;