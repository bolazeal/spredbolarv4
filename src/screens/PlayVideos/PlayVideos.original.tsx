import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Platform,
  Animated,
  Pressable,
} from 'react-native';
import { YouTubeVideoPlayer } from '../../components/YouTubeVideoPlayer';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Constants for better maintainability
const COLORS = {
  primary: '#f45103',
  background: '#1a1a1a',
  surface: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#cccccc',
  textMuted: '#b0b0b0',
  textLight: '#e0e0e0',
  border: '#333333',
  overlay: 'rgba(0, 0, 0, 0.7)',
  backButton: 'rgba(255, 255, 255, 0.2)',
} as const;

const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

const TYPOGRAPHY = {
  fontSize: {
    xs: 9,
    sm: 10,
    md: 12,
    lg: 14,
    xl: 16,
    xxl: 18,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
} as const;

// Define flexible types for video data and user data
interface VideoData {
  thumbnail: string;
  title: string;
  genre: string;
  year: string;
  views: string;
  downloads: string;
  shares: string;
  description: string;
  details: {
    language: string;
    genre: string;
    cast: string;
    director: string;
  };
}

interface UserData {
  name: string;
  subscribers: string;
  avatar: string;
}

const TABS = ['ABOUT', 'CASTS & BTS', 'COMMENTS'] as const;

interface PlayVideosProps {
  onBackPress?: () => void;
  onSubscribePress?: () => void;
  onTabPress?: (tab: string) => void;
  onThumbnailPress?: (thumbnailId: number) => void;
  onPlayPress?: () => void;
  onAddToListPress?: () => void;
  onSharePress?: () => void;
  onViewDownloadsPress?: () => void;
  onDownloadPress?: () => void;
  onSpredPress?: () => void;
  videoData?: VideoData;
  userData?: UserData;
  isLoading?: boolean;
  error?: string | null;
}

// Mock data - in real app, this would come from props or API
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
    cast: 'Ramsey Nouah, Ayo Makun, Jim Iyke, Falz, Ireti Doyle, Damilola Adegbite, Ufuoma McDermott, Rosaline Meurer, Nancy Isime, Alex Asogwa and Linda Osifo',
    director: 'Moses Inwang',
  },
};

const DEFAULT_USER_DATA: UserData = {
  name: 'SPRED Demo Channel',
  subscribers: '1,253,341',
  avatar: 'https://via.placeholder.com/50x50/FF6B35/ffffff?text=SPRED',
};

