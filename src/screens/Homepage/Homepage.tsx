import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Text,
  Dimensions,
  StatusBar,
  ImageSourcePropType,
  RefreshControl,
  Animated,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { Spacing } from '../../theme/Variables';
import { AppHeader } from '../../components/Streaming/AppHeader';
import { CategorySection } from '../../components/Streaming/CategorySection';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../@types/navigation';
import { SocialInteraction } from '../../components/SocialInteraction/SocialInteraction';
import { Comments } from '../../components/Comments/Comments';

interface ContentItem {
  id: string;
  title: string;
  genre?: string;
  imageUrl?: ImageSourcePropType;
  rating?: number;
  duration?: string;
  isLive?: boolean;
  isShort?: boolean;
  isLiked?: boolean;
  isInWatchlist?: boolean;
  likes?: number;
  views?: number;
  subtitle?: string;
}

interface HeroItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: ImageSourcePropType;
  featured: boolean;
  isLive?: boolean;
  genre?: string;
}

interface HomepageProps {
  onProfilePress?: () => void;
  onContentPress?: (id: string) => void;
}

// Enhanced mock data for demonstration
const mockContent = {
  heroContent: [
    {
      id: 'hero1',
      title: 'SPRED ORIGINALS',
      subtitle: 'Exclusive African Content',
      description: 'Discover the best in African entertainment with our exclusive originals',
      imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'),
      featured: true,
    },
    {
      id: 'hero2',
      title: 'TRENDING NAIJA',
      subtitle: 'Nigerian Hits',
      description: 'The most popular Nigerian movies and series',
      imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'),
      featured: true,
    },
    {
      id: 'hero3',
      title: 'TRENDING SKITS',
      subtitle: 'Viral Comedy',
      description: 'The funniest skits taking the internet by storm',
      imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'),
      featured: true,
    },
  ],
  spredOriginals: [
    {
      id: '1',
      title: 'The Chronicles of Naija',
      imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'),
      isLive: false,
    },
    {
      id: '2',
      title: 'Lagos Nights',
      imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'),
      isLive: false,
    },
    {
      id: '3',
      title: 'African Dreams',
      imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg'),
      isLive: false,
    },
    {
      id: '4',
      title: 'Cultural Heritage',
      imageUrl: require('../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg'),
      isLive: false,
    },
  ],
  topNaija: [
    {
      id: '5',
      title: 'Gidi Up',
      imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg'),
      isLive: false,
    },
    {
      id: '6',
      title: 'The Johnsons',
      imageUrl: require('../../../assets/posters/Dear-Affy-Poster-1.jpeg'),
      isLive: false,
    },
    {
      id: '7',
      title: 'Tinsel',
      imageUrl: require('../../../assets/posters/Last-Flight-to-Abuja-poster.jpg'),
      isLive: false,
    },
    {
      id: '8',
      title: 'Hush',
      imageUrl: require('../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg'),
      isLive: false,
    },
  ],
  trendingSkits: [
    {
      id: '9',
      title: 'Mark Angel Comedy',
      imageUrl: require('../../../assets/posters/PHOTO-2020-03-13-19-50-314.jpg'),
      isLive: false,
    },
    {
      id: '10',
      title: 'Taooma',
      imageUrl: require('../../../assets/posters/October1_movie_poster.jpg'),
      isLive: false,
    },
    {
      id: '11',
      title: 'Mr Macaroni',
      imageUrl: require('../../../assets/posters/30-Days-in-Atlanta1.jpg'),
      isLive: false,
    },
    {
      id: '12',
      title: 'Broda Shaggi',
      imageUrl: require('../../../assets/posters/Broken-Rainbow-Poster.jpg'),
      isLive: false,
    },
  ],
  liveStream: [
    {
      id: '13',
      title: 'Lagos Fashion Week',
      imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'),
      isLive: true,
    },
    {
      id: '14',
      title: 'AFCON Live',
      imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'),
      isLive: true,
    },
    {
      id: '15',
      title: 'Music Concert',
      imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'),
      isLive: true,
    },
    {
      id: '16',
      title: 'Comedy Special',
      imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'),
      isLive: true,
    },
  ],
  shorts: [
    {
      id: '17',
      title: 'Basketmouth Comedy',
      imageUrl: require('../../../assets/shorts/63ed2a63dfce1b373d4fbbfa_basketmouth-MkDDi.jpeg'),
      isShort: true,
    },
    {
      id: '18',
      title: 'Mummy Wa Skit',
      imageUrl: require('../../../assets/shorts/Mummy-Wa-KOKO-TV-NG-1.webp'),
      isShort: true,
    },
    {
      id: '19',
      title: 'Kemi Ikuseedun',
      imageUrl: require('../../../assets/shorts/Kemi-Ikuseedun-Mummy-Wa-KOKO-TV-Nigeria-4.webp'),
      isShort: true,
    },
    {
      id: '20',
      title: 'Viral Video',
      imageUrl: require('../../../assets/shorts/67377314_695578200863923_5044956055596808122_n-1.jpg'),
      isShort: true,
    },
    {
      id: '21',
      title: 'Trending Clip',
      imageUrl: require('../../../assets/shorts/6112023112858_611202391834_729bfbcf844c423ebe3af483a71aba29.jpeg'),
      isShort: true,
    },
    {
      id: '22',
      title: 'Music Short',
      imageUrl: require('../../../assets/shorts/ab6761610000e5eb75244fe67729ad6c04edef19.jpg'),
      isShort: true,
    },
    {
      id: '23',
      title: 'Mobile Upload',
      imageUrl: require('../../../assets/shorts/IMG_5249.jpg'),
      isShort: true,
    },
    {
      id: '24',
      title: 'Street Style',
      imageUrl: require('../../../assets/shorts/IMG_5250.jpg'),
      isShort: true,
    },
    {
      id: '25',
      title: 'Fashion Moment',
      imageUrl: require('../../../assets/shorts/IMG_5256.jpg'),
      isShort: true,
    },
    {
      id: '26',
      title: 'Comedy Skit',
      imageUrl: require('../../../assets/shorts/monkele.jpg'),
      isShort: true,
    },
    {
      id: '27',
      title: 'Entertainment',
      imageUrl: require('../../../assets/shorts/x720.jpg'),
      isShort: true,
    },
  ],
};

