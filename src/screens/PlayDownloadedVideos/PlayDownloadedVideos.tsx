import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  Animated,
  Dimensions,
} from 'react-native';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

// Components
import { ActionButton } from '../PlayVideos/components/ActionButton';
import { ProfileSection } from '../PlayVideos/components/ProfileSection';
import { TabContent } from '../PlayVideos/components/TabContent';
import { ThumbnailGrid } from '../PlayVideos/components/ThumbnailGrid';

// Constants, Types, and Styles
import { COLORS, SPACING, TYPOGRAPHY, TABS, ANIMATION, DIMENSIONS } from '../PlayVideos/PlayVideos.constants';
import { VideoData, UserData } from '../PlayVideos/PlayVideos.types';
import { styles as playVideosStyles } from '../PlayVideos/PlayVideos.styles';

// Additional styles specific to downloaded videos
const downloadedVideosStyles = {
  storageInfoContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: SPACING.md,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  storageInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  storageInfoText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginLeft: SPACING.xs,
  },
  infoPanel: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: SPACING.md,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoPanelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoPanelTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
  },
  infoSection: {
    marginBottom: SPACING.sm,
  },
  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  infoValue: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
  },
  playbackControlSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  playbackSpeedButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
  playbackSpeedButton: {
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  playbackSpeedButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  playbackSpeedText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: '500',
  },
  playbackSpeedTextActive: {
    color: '#ffffff',
  },
  offlineSettingsSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  offlineSettingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  offlineSettingText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    flex: 1,
    marginLeft: SPACING.xs,
  },
  toggleSwitch: {
    width: 40,
    height: 24,
  },
  toggleTrack: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.border,
    borderRadius: 12,
    justifyContent: 'center',
    padding: 2,
  },
  toggleTrackActive: {
    backgroundColor: COLORS.primary,
  },
  toggleThumb: {
    width: 20,
    height: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
};

// Combine styles
const styles = { ...playVideosStyles, ...downloadedVideosStyles };

// Navigation
import { RouteProp, useRoute } from '@react-navigation/native';
import { HomeStackParamList } from '../../@types/navigation';

type PlayDownloadedVideosRouteProp = RouteProp<HomeStackParamList, 'PlayDownloadedVideos'>;

interface MovieType {
  id: string;
  name: string;
  thumbnail?: string;
  size?: number;
  duration: string;
  path: string;
  downloadDate: string;
}

// Default user data for downloaded videos
const DEFAULT_USER_DATA: UserData = {
  name: 'Downloaded Content',
  subscribers: 'Local',
  avatar: 'https://via.placeholder.com/50x50/FF6B35/ffffff?text=DL',
};