const PlayVideos: React.FC<PlayVideosProps> = ({
  onTabPress = () => {},
  onPlayPress = () => console.log('Play video'),
  videoData = DEFAULT_VIDEO_DATA,
  userData = DEFAULT_USER_DATA,
  isLoading = false,
  error = null,
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('ABOUT');
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const [isAddedToList, setIsAddedToList] = useState(false);
  const [showAddedPopup, setShowAddedPopup] = useState(false);
  const [popupAnimation] = useState(new Animated.Value(0));

  // Get movie data from navigation params or use default
  const movieItem = route.params?.item;
  const actualVideoData = movieItem ? {
    thumbnail: movieItem.thumbnailUrl || DEFAULT_VIDEO_DATA.thumbnail,
    title: movieItem.title || DEFAULT_VIDEO_DATA.title,
    genre: movieItem.genre || DEFAULT_VIDEO_DATA.genre,
    year: movieItem.year || DEFAULT_VIDEO_DATA.year,
    views: DEFAULT_VIDEO_DATA.views,
    downloads: DEFAULT_VIDEO_DATA.downloads,
    shares: DEFAULT_VIDEO_DATA.shares,
    description: movieItem.description || DEFAULT_VIDEO_DATA.description,
    details: movieItem.details || DEFAULT_VIDEO_DATA.details,
  } : DEFAULT_VIDEO_DATA;

  // Check if movie is already in favorites
  useEffect(() => {
    const checkIfInFavorites = async () => {
      if (movieItem) {
        const favorites = await getDataJson('Favorites') || [];
        const isInFavorites = favorites.some((fav: any) =>
          fav.id === movieItem.id || fav.title === movieItem.title
        );
        setIsAddedToList(isInFavorites);
      }
    };
    checkIfInFavorites();
  }, [movieItem]);

  // Show popup animation
  useEffect(() => {
    if (showAddedPopup) {
      Animated.sequence([
        Animated.timing(popupAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(1500),
        Animated.timing(popupAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowAddedPopup(false);
      });
    }
  }, [showAddedPopup, popupAnimation]);

  const handleAddToList = async () => {
    if (!movieItem) return;

    try {
      const favorites = await getDataJson('Favorites') || [];
      const existingIndex = favorites.findIndex((fav: any) =>
        fav.id === movieItem.id || fav.title === movieItem.title
      );

      if (existingIndex >= 0) {
        // Remove from favorites
        favorites.splice(existingIndex, 1);
        setIsAddedToList(false);
      } else {
        // Add to favorites
        const favoriteItem = {
          id: movieItem.id || `fav-${Date.now()}`,
          title: movieItem.title || actualVideoData.title,
          thumbnailUrl: movieItem.thumbnailUrl || actualVideoData.thumbnail,
          addedAt: Date.now(),
          genre: movieItem.genre || actualVideoData.genre,
          rating: movieItem.rating,
          duration: movieItem.duration || '2h 30m',
          category: movieItem.category || 'movies',
          type: movieItem.type || 'Movie',
        };
        favorites.push(favoriteItem);
        setIsAddedToList(true);
        setShowAddedPopup(true);
      }

      await storeDataJson('Favorites', favorites);
    } catch (error) {
      console.error('Error updating favorites:', error);
    }
  };

  const handleTabPress = (tab: typeof TABS[number]) => {
    setActiveTab(tab);
    onTabPress(tab);
  };

  const onBackPress = () => {
    navigation.goBack();
  }

  const onAddToListPress = () => {
    console.log('Add to list');
    handleAddToList();
  };

  const onSharePress = () => {
    console.log('Share');
    // Implement share functionality or navigate to share modal
    navigation.navigate('ShareModal', { videoId: 'demo-video' });
  };

  const onViewDownloadsPress = () => {
    console.log('View downloads');
    // Navigate to enhanced library screen with downloads tab active
    (navigation as any).navigate('LibraryStack', { screen: 'EnhancedLibrary' });
  };

  const onDownloadPress = () => {
    console.log('Download');
    // Navigate to download items screen with video URL
    const videoUrl = movieItem?.videoKey || movieItem?.trailerKey || 'dummy-video-key';
    navigation.navigate('DownloadItems', { url: videoUrl });
  };

  const onSpredPress = () => {
    console.log('Spred');
    // Navigate to spred functionality
    navigation.navigate('Spred', { videoId: 'demo-video' });
  };

  const onSubscribePress = () => {
    console.log('Subscribe');
    // Navigate to subscribe or account screen
    navigation.navigate('Account');
  };

  const onThumbnailPress = (thumbnailId: number) => {
    console.log(`Thumbnail ${thumbnailId} pressed`);
    // Navigate to related video or playlist
    navigation.navigate('Homepage', { screen: 'Category', params: { id: `related-${thumbnailId}` } });
  };

  // Memoized thumbnail data to avoid recreating on every render
  const thumbnailData = useMemo(() =>
    Array.from({ length: 9 }, (_, i) => ({
      id: i + 1,
      uri: `https://via.placeholder.com/58x87/666666/ffffff?text=Thumb+${i + 1}`,
    })), []
  );

  // Memoized tab content to avoid unnecessary re-renders
  const renderTabContent = useMemo(() => {
    switch (activeTab) {
      case 'ABOUT':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.description}>
              {actualVideoData.description}
            </Text>
            <View style={styles.detailsSection}>
              <Text style={styles.detailsText}>
                {`Language: ${actualVideoData.details.language}\n\n`}
                {`Genre: ${actualVideoData.details.genre}\n\n`}
                {`Cast: ${actualVideoData.details.cast}\n\n`}
                {`Director: ${actualVideoData.details.director}`}
              </Text>
            </View>
          </View>
        );
      case 'CASTS & BTS':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Cast & Crew</Text>
            <Text style={styles.castsText}>
              {actualVideoData.details.cast}
            </Text>
          </View>
        );
      case 'COMMENTS':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Comments</Text>
            <Text style={styles.commentsText}>Comments section coming soon...</Text>
          </View>
        );
      default:
        return null;
    }
  }, [activeTab, actualVideoData]);

  // Show loading state
  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={styles.loadingText}>Loading video details...</Text>
      </View>
    );
  }

  // Show error state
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

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBackPress}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Icon name={ICONS.ARROW_LEFT} size={24} color={COLORS.text} />
      </TouchableOpacity>

      {/* Fixed Video Player - Outside ScrollView */}
      <View style={[styles.fixedVideoContainer, { zIndex: isVideoFullscreen ? 9999 : 15 }]}>
        <YouTubeVideoPlayer
          videoUrl="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4
          "
          thumbnailUrl={actualVideoData.thumbnail}
          title={actualVideoData.title}
          channelName={userData.name}
          channelAvatar={userData.avatar}
          views={actualVideoData.views}
          uploadTime={actualVideoData.year}
          onVideoEnd={() => console.log('Video ended')}
          onVideoError={(error) => console.log('Video error:', error)}
          onVideoLoad={(data) => console.log('Video loaded:', data)}
          onFullscreenChange={(isFullscreen) => {
            // Update the parent component's state if needed
            console.log('Fullscreen state changed:', isFullscreen);
            setIsVideoFullscreen(isFullscreen);
          }}
          autoPlay={false}
          showVideoInfo={true}
        />
      </View>

      {/* Added to List Popup */}
      {showAddedPopup && (
        <Animated.View style={[
          styles.popupContainer,
          {
            opacity: popupAnimation,
            transform: [
              {
                translateY: popupAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}>
          <View style={styles.popupContent}>
            <Text style={styles.popupText}>ADDED TO THE LIST</Text>
          </View>
        </Animated.View>
      )}

      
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
            
            <View
              style={styles.actionButtonsRow}
            >
              <View style={styles.actionButtonsContainer}>
               <Pressable
                 style={({pressed}) => [
                   styles.secondaryButton,
                   isAddedToList && styles.addedButton,
                   pressed && styles.buttonPressed
                 ]}
                 onPress={onAddToListPress}
                 accessibilityRole="button"
                 accessibilityLabel={isAddedToList ? "Remove from list" : "Add to list"}
               >
                 <View style={styles.buttonContent}>
                   <Text style={[styles.iconText, isAddedToList && styles.addedIconText]}>{isAddedToList ? "✓" : "+"}</Text>
                   <Text style={[styles.secondaryButtonText, isAddedToList && styles.addedButtonText]}>{isAddedToList ? "ADDED" : "ADD TO LIST"}</Text>
                 </View>
               </Pressable>

               <Pressable
                 style={({pressed}) => [
                   styles.secondaryButton,
                   pressed && styles.buttonPressed
                 ]}
                 onPress={onSharePress}
                 accessibilityRole="button"
                 accessibilityLabel="Share video"
               >
                 <View style={styles.buttonContent}>
                   <Icon name={ICONS.SHARE} size={12} color={COLORS.primary} />
                   <Text style={styles.secondaryButtonText}>SHARE</Text>
                 </View>
               </Pressable>

               <Pressable
                 style={({pressed}) => [
                   styles.secondaryButton,
                   pressed && styles.buttonPressed
                 ]}
                 onPress={onViewDownloadsPress}
                 accessibilityRole="button"
                 accessibilityLabel="View downloads"
               >
                 <View style={styles.buttonContent}>
                   <Icon name={ICONS.FILE_DOWNLOAD} size={12} color={COLORS.primary} />
                   <Text style={styles.secondaryButtonText}>VIEW DOWNLOADS</Text>
                 </View>
               </Pressable>
              </View>
            </View>
            
            <View style={styles.mainButtonsRow}>
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={onDownloadPress}
                accessibilityRole="button"
                accessibilityLabel="Download video"
              >
                <Text style={styles.downloadButtonText}>DOWNLOAD</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.spredButton}
                onPress={onSpredPress}
                accessibilityRole="button"
                accessibilityLabel="Spred video"
              >
                <Text style={styles.spredButtonText}>SPRED</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* User Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.profileInfo}>
              <Image
                source={{ uri: userData.avatar }}
                style={styles.avatar}
                accessibilityRole="image"
                accessibilityLabel={`${userData.name} avatar`}
                onError={() => console.log('Avatar failed to load')}
              />
              <View style={styles.userDetails}>
                <Text style={styles.userName} numberOfLines={1}>
                  {userData.name}
                </Text>
                <Text style={styles.subscriberCount} numberOfLines={1}>
                  {userData.subscribers}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.subscribeButton}
              onPress={onSubscribePress}
              accessibilityRole="button"
              accessibilityLabel="Subscribe to channel"
            >
              <Text style={styles.subscribeText}>SUBSCRIBE</Text>
            </TouchableOpacity>
          </View>
          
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
            {renderTabContent}
          </View>
          
          {/* Thumbnail Grid */}
          <View style={styles.thumbnailGrid}>
            {thumbnailData.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.thumbnailContainer}
                onPress={() => onThumbnailPress(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Video thumbnail ${item.id}`}
                disabled={isLoading}
              >
                <Image
                  source={{ uri: item.uri }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
    marginTop: (SCREEN_HEIGHT * 0.3) + (Platform.OS === 'ios' ? 44 : 56), // Leave space for fixed video player + status bar
  },
  scrollContent: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 80, // Position below status bar and within video player area
    left: SPACING.md,
    zIndex: 20, // Above video player
  },
  backButtonIcon: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    padding: SPACING.sm,
  },
  fixedVideoContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 56, // Account for status bar
    left: 0,
    right: 0,
    zIndex: 15, // Above back button
  },
  videoContainer: {
    position: 'relative',
    marginTop: Platform.OS === 'ios' ? 44 : 56,
    marginBottom: SPACING.md,
  },
  videoThumbnail: {
    width: SCREEN_WIDTH - (SPACING.md * 2),
    height: 205,
    marginHorizontal: SPACING.md,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  playButtonContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.text,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  playIcon: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    marginLeft: 3,
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.sm,
    backgroundColor: '#4A4A4A', // Specific grey background as requested
    marginHorizontal: SPACING.md,
    borderRadius: 8,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  userDetails: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  userName: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.extrabold,
    marginBottom: SPACING.xs,
  },
  subscriberCount: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  subscribeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 6,
    minWidth: 100,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  subscribeText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    justifyContent: 'space-around',
  },
  tab: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: COLORS.surface,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    textAlign: 'center',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  tabIndicator: {
    height: 3,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
    borderRadius: 1.5,
  },
  contentSection: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  tabContent: {
    paddingVertical: SPACING.md,
  },
  description: {
    color: COLORS.textLight,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
    marginBottom: SPACING.lg,
  },
  detailsSection: {
    marginTop: SPACING.lg,
  },
  detailsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginBottom: SPACING.md,
  },
  castsText: {
    color: COLORS.textLight,
    fontSize: TYPOGRAPHY.fontSize.md,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
  },
  commentsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontStyle: 'italic',
  },
  thumbnailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
  },
  thumbnailContainer: {
    marginBottom: SPACING.sm,
  },
  thumbnail: {
    width: 58,
    height: 87,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  // Loading and Error States
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  errorText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.md,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: 8,
  },
  retryText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  // Header Section Styles
  headerSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.sm,
  },
  titleSection: {
    marginBottom: SPACING.sm,
  },
  movieTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.extrabold,
    lineHeight: TYPOGRAPHY.fontSize.xxl * TYPOGRAPHY.lineHeight.tight,
    marginBottom: SPACING.xs,
  },
  genreYear: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  statsSection: {
    marginBottom: SPACING.lg,
  },
  statsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
  },
  actionButtonsRow: {
    marginBottom: SPACING.lg,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
    textAlign: 'center',
    numberOfLines: 1,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.extrabold,
  },
  addedButton: {
    backgroundColor: '#2d5a2d',
    borderColor: '#4CAF50',
  },
  addedButtonText: {
    color: '#4CAF50',
  },
  addedIconText: {
    color: '#4CAF50',
  },
  buttonPressed: {
    backgroundColor: COLORS.border,
    transform: [{ scale: 0.98 }],
  },
  mainButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  downloadButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  downloadButtonText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  spredButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.text,
  },
  spredButtonText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  // Popup Styles
  popupContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 280 : 300,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  popupContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  popupText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  });

export default PlayVideos;