export const Homepage: React.FC<HomepageProps> = ({
  onProfilePress,
  onContentPress,
}) => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef<ScrollView>(null);
  const { width: screenWidth } = Dimensions.get('window');
  const [activeTab, setActiveTab] = useState('ORIGINAL');
  const [refreshing, setRefreshing] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Social features state
  const [socialStats, setSocialStats] = useState<Record<string, any>>({});
  const [showComments, setShowComments] = useState(false);
  const [selectedContentId, setSelectedContentId] = useState<string>('');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refreshing content
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // TODO: Implement search functionality
  };

  // Social interaction handlers
  const handleSocialInteraction = (type: string, data: any) => {
    console.log('Social interaction:', type, data);

    switch (type) {
      case 'like':
        setSocialStats(prev => ({
          ...prev,
          [data.contentId]: {
            ...prev[data.contentId],
            likes: data.likesCount,
            isLiked: data.isLiked,
          }
        }));
        break;
      case 'comment':
        setSelectedContentId(data.contentId);
        setShowComments(true);
        break;
      case 'share':
        // Handle share action
        break;
      case 'follow':
        // Handle follow action
        break;
      case 'save':
        // Handle save action
        break;
    }
  };

  const handleCommentAdded = (comment: any) => {
    console.log('Comment added:', comment);
    // Update comment count
    setSocialStats(prev => ({
      ...prev,
      [selectedContentId]: {
        ...prev[selectedContentId],
        comments: (prev[selectedContentId]?.comments || 0) + 1,
      }
    }));
  };

  const handleMorePress = (category: string) => {
    console.log('More pressed for category:', category);

    // Map internal category names to display categories
    const categoryMap: Record<string, string> = {
      'spred-originals': 'ORIGINALS',
      'live-stream': 'LIVE',
      'top-naija': 'MOVIES',
      'trending-skits': 'COMEDY',
      'shorts': 'SHORTS'
    };

    const displayCategory = categoryMap[category];
    if (displayCategory) {
      navigation.navigate('SimpleCategoryScreen', { category: displayCategory });
    }
  };

  const handleContentPress = (id: string) => {
    // Find the content item by ID from all mock data
    const allContent = [
      ...mockContent.spredOriginals,
      ...mockContent.topNaija,
      ...mockContent.trendingSkits,
      ...mockContent.liveStream,
      ...mockContent.shorts,
      ...mockContent.heroContent
    ];

    const contentItem = allContent.find(item => item.id === id);

    if (contentItem) {
      // Check if it's a live stream
      if (contentItem.isLive) {
        // Navigate to Live player for live content
        navigation.navigate('LivePlayer');
      } else {
        // Create a movie object compatible with PlayVideos component for regular content
        const movieData = {
          _ID: contentItem.id,
          title: contentItem.title,
          thumbnailUrl: typeof contentItem.imageUrl === 'string' ? contentItem.imageUrl : undefined,
          genre: contentItem.genre || 'Various',
          year: '2024',
          description: `${contentItem.title} - Featured content on SPRED platform. ${contentItem.subtitle || ''}`,
          details: {
            language: 'English',
            genre: contentItem.genre || 'Various',
            cast: 'Various Artists',
            director: 'Various Directors'
          }
        };

        navigation.navigate('PlayVideos', { item: movieData });
      }
    } else {
      console.log(`Content with ID ${id} not found`);
    }
  };

  const handleAddToWatchlist = (id: string) => {
    console.log(`Added to watchlist: ${id}`);
    // TODO: Implement watchlist functionality
  };

  const handleShareContent = (id: string) => {
    console.log(`Share content: ${id}`);
    // TODO: Implement share functionality
  };

  const handleLikeContent = (id: string) => {
    console.log(`Liked content: ${id}`);
    // TODO: Implement like functionality
  };

  const handleDownloadContent = (id: string) => {
    console.log(`Download content: ${id}`);
    // TODO: Implement download functionality
  };

  const handleHeroScroll = (event: any) => {
    const slideIndex = Math.round(
      event.nativeEvent.contentOffset.x / Dimensions.get('window').width
    );
    setCurrentHeroIndex(slideIndex);
  };

  const handleHeroItemPress = (hero: HeroItem) => {
    handleContentPress(hero.id);
  };

  const handleLongPress = (id: string) => {
    console.log(`Long press on content: ${id}`);
    // TODO: Show context menu with options
  };

  const handleSwipeGesture = (gesture: string, id: string) => {
    console.log(`Swipe ${gesture} on content: ${id}`);
    // TODO: Implement swipe gestures
  };

  
  // Hero carousel state
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [showQuickActions, setShowQuickActions] = useState<string | null>(null);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} translucent={false} />
      
      {/* Header */}
      <AppHeader
        title="SPRED"
        onProfilePress={onProfilePress}
        onTabChange={handleTabChange}
        activeTab={activeTab}
        navigation={navigation}
      />

      {/* Main Content */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {/* Hero Carousel */}
        <View style={styles.heroContainer}>
          <ScrollView
            horizontal
            pagingEnabled={false}
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={Dimensions.get('window').width}
            snapToAlignment="center"
            onScroll={handleHeroScroll}
            scrollEventThrottle={16}
            indicatorStyle="white"
          >
            {mockContent.heroContent.map((hero, index) => (
              <View key={hero.id} style={styles.heroSlide}>
                <Image
                  source={typeof hero.imageUrl === 'string' ? { uri: hero.imageUrl } : hero.imageUrl}
                  style={styles.heroImage}
                  resizeMode="cover"
                />
                <View style={styles.heroOverlay}>
                  <View style={styles.heroContent}>
                    <Text style={styles.heroTitle}>{hero.title}</Text>
                    <Text style={styles.heroSubtitle}>{hero.subtitle}</Text>
                    <View style={styles.heroButtonContainer}>
                      <TouchableOpacity
                        style={styles.heroButton}
                        onPress={() => handleHeroItemPress(hero)}
                      >
                        <Icon name={ICONS.PLAY} size={16} color="#000" />
                        <Text style={styles.heroButtonText}>WATCH NOW</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.heroIconButton}
                        onPress={() => toggleFavorite(hero.id)}
                      >
                        <Icon
                          name={favorites.has(hero.id) ? ICONS.FAVORITE : ICONS.FAVORITE_BORDER}
                          size={20}
                          color={favorites.has(hero.id) ? '#FF6B35' : '#fff'}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.heroIconButton}
                        onPress={() => handleShareContent(hero.id)}
                      >
                        <Icon name={ICONS.SHARE} size={20} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
        {/* Top Spred Originals */}
        <CategorySection
          title="TOP SPRED ORIGINALS"
          data={mockContent.spredOriginals}
          onMorePress={() => handleMorePress('spred-originals')}
          onContentPress={handleContentPress}
          icon={ICONS.STAR}
        />

        {/* Live Stream */}
        <CategorySection
          title="LIVE"
          data={mockContent.liveStream}
          onMorePress={() => handleMorePress('live-stream')}
          onContentPress={handleContentPress}
          isLive={true}
          icon={ICONS.LIVE_TV}
        />

        {/* Top Naija */}
        <CategorySection
          title="TOP NAIJA"
          data={mockContent.topNaija}
          onMorePress={() => handleMorePress('top-naija')}
          onContentPress={handleContentPress}
          icon={ICONS.LOCATION_ON}
        />

        {/* Trending Skits */}
        <CategorySection
          title="TRENDING SKITS"
          data={mockContent.trendingSkits}
          onMorePress={() => handleMorePress('trending-skits')}
          onContentPress={handleContentPress}
          icon={ICONS.MOOD}
        />

        {/* Shorts */}
        <CategorySection
          title="SHORTS"
          data={mockContent.shorts}
          onMorePress={() => handleMorePress('shorts')}
          onContentPress={handleContentPress}
          icon={ICONS.VIDEO}
        />

  
  
        {/* Add bottom spacing for safe area */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.floatingActionButton}
        onPress={() => {
          Alert.alert(
            'Quick Actions',
            'What would you like to do?',
            [
              { text: 'Search', onPress: () => navigation.navigate('Search') },
              { text: 'Downloads', onPress: () => navigation.navigate('Download') },
              { text: 'Library', onPress: () => navigation.navigate('EnhancedLibrary', undefined) },
              { text: 'Upload', onPress: () => navigation.navigate('UploadStack', undefined) },
              { text: 'Cancel', style: 'cancel' },
            ]
          );
        }}
      >
        <Icon name={ICONS.ADD} size={24} color="#ffffff" />
      </TouchableOpacity>

      {/* Comments Modal */}
      <Comments
        contentId={selectedContentId}
        contentType="video"
        visible={showComments}
        onClose={() => setShowComments(false)}
        onCommentAdded={handleCommentAdded}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Hero Section
  heroContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  heroSlide: {
    aspectRatio: 16 / 9,
    width: Dimensions.get('window').width - 40,
    marginHorizontal: 20,
    borderRadius: 6,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffffff',
    marginBottom: -2,
    textTransform: 'uppercase',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#ffffffff',
    marginBottom: 4,
    opacity: 0.95,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  heroButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 4,
    alignSelf: 'flex-start',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  heroIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffffff',
    letterSpacing: 0.5,
  },
  heroIndicators: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  heroIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0)',
  },
  // Content Section
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    marginTop: 0,
  },
  contentContainer: {
    paddingBottom: Spacing.xl,
  },
  bottomSpacing: {
    height: Spacing.xxl,
  },
    floatingActionButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F45303',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  });