export const PlayDownloadedVideos: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<PlayDownloadedVideosRouteProp>();
  const { movie } = route.params || { movie: undefined };
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('ABOUT');
  const [popupAnimation] = useState(new Animated.Value(0));
  const videoRef = useRef<any>(null);
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [autoPlayWifi, setAutoPlayWifi] = useState(true);
  const [highQuality, setHighQuality] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);

  // Create video data from downloaded movie
  const actualVideoData = useMemo(() => {
    if (!movie) {
      return {
        title: 'Unknown Video',
        genre: 'Unknown',
        year: '2024',
        views: 'Local File',
        downloads: 'Downloaded',
        shares: '0 Sharing',
        description: 'No description available',
        details: {
          language: 'Unknown',
          genre: 'Unknown',
          cast: 'Unknown',
          director: 'Unknown',
        },
      };
    }

    return {
      title: movie.name,
      genre: 'Downloaded Content',
      year: new Date().getFullYear().toString(),
      views: 'Local File',
      downloads: 'Downloaded',
      shares: '0 Sharing',
      description: `Downloaded on ${movie.downloadDate}`,
      details: {
        language: 'Unknown',
        genre: 'Downloaded Content',
        cast: 'Unknown',
        director: 'Unknown',
      },
    };
  }, [movie]);

  // Event handlers
  const handleTabPress = useCallback((tab: typeof TABS[number]) => {
    setActiveTab(tab);
  }, []);

  const handleBackPress = useCallback(() => {
    if (isVideoFullscreen) {
      setIsVideoFullscreen(false);
    } else {
      navigation.goBack();
    }
  }, [navigation, isVideoFullscreen]);

  const handleFullscreenChange = useCallback((isFullscreen: boolean) => {
    setIsVideoFullscreen(isFullscreen);
  }, []);

  const handleSharePress = useCallback(() => {
    console.log('Share downloaded video');
    // Share functionality for downloaded videos
  }, [navigation]);

  const handleSubscribePress = useCallback(() => {
    console.log('Subscribe');
    navigation.navigate('Account');
  }, [navigation]);

  const handleThumbnailPress = useCallback((thumbnailId: number) => {
    console.log(`Thumbnail ${thumbnailId} pressed`);
  }, []);

  const handleDeletePress = useCallback(() => {
    // Show confirmation dialog for deletion
    console.log('Delete video pressed:', movie?.name);
    // TODO: Implement actual deletion logic
    alert(`Delete "${movie?.name}"?\n(This would remove the video from your device)`);
  }, [movie]);

  const handlePlaybackRateChange = useCallback((rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.setRate(rate);
    }
  }, []);

  const handleToggleAutoPlayWifi = useCallback(() => {
    setAutoPlayWifi(!autoPlayWifi);
  }, [autoPlayWifi]);

  const handleToggleHighQuality = useCallback(() => {
    setHighQuality(!highQuality);
  }, [highQuality]);

  const handleToggleSubtitles = useCallback(() => {
    setShowSubtitles(!showSubtitles);
  }, [showSubtitles]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
        translucent={Platform.OS === 'android'}
      />

      {/* Back Button - Hidden in Fullscreen */}
      {!isVideoFullscreen && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Icon name={ICONS.ARROW_LEFT} size={24} color={COLORS.text} />
        </TouchableOpacity>
      )}

      {/* Fixed Video Player */}
      <View style={[
          styles.fixedVideoContainer,
          {
            zIndex: isVideoFullscreen ? 999999 : 15,
            position: isVideoFullscreen ? 'absolute' : 'relative',
            top: isVideoFullscreen ? 0 : (Platform.OS === 'ios' ? 44 : 56),
            left: isVideoFullscreen ? 0 : 0,
            right: isVideoFullscreen ? 0 : 0,
            bottom: isVideoFullscreen ? 0 : undefined,
            height: isVideoFullscreen ? '100%' : DIMENSIONS.SCREEN_HEIGHT * 0.25,
          }
        ]}>
        <VideoPlayer
          ref={videoRef}
          videoUrl={movie?.path || ''}
          isFullscreen={false}
          onFullscreenChange={handleFullscreenChange}
          onLoad={(data) => console.log('Downloaded video loaded:', data)}
          onError={(error) => console.log('Downloaded video error:', error)}
          paused={true}
        />
      </View>

      {/* Main Content */}
      {!isVideoFullscreen && (
        <>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.titleSection}>
                <Text style={styles.movieTitle} numberOfLines={2}>
                  {actualVideoData.title}
                </Text>
                <Text style={styles.genreYear}>
                  {actualVideoData.genre} • {actualVideoData.year}
                </Text>
              </View>

              <View style={styles.statsSection}>
                <Text style={styles.statsText}>
                  {actualVideoData.views} • {actualVideoData.downloads}
                </Text>
              </View>

              {/* Action Buttons - Downloaded Video Features */}
              <View style={styles.actionButtonsRow}>
                <View style={styles.actionButtonsContainer}>
                  <ActionButton
                    icon={ICONS.SHARE}
                    text="SHARE"
                    onPress={handleSharePress}
                    accessibilityLabel="Share video"
                  />

                  <ActionButton
                    icon={ICONS.INFO}
                    text="INFO"
                    onPress={() => setShowInfoPanel(!showInfoPanel)}
                    accessibilityLabel="Video information"
                  />

                  <ActionButton
                    icon={ICONS.DELETE}
                    text="DELETE"
                    onPress={handleDeletePress}
                    accessibilityLabel="Delete video"
                  />
                </View>
              </View>

              {/* Storage Information */}
              <View style={styles.storageInfoContainer}>
                <View style={styles.storageInfoRow}>
                  <Icon name={ICONS.SD_CARD} size={16} color={COLORS.textSecondary} />
                  <Text style={styles.storageInfoText}>
                    File Size: {movie?.size ? `${(movie.size / 1024 / 1024).toFixed(2)} MB` : 'Unknown'}
                  </Text>
                </View>
                <View style={styles.storageInfoRow}>
                  <Icon name={ICONS.CALENDAR_TODAY} size={16} color={COLORS.textSecondary} />
                  <Text style={styles.storageInfoText}>
                    Downloaded: {movie?.downloadDate || 'Unknown'}
                  </Text>
                </View>
                <View style={styles.storageInfoRow}>
                  <Icon name={ICONS.ACCESS_TIME} size={16} color={COLORS.textSecondary} />
                  <Text style={styles.storageInfoText}>
                    Duration: {movie?.duration || 'Unknown'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Profile Section */}
            <ProfileSection
              userData={DEFAULT_USER_DATA}
              onSubscribePress={handleSubscribePress}
            />

            {/* Info Panel */}
            {showInfoPanel && (
              <View style={styles.infoPanel}>
                <View style={styles.infoPanelHeader}>
                  <Text style={styles.infoPanelTitle}>Video Information</Text>
                  <TouchableOpacity onPress={() => setShowInfoPanel(false)}>
                    <Icon name={ICONS.CLOSE} size={20} color={COLORS.text} />
                  </TouchableOpacity>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoLabel}>File Name</Text>
                  <Text style={styles.infoValue}>{movie?.name || 'Unknown'}</Text>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoLabel}>File Path</Text>
                  <Text style={styles.infoValue} numberOfLines={2}>{movie?.path || 'Unknown'}</Text>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoLabel}>File Size</Text>
                  <Text style={styles.infoValue}>
                    {movie?.size ? `${(movie.size / 1024 / 1024).toFixed(2)} MB` : 'Unknown'}
                  </Text>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoLabel}>Duration</Text>
                  <Text style={styles.infoValue}>{movie?.duration || 'Unknown'}</Text>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoLabel}>Download Date</Text>
                  <Text style={styles.infoValue}>{movie?.downloadDate || 'Unknown'}</Text>
                </View>

                {/* Playback Speed Control */}
                <View style={styles.playbackControlSection}>
                  <Text style={styles.infoLabel}>Playback Speed</Text>
                  <View style={styles.playbackSpeedButtons}>
                    {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((speed) => (
                      <TouchableOpacity
                        key={speed}
                        style={[
                          styles.playbackSpeedButton,
                          playbackRate === speed && styles.playbackSpeedButtonActive,
                        ]}
                        onPress={() => handlePlaybackRateChange(speed)}
                      >
                        <Text style={[
                          styles.playbackSpeedText,
                          playbackRate === speed && styles.playbackSpeedTextActive,
                        ]}>
                          {speed}x
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Offline Settings */}
                <View style={styles.offlineSettingsSection}>
                  <Text style={styles.infoLabel}>Offline Settings</Text>
                  <View style={styles.offlineSettingRow}>
                    <Icon name={ICONS.WIFI} size={16} color={COLORS.textSecondary} />
                    <Text style={styles.offlineSettingText}>Auto-play over Wi-Fi</Text>
                    <TouchableOpacity style={styles.toggleSwitch} onPress={handleToggleAutoPlayWifi}>
                      <View style={[styles.toggleTrack, autoPlayWifi && styles.toggleTrackActive]}>
                        <View style={[styles.toggleThumb, autoPlayWifi && styles.toggleThumbActive]} />
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.offlineSettingRow}>
                    <Icon name={ICONS.HIGH_QUALITY} size={16} color={COLORS.textSecondary} />
                    <Text style={styles.offlineSettingText}>High quality playback</Text>
                    <TouchableOpacity style={styles.toggleSwitch} onPress={handleToggleHighQuality}>
                      <View style={[styles.toggleTrack, highQuality && styles.toggleTrackActive]}>
                        <View style={[styles.toggleThumb, highQuality && styles.toggleThumbActive]} />
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.offlineSettingRow}>
                    <Icon name={ICONS.SUBTITLES} size={16} color={COLORS.textSecondary} />
                    <Text style={styles.offlineSettingText}>Show subtitles if available</Text>
                    <TouchableOpacity style={styles.toggleSwitch} onPress={handleToggleSubtitles}>
                      <View style={[styles.toggleTrack, showSubtitles && styles.toggleTrackActive]}>
                        <View style={[styles.toggleThumb, showSubtitles && styles.toggleThumbActive]} />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
              {TABS.map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, activeTab === tab && styles.activeTab]}
                  onPress={() => handleTabPress(tab)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: activeTab === tab }}
                >
                  <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.tabIndicator} />

            {/* Content Section */}
            <View style={styles.contentSection}>
              <TabContent activeTab={activeTab} videoData={actualVideoData} />
            </View>

            {/* Thumbnail Grid */}
            <ThumbnailGrid onThumbnailPress={handleThumbnailPress} />
          </ScrollView>
        </>
      )}
    </View>
  );
};

export default PlayDownloadedVideos;