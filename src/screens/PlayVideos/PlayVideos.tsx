import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  Animated,
} from 'react-native';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

// Custom hooks
import { useFavorites } from './hooks/useFavorites';
import { useVideoManagement } from './hooks/useVideoManagement';

// Components
import { ActionButton } from './components/ActionButton';
import { ProfileSection } from './components/ProfileSection';
import { TabContent } from './components/TabContent';
import { ThumbnailGrid } from './components/ThumbnailGrid';
import { AddedListPopup } from './components/AddedListPopup';

// Constants, Types, and Styles
import { COLORS, SPACING, TYPOGRAPHY, TABS, ANIMATION, DIMENSIONS } from './PlayVideos.constants';
import { VideoData, UserData, PlayVideosProps } from './PlayVideos.types';
import { styles } from './PlayVideos.styles';

// Mock data
const DEFAULT_VIDEO_DATA: VideoData = {
  thumbnail: 'https://via.placeholder.com/413x205/FF6B35/ffffff?text=The+Merry+Men',
  title: 'The Merry Men - Official Demo',
  genre: 'Comedy, Drama, Action',
  year: '2024',
  views: '72K views',
  downloads: '8K Downloads',
  shares: '11K Sharing',
  description: 'SPRED DEMO VIDEO - Experience the power of our streaming platform with this exclusive demo of "The Merry Men". This Nigerian action-comedy showcases the best of African cinema with high-quality streaming, seamless playback, and premium content delivery.\n\nThe film is set in Abuja. Four rich men (the Merry Men) seduce powerful women, get contracts from the political elite, steal from the rich, give to the poor and have sex with the hottest women in town. They face their biggest challenge yet when they antagonize a notorious and corrupt politician who plans on demolishing a village to build a shopping mall.',
  details: {
    language: 'English',
    genre: 'Comedy, Drama, Action',
    cast: 'Ramsey Nouah, Ayo Makun, Jim Iyke, Falz, Ireti Doyle, Damilola Adegbite, Ufuoma McDermott, Rosaline Meurer, Nancy Isime and Linda Osifo',
    director: 'Moses Inwang',
  },
};

const DEFAULT_USER_DATA: UserData = {
  name: 'SPRED Demo Channel',
  subscribers: '1,253,341',
  avatar: 'https://via.placeholder.com/50x50/FF6B35/ffffff?text=SPRED',
};

export const PlayVideosRefactored: React.FC<PlayVideosProps> = ({
  onTabPress = () => {},
  onPlayPress = () => console.log('Play video'),
  videoData = DEFAULT_VIDEO_DATA,
  userData = DEFAULT_USER_DATA,
  isLoading = false,
  error = null,
  route,
}) => {
  // State
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('ABOUT');
  const [popupAnimation] = useState(new Animated.Value(0));
  const videoRef = useRef<any>(null);

  // Custom hooks
  const { movieItem, isVideoFullscreen, handleFullscreenChange, ...videoActions } = useVideoManagement();

    const { isAddedToList, showAddedPopup, toggleFavorite, hidePopup } = useFavorites(movieItem);

  // Memoized video data
  const actualVideoData = useMemo(() => {
    if (!movieItem) return videoData;

    return {
      thumbnail: movieItem.thumbnailUrl || videoData.thumbnail,
      title: movieItem.title || videoData.title,
      genre: movieItem.genre || videoData.genre,
      year: movieItem.year || videoData.year,
      views: videoData.views,
      downloads: videoData.downloads,
      shares: videoData.shares,
      description: movieItem.description || videoData.description,
      details: movieItem.details || videoData.details,
    };
  }, [movieItem, videoData]);

  // Event handlers
  const handleTabPress = useCallback((tab: typeof TABS[number]) => {
    setActiveTab(tab);
    onTabPress(tab);
  }, [onTabPress]);

  const handleAddToListPress = useCallback(() => {
    console.log('Add to list');
    if (movieItem) {
      toggleFavorite(movieItem, actualVideoData.title, actualVideoData.thumbnail, actualVideoData.genre);
    }
  }, [movieItem, actualVideoData, toggleFavorite]);

  // Loading state
  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={styles.loadingText}>Loading video details...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => console.log('Retry loading')}
        >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
          onPress={videoActions.handleBackPress}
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
          videoUrl="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
          isFullscreen={false}
          onFullscreenChange={() => {}}
          onLoad={(data) => console.log('Video loaded:', data)}
          onError={(error) => console.log('Video error:', error)}
          paused={true}
        />
      </View>

      {/* Added to List Popup */}
      <AddedListPopup
        show={showAddedPopup}
        onHide={hidePopup}
        animation={popupAnimation}
      />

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
                  {actualVideoData.views} • {actualVideoData.downloads} • {actualVideoData.shares}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtonsRow}>
                <View style={styles.actionButtonsContainer}>
                  <ActionButton
                    icon={isAddedToList ? "✓" : "+"}
                    text={isAddedToList ? "ADDED" : "ADD TO LIST"}
                    onPress={handleAddToListPress}
                    isAdded={isAddedToList}
                    accessibilityLabel={isAddedToList ? "Remove from list" : "Add to list"}
                  />

                  <ActionButton
                    icon={ICONS.SHARE}
                    text="SHARE"
                    onPress={videoActions.handleSharePress}
                    accessibilityLabel="Share video"
                  />

                  <ActionButton
                    icon={ICONS.FILE_DOWNLOAD}
                    text="VIEW DOWNLOADS"
                    onPress={videoActions.handleViewDownloadsPress}
                    accessibilityLabel="View downloads"
                  />
                </View>
              </View>

              {/* Main Action Buttons */}
              <View style={styles.mainButtonsRow}>
                <TouchableOpacity
                  style={styles.downloadButton}
                  onPress={videoActions.handleDownloadPress}
                  accessibilityRole="button"
                  accessibilityLabel="Download video"
                >
                  <Text style={styles.downloadButtonText}>DOWNLOAD</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.spredButton}
                  onPress={videoActions.handleSpredPress}
                  accessibilityRole="button"
                  accessibilityLabel="Spred video"
                >
                  <Text style={styles.spredButtonText}>SPRED</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Profile Section */}
            <ProfileSection
              userData={userData}
              onSubscribePress={videoActions.handleSubscribePress}
            />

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
            <ThumbnailGrid onThumbnailPress={videoActions.handleThumbnailPress} />
          </ScrollView>
        </>
      )}
    </View>
  );
};

export default PlayVideosRefactored;