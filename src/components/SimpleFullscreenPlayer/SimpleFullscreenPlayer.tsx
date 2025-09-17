import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    StyleSheet,
    ActivityIndicator,
    Text,
    Modal,
    BackHandler,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { safeGetOrientation, safeAddOrientationListener, safeRemoveOrientationListener, safeUnlockAllOrientations, DeviceOrientation } from '../../utils/OrientationUtils';
import { ICONS } from '../../constants/icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface SimpleFullscreenPlayerProps {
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

const SimpleFullscreenPlayer: React.FC<SimpleFullscreenPlayerProps> = ({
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
    const videoRef = useRef<any>(null);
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

    // Orientation handling
    useEffect(() => {
        const handleOrientationChange = (orientation: DeviceOrientation) => {
            setCurrentOrientation(orientation);
            console.log('📱 SimpleFullscreenPlayer - Orientation changed to:', orientation);
        };

        // Get initial orientation
        safeGetOrientation((orientation) => {
            setCurrentOrientation(orientation);
            console.log('📱 SimpleFullscreenPlayer - Initial orientation:', orientation);
        });

        // Listen for orientation changes
        const removeListener = safeAddOrientationListener(handleOrientationChange);

        return () => {
            safeRemoveOrientationListener(removeListener);
        };
    }, []);

    // Auto-toggle fullscreen based on orientation
    useEffect(() => {
        if (currentOrientation.includes('LANDSCAPE') && !isFullscreen) {
            console.log('🔄 SimpleFullscreenPlayer - Auto-entering fullscreen due to landscape orientation');
            setIsFullscreen(true);
            StatusBar.setHidden(true);
            onFullscreenChange?.(true);
        } else if (currentOrientation === 'PORTRAIT' && isFullscreen) {
            console.log('🔄 SimpleFullscreenPlayer - Auto-exiting fullscreen due to portrait orientation');
            setIsFullscreen(false);
            StatusBar.setHidden(false);
            onFullscreenChange?.(false);
        }
    }, [currentOrientation, isFullscreen]);

    const enterFullscreen = () => {
        console.log('🔄 Entering fullscreen mode');
        setIsFullscreen(true);
        StatusBar.setHidden(true);
        safeUnlockAllOrientations();
        onFullscreenChange?.(true);
    };

    const exitFullscreen = () => {
        console.log('🔄 Exiting fullscreen mode');
        setIsFullscreen(false);
        StatusBar.setHidden(false);
        safeLockToPortrait();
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

    // Normal video player
    const renderNormalPlayer = () => (
        <View style={style}>
            <Video
                ref={videoRef}
                source={source}
                style={[style, { backgroundColor: '#000' }]}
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

            {/* Touch overlay */}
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
                        <TouchableOpacity
                            style={styles.playPauseButton}
                            onPress={togglePlayPause}
                        >
                            <Icon
                                name={isVideoPaused === true ? ICONS.PLAY : ICONS.PAUSE}
                                size={40}
                                color="#fff"
                            />
                        </TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
        </View>
    );

    // Fullscreen video player in modal
    const renderFullscreenPlayer = () => (
        <Modal
            visible={isFullscreen}
            onRequestClose={exitFullscreen}
            animationType="fade"
            supportedOrientations={['portrait', 'landscape', 'landscape-left', 'landscape-right']}
            presentationStyle="fullScreen"
            statusBarTranslucent={true}
            transparent={false}
            hardwareAccelerated={true}
        >
            <View style={styles.fullscreenContainer}>
                <Video
                    ref={videoRef}
                    source={source}
                    style={styles.fullscreenVideo}
                    paused={isVideoPaused}
                    controls={true}
                    resizeMode={resizeMode}
                    onLoad={handleLoad}
                    onError={handleError}
                    onLoadStart={handleLoadStart}
                    repeat={false}
                    playInBackground={false}
                    playWhenInactive={false}
                    ignoreSilentSwitch="ignore"
                    onFullscreenPlayerWillPresent={() => console.log('📱 Native fullscreen will present')}
                    onFullscreenPlayerDidPresent={() => console.log('📱 Native fullscreen did present')}
                    onFullscreenPlayerWillDismiss={() => console.log('📱 Native fullscreen will dismiss')}
                    onFullscreenPlayerDidDismiss={() => console.log('📱 Native fullscreen did dismiss')}
                />

                {/* Loading indicator */}
                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#fff" />
                        <Text style={styles.loadingText}>Loading...</Text>
                    </View>
                )}

                {/* Exit fullscreen button */}
                <TouchableOpacity
                    style={styles.exitFullscreenButton}
                    onPress={exitFullscreen}
                >
                    <Icon
                        name={ICONS.MINIMIZE}
                        size={30}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>
        </Modal>
    );

    return (
        <>
            {renderNormalPlayer()}
            {renderFullscreenPlayer()}
        </>
    );
};

const styles = StyleSheet.create({
    fullscreenContainer: {
        flex: 1,
        backgroundColor: '#000',
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
        position: 'absolute',
        top: 0,
        left: 0,
    },
    fullscreenVideo: {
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
    fullscreenControlsOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    playPauseButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 50,
        padding: 15,
    },
    fullscreenPlayPauseButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 50,
        padding: 20,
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
        position: 'absolute',
        bottom: 30,
        right: 30,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 25,
        padding: 15,
    },
});

export default SimpleFullscreenPlayer;