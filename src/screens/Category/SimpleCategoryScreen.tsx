import React, { useState, useEffect } from 'react';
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
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import { Spacing } from '../../theme/Variables';
import LiveStreamManager from '../../services/LiveStreamManager';

const { width: screenWidth } = Dimensions.get('window');

interface ContentItem {
  id: string;
  title: string;
  imageUrl: any;
  duration?: string;
  isLive?: boolean;
}

interface SimpleCategoryScreenProps {
  route: {
    params: {
      category: string;
    };
  };
}

// Mock data for different categories
const mockContent: Record<string, ContentItem[]> = {
  ORIGINALS: [
    { id: '1', title: 'The Chronicles of Naija', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '2h 15m' },
    { id: '2', title: 'Lagos Nights', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '1h 45m' },
    { id: '3', title: 'African Dreams', imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg'), duration: '2h 30m' },
    { id: '4', title: 'Cultural Heritage', imageUrl: require('../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg'), duration: '1h 55m' },
    { id: '5', title: 'Modern Love', imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg'), duration: '2h 5m' },
    { id: '6', title: 'City Lights', imageUrl: require('../../../assets/posters/Last-Flight-to-Abuja-poster.jpg'), duration: '1h 40m' },
  ],
  MOVIES: [
    { id: '7', title: 'The Figurine', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '2h 20m' },
    { id: '8', title: 'Half of a Yellow Sun', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '2h 45m' },
    { id: '9', title: 'October 1', imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg'), duration: '2h 10m' },
    { id: '10', title: 'The CEO', imageUrl: require('../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg'), duration: '1h 50m' },
    { id: '11', title: 'Chief Daddy', imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg'), duration: '2h 15m' },
    { id: '12', title: 'The Bling Lagosians', imageUrl: require('../../../assets/posters/Dear-Affy-Poster-1.jpeg'), duration: '1h 55m' },
  ],
  SERIES: [
    { id: '13', title: 'The Johnsons', imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg'), duration: '30m' },
    { id: '14', title: 'Tinsel', imageUrl: require('../../../assets/posters/Dear-Affy-Poster-1.jpeg'), duration: '25m' },
    { id: '15', title: 'Hush', imageUrl: require('../../../assets/posters/Last-Flight-to-Abuja-poster.jpg'), duration: '45m' },
    { id: '16', title: 'Gidi Up', imageUrl: require('../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg'), duration: '35m' },
    { id: '17', title: 'Africa Magic', imageUrl: require('../../../assets/posters/PHOTO-2020-03-13-19-50-314.jpg'), duration: '40m' },
    { id: '18', title: 'Studio Extra', imageUrl: require('../../../assets/posters/October1_movie_poster.jpg'), duration: '30m' },
  ],
  LIVE: [], // This will be populated by LiveStreamManager
  SHORTS: [
    { id: '25', title: 'Basketmouth Comedy', imageUrl: require('../../../assets/shorts/63ed2a63dfce1b373d4fbbfa_basketmouth-MkDDi.jpeg'), duration: '1m' },
    { id: '26', title: 'Mummy Wa Skit', imageUrl: require('../../../assets/shorts/Mummy-Wa-KOKO-TV-NG-1.webp'), duration: '45s' },
    { id: '27', title: 'Kemi Ikuseedun', imageUrl: require('../../../assets/shorts/Kemi-Ikuseedun-Mummy-Wa-KOKO-TV-Nigeria-4.webp'), duration: '1m' },
    { id: '28', title: 'Viral Video', imageUrl: require('../../../assets/shorts/67377314_695578200863923_5044956055596808122_n-1.jpg'), duration: '30s' },
    { id: '29', title: 'Trending Clip', imageUrl: require('../../../assets/shorts/6112023112858_611202391834_729bfbcf844c423ebe3af483a71aba29.jpeg'), duration: '50s' },
    { id: '30', title: 'Mobile Upload', imageUrl: require('../../../assets/shorts/IMG_5249.jpg'), duration: '40s' },
  ],
  SPORTS: [
    { id: '31', title: 'Football Match', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '90m' },
    { id: '32', title: 'Basketball Game', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '120m' },
    { id: '33', title: 'Tennis Tournament', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '180m' },
    { id: '34', title: 'Athletics', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '150m' },
    { id: '35', title: 'Match Highlights', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '15m' },
    { id: '36', title: 'Best Goals', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '10m' },
  ],
  NEWS: [
    { id: '37', title: 'Headline News', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '15m' },
    { id: '38', title: 'Politics Update', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '20m' },
    { id: '39', title: 'Business News', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '25m' },
    { id: '40', title: 'Entertainment News', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '15m' },
    { id: '41', title: 'Expert Analysis', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '30m' },
    { id: '42', title: 'Market Update', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '20m' },
  ],
  MUSIC: [
    { id: '43', title: 'Latest Hits', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '4m' },
    { id: '44', title: 'Music Videos', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '5m' },
    { id: '45', title: 'Live Performances', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '6m' },
    { id: '46', title: 'Concerts', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '10m' },
    { id: '47', title: 'Afrobeats Mix', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '60m' },
    { id: '48', title: 'Throwback Hits', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '45m' },
  ],
  DRAMA: [
    { id: '49', title: 'Romantic Stories', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '2h 15m' },
    { id: '50', title: 'Family Dramas', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '2h 30m' },
    { id: '51', title: 'Thriller Series', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '1h 45m' },
    { id: '52', title: 'Historical Dramas', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '2h 20m' },
    { id: '53', title: 'Love Stories', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '1h 55m' },
    { id: '54', title: 'Family Sagas', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '2h 10m' },
  ],
  DOCUMENTARY: [
    { id: '55', title: 'Wildlife Stories', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '1h 30m' },
    { id: '56', title: 'Historical Events', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '2h' },
    { id: '57', title: 'Science Discoveries', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '1h 45m' },
    { id: '58', title: 'Biographies', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '1h 20m' },
    { id: '59', title: 'Nature Series', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '55m' },
    { id: '60', title: 'History Channel', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '45m' },
  ],
  KIDS: [
    { id: '61', title: 'Cartoon Series', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '25m' },
    { id: '62', title: 'Educational Shows', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '20m' },
    { id: '63', title: 'Kids Movies', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '1h 30m' },
    { id: '64', title: 'Children\'s Music', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '3m' },
    { id: '65', title: 'ABC Learning', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '15m' },
    { id: '66', title: 'Numbers & Math', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg'), duration: '20m' },
  ],
  RELIGION: [
    { id: '67', title: 'Sunday Service', imageUrl: require('../../../assets/actors-hero/Linda-Osifo.png'), duration: '2h' },
    { id: '68', title: 'Islamic Lectures', imageUrl: require('../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp'), duration: '1h 30m' },
    { id: '69', title: 'Gospel Music', imageUrl: require('../../../assets/actors-hero/Ramsey-Nouah.jpg'), duration: '5m' },
    { id: '70', title: 'Inspirational Talks', imageUrl: require('../../../assets/actors-hero/AY-Comedian.jpg'), duration: '30m' },
    { id: '71', title: 'Bible Stories', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg'), duration: '45m' },
    { id: '72', title: 'Prayer Meetings', imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg'), duration: '1h' },
  ],
};

const SimpleCategoryScreen: React.FC<SimpleCategoryScreenProps> = ({ route }) => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [liveStreams, setLiveStreams] = useState<any[]>([]);

  const { category } = route.params;
  const content = category === 'LIVE' ? liveStreams : mockContent[category] || [];

  // Initialize live stream manager for live content
  useEffect(() => {
    if (category === 'LIVE') {
      const streamManager = LiveStreamManager.getInstance();
      const streams = streamManager.getStreamsByCategory('LIVE');
      setLiveStreams(streams);
    }
  }, [category]);

  const handleRefresh = () => {
    setRefreshing(true);

    // Refresh live streams if this is LIVE category
    if (category === 'LIVE') {
      const streamManager = LiveStreamManager.getInstance();
      const streams = streamManager.getStreamsByCategory('LIVE');
      setLiveStreams(streams);
    }

    setTimeout(() => setRefreshing(false), 2000);
  };

  const handleContentPress = (item: ContentItem) => {
    console.log('Playing:', item.title);

    // Handle live content differently
    if (category === 'LIVE' && item.isLive) {
      navigation.navigate('EnhancedLivePlayer', {
        stream: {
          id: item.id,
          title: item.title,
          streamer: 'Live Streamer',
          viewers: Math.floor(Math.random() * 5000) + 1000,
          thumbnail: typeof item.imageUrl === 'string' ? item.imageUrl : '',
          category: 'LIVE',
          isLive: true,
          startTime: new Date(),
          chatEnabled: true,
        }
      });
    } else {
      // Navigate to regular video player
      navigation.navigate('PlayVideos', {
        item: {
          _ID: item.id,
          title: item.title,
          thumbnailUrl: typeof item.imageUrl === 'string' ? item.imageUrl : undefined,
          genre: category,
          year: '2024',
          description: `${item.title} - ${category} content`,
        }
      });
    }
  };

  const renderContentItem = (item: ContentItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.contentItem}
      onPress={() => handleContentPress(item)}
    >
      <Image
        source={item.imageUrl || require('../../../assets/logo.png')}
        style={styles.contentImage}
        resizeMode="cover"
      />
      <View style={styles.contentOverlay}>
        {item.isLive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        )}
        <Text style={styles.durationText}>{item.duration}</Text>
      </View>
      <Text style={[styles.contentTitle, { color: colors.text }]} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  if (!content.length) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Category Not Found</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text }]}>
            This category is not available
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category}</Text>
      </View>

      <ScrollView
        style={styles.content}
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
        <View style={styles.contentGrid}>
          {content.map(renderContentItem)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  contentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  contentItem: {
    width: '50%',
    padding: 8,
  },
  contentImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
  },
  contentOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    left: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  liveBadge: {
    backgroundColor: '#F44336',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  durationText: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: '#FFFFFF',
    fontSize: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  contentTitle: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
    lineHeight: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default SimpleCategoryScreen;