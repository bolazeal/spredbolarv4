import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  RefreshControl,
  Dimensions,
  FlatList,
  Animated,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import LiveStreamManager from '../../services/LiveStreamManager';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface LiveStream {
  id: string;
  title: string;
  streamer: string;
  viewers: number;
  thumbnail: string | number;
  category: string;
  isLive: boolean;
  startTime: string; // Changed from Date to string for serialization
  chatEnabled: boolean;
  streamUrl?: string;
  quality?: 'low' | 'medium' | 'high';
  tags?: string[];
  description?: string;
}

interface UpcomingStream {
  id: string;
  title: string;
  streamer: string;
  scheduledTime: Date;
  thumbnail: string | number;
  category: string;
  description?: string;
  reminderSet?: boolean;
}

interface EnhancedLiveCategoryScreenProps {
  route: {
    params: {
      category: string;
    };
  };
}

// Enhanced live stream data with more details
const enhancedLiveStreams: LiveStream[] = [
  {
    id: '19',
    title: 'Lagos Fashion Week Live',
    streamer: 'Fashion TV Nigeria',
    viewers: 15420,
    thumbnail: require('../../../assets/actors-hero/Linda-Osifo.png'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 3600000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    quality: 'high',
    tags: ['fashion', 'lifestyle', 'entertainment'],
    description: 'Live coverage of the biggest fashion event in West Africa featuring top designers and models.',
  },
  {
    id: '20',
    title: 'AFCON 2024 Live Match',
    streamer: 'Sports Central',
    viewers: 89340,
    thumbnail: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 1800000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    quality: 'high',
    tags: ['sports', 'football', 'live'],
    description: 'Live coverage of the Africa Cup of Nations match between Nigeria and Ghana.',
  },
  {
    id: '21',
    title: 'Gospel Music Concert',
    streamer: 'Worship Hub',
    viewers: 12450,
    thumbnail: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 2400000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    quality: 'medium',
    tags: ['music', 'gospel', 'worship'],
    description: 'An evening of uplifting gospel music featuring top Nigerian gospel artists.',
  },
  {
    id: '22',
    title: 'Comedy Night Live',
    streamer: 'Laugh Africa',
    viewers: 23890,
    thumbnail: require('../../../assets/actors-hero/AY-Comedian.jpg'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 1200000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    quality: 'medium',
    tags: ['comedy', 'entertainment', 'live'],
    description: 'Live comedy show featuring Nigeria\'s top comedians performing stand-up routines.',
  },
  {
    id: '23',
    title: 'Tech Conference Live',
    streamer: 'Innovate Africa',
    viewers: 8760,
    thumbnail: require('../../../assets/actors-hero/Linda-Osifo.png'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 900000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    quality: 'high',
    tags: ['technology', 'conference', 'innovation'],
    description: 'Live coverage of the biggest tech conference in Africa featuring startup pitches and keynote speeches.',
  },
  {
    id: '24',
    title: 'Football Match Live',
    streamer: 'Sports Plus',
    viewers: 125600,
    thumbnail: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'),
    category: 'LIVE',
    isLive: true,
    startTime: new Date(Date.now() - 3000000).toISOString(), // Convert to ISO string
    chatEnabled: true,
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    quality: 'high',
    tags: ['sports', 'football', 'premier-league'],
    description: 'Live Premier League match with expert commentary and analysis.',
  },
];

const upcomingStreams: UpcomingStream[] = [
  {
    id: 'upcoming1',
    title: 'Cooking Masterclass',
    streamer: 'Chef Africa',
    scheduledTime: new Date(Date.now() + 3600000), // 1 hour from now
    thumbnail: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'),
    category: 'LIVE',
    description: 'Learn to prepare authentic Nigerian dishes with professional chefs.',
  },
  {
    id: 'upcoming2',
    title: 'Morning News Live',
    streamer: 'News Central',
    scheduledTime: new Date(Date.now() + 7200000), // 2 hours from now
    thumbnail: require('../../../assets/actors-hero/Linda-Osifo.png'),
    category: 'LIVE',
    description: 'Your daily dose of news, weather, and current affairs.',
  },
];

const EnhancedLiveCategoryScreen: React.FC<EnhancedLiveCategoryScreenProps> = ({ route }) => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>(enhancedLiveStreams);
  const [upcoming, setUpcoming] = useState<UpcomingStream[]>(upcomingStreams);
  const [totalViewers, setTotalViewers] = useState(0);
  const [featuredStream, setFeaturedStream] = useState<LiveStream | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const { category } = route.params;

  useEffect(() => {
    // Animate screen entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Initialize live stream manager
    const streamManager = LiveStreamManager.getInstance();
    streamManager.initializeStreams();

    // Calculate total viewers
    const total = enhancedLiveStreams.reduce((sum, stream) => sum + stream.viewers, 0);
    setTotalViewers(total);

    // Set featured stream (most viewers)
    const featured = enhancedLiveStreams.reduce((prev, current) =>
      prev.viewers > current.viewers ? prev : current
    );
    setFeaturedStream(featured);

    // Simulate real-time viewer updates
    const viewerInterval = setInterval(() => {
      setLiveStreams(prev => prev.map(stream => ({
        ...stream,
        viewers: stream.viewers + Math.floor(Math.random() * 20 - 10),
      })));
    }, 5000);

    return () => clearInterval(viewerInterval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);

    // Simulate refresh with new viewer counts
    setTimeout(() => {
      setLiveStreams(prev => prev.map(stream => ({
        ...stream,
        viewers: stream.viewers + Math.floor(Math.random() * 100),
      })));
      setRefreshing(false);
    }, 2000);
  };

  const handleStreamPress = (stream: LiveStream) => {
    navigation.navigate('LiveStreamingPage', {
      stream: {
        ...stream,
        thumbnail: typeof stream.thumbnail === 'string' ? stream.thumbnail : '',
      }
    });
  };

  const handleSetReminder = (streamId: string) => {
    setUpcoming(prev => prev.map(stream =>
      stream.id === streamId
        ? { ...stream, reminderSet: !stream.reminderSet }
        : stream
    ));
  };

  const filteredStreams = liveStreams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.streamer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || stream.tags?.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(liveStreams.flatMap(stream => stream.tags || [])));

  const formatViewerCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const formatTime = (date: Date): string => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) return `in ${hours}h ${minutes}m`;
    return `in ${minutes}m`;
  };

  const renderFeaturedStream = () => {
    if (!featuredStream) return null;

    return (
      <TouchableOpacity
        style={[styles.featuredContainer, { backgroundColor: colors.surface }]}
        onPress={() => handleStreamPress(featuredStream)}
      >
        <Image
          source={featuredStream.thumbnail || require('../../../assets/actors-hero/Linda-Osifo.png')}
          style={styles.featuredImage}
        />
      <View style={styles.featuredOverlay}>
        <View style={styles.liveBadge}>
          <Icon name="fiber-manual-record" size={12} color="#FF0000" />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
        <Text style={styles.featuredTitle}>{featuredStream?.title}</Text>
        <Text style={styles.featuredStreamer}>{featuredStream?.streamer}</Text>
        <View style={styles.featuredStats}>
          <Icon name="visibility" size={16} color="#fff" />
          <Text style={styles.featuredViewers}>
            {formatViewerCount(featuredStream?.viewers || 0)} watching
          </Text>
        </View>
      </View>
    </TouchableOpacity>
    );
  };

  const renderLiveStreamCard = ({ item }: { item: LiveStream }) => (
    <TouchableOpacity
      style={[styles.streamCard, { backgroundColor: colors.surface }]}
      onPress={() => handleStreamPress(item)}
    >
      <View style={styles.streamImageContainer}>
        <Image
          source={item.thumbnail || require('../../../assets/actors-hero/Linda-Osifo.png')}
          style={styles.streamImage}
        />
        <View style={styles.streamOverlay}>
          <View style={styles.liveBadge}>
            <Icon name="fiber-manual-record" size={8} color="#FF0000" />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.viewerBadge}>
            <Icon name="visibility" size={12} color="#fff" />
            <Text style={styles.viewerText}>{formatViewerCount(item.viewers)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.streamInfo}>
        <Text style={[styles.streamTitle, { color: colors.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.streamerName, { color: colors.textSecondary }]}>
          {item.streamer}
        </Text>

        {item.tags && item.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <View key={index} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderUpcomingStream = ({ item }: { item: UpcomingStream }) => (
    <TouchableOpacity style={[styles.upcomingCard, { backgroundColor: colors.surface }]}>
      <Image
        source={item.thumbnail || require('../../../assets/actors-hero/Linda-Osifo.png')}
        style={styles.upcomingImage}
      />
      <View style={styles.upcomingInfo}>
        <Text style={[styles.upcomingTitle, { color: colors.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.upcomingStreamer, { color: colors.textSecondary }]}>
          {item.streamer}
        </Text>
        <View style={styles.upcomingTimeContainer}>
          <Icon name="schedule" size={14} color={colors.textSecondary} />
          <Text style={[styles.upcomingTime, { color: colors.textSecondary }]}>
            {formatTime(item.scheduledTime)}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.reminderButton, { backgroundColor: item.reminderSet ? colors.primary : colors.surface }]}
        onPress={() => handleSetReminder(item.id)}
      >
        <Icon
          name={item.reminderSet ? "notifications-active" : "notifications-none"}
          size={20}
          color={item.reminderSet ? "#fff" : colors.text}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View
        style={[
          styles.animatedContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.primary }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{category}</Text>
            <View style={styles.statsContainer}>
              <Icon name="live-tv" size={16} color="#fff" />
              <Text style={styles.statsText}>
                {liveStreams.length} live • {formatViewerCount(totalViewers)} viewers
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Icon name="search" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
          <Icon name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search live streams..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Tags Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsScrollContainer}
        >
          <TouchableOpacity
            style={[
              styles.tagFilter,
              { backgroundColor: !selectedTag ? colors.primary : colors.surface }
            ]}
            onPress={() => setSelectedTag(null)}
          >
            <Text style={[
              styles.tagFilterText,
              { color: !selectedTag ? '#fff' : colors.text }
            ]}>All</Text>
          </TouchableOpacity>
          {allTags.map((tag, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.tagFilter,
                { backgroundColor: selectedTag === tag ? colors.primary : colors.surface }
              ]}
              onPress={() => setSelectedTag(tag)}
            >
              <Text style={[
                styles.tagFilterText,
                { color: selectedTag === tag ? '#fff' : colors.text }
              ]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#F45303"
              colors={['#F45303']}
            />
          }
        >
          {/* Featured Stream */}
          {featuredStream && renderFeaturedStream()}

          {/* Live Streams Section */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Live Now</Text>
              <View style={styles.sectionBadge}>
                <Text style={styles.sectionBadgeText}>{filteredStreams.length}</Text>
              </View>
            </View>

            {filteredStreams.length > 0 ? (
              <FlatList
                data={filteredStreams}
                renderItem={renderLiveStreamCard}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={styles.streamsList}
              />
            ) : (
              <View style={[styles.emptyContainer, { backgroundColor: colors.surface }]}>
                <Icon name="live-tv" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  No live streams found
                </Text>
              </View>
            )}
          </View>

          {/* Upcoming Streams Section */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming</Text>
              <View style={styles.sectionBadge}>
                <Text style={styles.sectionBadgeText}>{upcoming.length}</Text>
              </View>
            </View>

            {upcoming.length > 0 ? (
              upcoming.map((item) => renderUpcomingStream({ item }))
            ) : (
              <View style={[styles.emptyContainer, { backgroundColor: colors.surface }]}>
                <Icon name="schedule" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  No upcoming streams
                </Text>
              </View>
            )}
          </View>

          {/* Quick Stats */}
          <View style={[styles.statsCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statsCardTitle, { color: colors.text }]}>Live Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {formatViewerCount(totalViewers)}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Viewers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {liveStreams.length}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Live Streams</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {formatViewerCount(Math.max(...liveStreams.map(s => s.viewers)))}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Peak Viewers</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 8,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statsText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  searchButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  tagsScrollContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tagFilter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  tagFilterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  featuredContainer: {
    height: 200,
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF0000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featuredStreamer: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 8,
  },
  featuredStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredViewers: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sectionBadge: {
    backgroundColor: '#F45303',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sectionBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  streamsList: {
    paddingHorizontal: 16,
  },
  streamCard: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  streamImageContainer: {
    width: 120,
    height: 80,
  },
  streamImage: {
    width: '100%',
    height: '100%',
  },
  streamOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  viewerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  streamInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  streamTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  streamerName: {
    fontSize: 12,
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  upcomingCard: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 12,
    marginHorizontal: 16,
    padding: 12,
    alignItems: 'center',
  },
  upcomingImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
  },
  upcomingInfo: {
    flex: 1,
    marginLeft: 12,
  },
  upcomingTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  upcomingStreamer: {
    fontSize: 12,
    marginBottom: 4,
  },
  upcomingTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upcomingTime: {
    fontSize: 12,
    marginLeft: 4,
  },
  reminderButton: {
    padding: 8,
    borderRadius: 20,
  },
  emptyContainer: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  statsCard: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  statsCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default EnhancedLiveCategoryScreen;