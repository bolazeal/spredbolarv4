import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  BackHandler,
  Alert,
} from 'react-native';
import { Share } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import LiveStreamManager from '../../services/LiveStreamManager';

interface LiveStream {
  id: string;
  title: string;
  streamer: string;
  viewers: number;
  thumbnail: string;
  category: string;
  isLive: boolean;
  startTime: string; // Changed from Date to string for serialization
  chatEnabled: boolean;
  streamUrl?: string;
  quality?: 'low' | 'medium' | 'high';
  tags?: string[];
  description?: string;
}

interface LiveStreamingPageProps {
  route: {
    params: {
      stream: LiveStream;
    };
  };
}

const { width: screenWidth } = Dimensions.get('window');

const LiveStreamingPage: React.FC<LiveStreamingPageProps> = ({ route }) => {
  const { stream } = route.params;
  const navigation = useNavigation();
  const { colors } = useTheme();
  const videoRef = useRef<any>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  const [streamQuality, setStreamQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [viewers, setViewers] = useState(stream.viewers);
  const [recommendedStreams, setRecommendedStreams] = useState<LiveStream[]>([]);
  
  // Convert startTime string to Date object when needed
  const streamStartTime = new Date(stream.startTime);

  const streamManager = LiveStreamManager.getInstance();

  useEffect(() => {
    // Load recommended streams
    const allStreams = streamManager.getAllLiveStreams();
    const recommended = allStreams
      .filter(s => s.id !== stream.id && s.category === stream.category)
      .map(s => ({
        ...s,
        startTime: new Date().toISOString() // Add startTime as ISO string for serialization
      }));
    setRecommendedStreams(recommended.slice(0, 5));

    // Simulate viewer count updates
    const viewerInterval = setInterval(() => {
      setViewers(prev => Math.max(100, prev + Math.floor(Math.random() * 20 - 10)));
    }, 5000);

    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      clearInterval(viewerInterval);
      backHandler.remove();
    };
  }, [stream.id]);

  const handleBackPress = () => {
    if (isFullscreen) {
      setIsFullscreen(false);
      return true;
    }
    navigation.goBack();
    return true;
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setVolume(isMuted ? 1.0 : 0.0);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const changeQuality = (quality: 'low' | 'medium' | 'high') => {
    setStreamQuality(quality);
    streamManager.adjustStreamQuality(stream.id, quality);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `🔴 LIVE NOW: ${stream.title}\n\nStreamed by: ${stream.streamer}\nViewers: ${viewers.toLocaleString()}\n\nJoin the stream now!`,
        title: stream.title,
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share this stream');
    }
  };

  const formatViewerCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const renderRecommendedStream = ({ item }: { item: LiveStream }) => (
    <TouchableOpacity
      style={[styles.recommendedCard, { backgroundColor: colors.surface }]}
      onPress={() => navigation.navigate('LiveStreamingPage', { stream: item })}
    >
      <View style={styles.recommendedImageContainer}>
        <Image
          source={item.thumbnail || require('../../../assets/actors-hero/Linda-Osifo.png')}
          style={styles.recommendedImage}
        />
        <View style={styles.recommendedOverlay}>
          <View style={styles.liveBadge}>
            <Icon name="fiber-manual-record" size={8} color="#FF0000" />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.viewerBadge}>
            <Icon name="visibility" size={10} color="#fff" />
            <Text style={styles.viewerText}>{formatViewerCount(item.viewers)}</Text>
          </View>
        </View>
      </View>
      <View style={styles.recommendedInfo}>
        <Text style={[styles.recommendedTitle, { color: colors.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.recommendedStreamer, { color: colors.textSecondary }]}>
          {item.streamer}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Video Player Section */}
      <View style={[styles.videoSection, { height: isFullscreen ? '100%' : 250 }]}>
        <View style={[styles.videoPlayer, { backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={{ color: '#fff', fontSize: 16 }}>
            LIVE VIDEO PLAYER
          </Text>
          <Text style={{ color: '#ccc', fontSize: 12, marginTop: 8 }}>
            {isPlaying ? '▶ Playing' : '⏸ Paused'}
          </Text>
        </View>

        {/* Video Overlay Controls */}
        <View style={styles.videoOverlay}>
          <View style={styles.topControls}>
            <TouchableOpacity onPress={handleBackPress} style={styles.controlButton}>
              <Icon name={isFullscreen ? "fullscreen-exit" : "arrow-back"} size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.streamInfo}>
              <Text style={styles.streamTitle}>{stream.title}</Text>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
                <Text style={styles.viewerCount}>{formatViewerCount(viewers)} viewers</Text>
              </View>
            </View>
            <TouchableOpacity onPress={handleShare} style={styles.controlButton}>
              <Icon name="share" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomControls}>
            <TouchableOpacity onPress={togglePlayback} style={styles.playButton}>
              <Icon name={isPlaying ? "pause" : "play-arrow"} size={32} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleMute} style={styles.controlButton}>
              <Icon name={isMuted ? "volume-off" : "volume-up"} size={24} color="#fff" />
            </TouchableOpacity>
            {!isFullscreen && (
              <TouchableOpacity onPress={toggleFullscreen} style={styles.controlButton}>
                <Icon name="fullscreen" size={24} color="#fff" />
              </TouchableOpacity>
            )}
            <View style={styles.qualityControls}>
              <TouchableOpacity
                style={[styles.qualityButton, streamQuality === 'low' && styles.qualityButtonActive]}
                onPress={() => changeQuality('low')}
              >
                <Text style={styles.qualityText}>LOW</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.qualityButton, streamQuality === 'medium' && styles.qualityButtonActive]}
                onPress={() => changeQuality('medium')}
              >
                <Text style={styles.qualityText}>MED</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.qualityButton, streamQuality === 'high' && styles.qualityButtonActive]}
                onPress={() => changeQuality('high')}
              >
                <Text style={styles.qualityText}>HIGH</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Stream Details Section - Only show when not fullscreen */}
      {!isFullscreen && (
        <ScrollView style={styles.contentSection} showsVerticalScrollIndicator={false}>
          {/* Stream Info */}
          <View style={[styles.streamDetails, { backgroundColor: colors.surface }]}>
            <Text style={[styles.streamTitleLarge, { color: colors.text }]}>
              {stream.title}
            </Text>
            <View style={styles.streamMeta}>
              <View style={styles.streamerInfo}>
                <Text style={[styles.streamerName, { color: colors.textSecondary }]}>
                  {stream.streamer}
                </Text>
                <View style={styles.liveBadgeSmall}>
                  <Icon name="fiber-manual-record" size={6} color="#FF0000" />
                  <Text style={styles.liveTextSmall}>LIVE</Text>
                </View>
              </View>
              <View style={styles.viewerInfo}>
                <Icon name="visibility" size={16} color={colors.textSecondary} />
                <Text style={[styles.viewerCountLarge, { color: colors.textSecondary }]}>
                  {formatViewerCount(viewers)} watching
                </Text>
              </View>
            </View>

            {stream.description && (
              <Text style={[styles.streamDescription, { color: colors.textSecondary }]}>
                {stream.description}
              </Text>
            )}

            {stream.tags && stream.tags.length > 0 && (
              <View style={styles.tagsContainer}>
                {stream.tags.map((tag, index) => (
                  <View key={index} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Recommended Streams */}
          {recommendedStreams.length > 0 && (
            <View style={styles.recommendedSection}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Recommended Live Streams
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('EnhancedLiveCategoryScreen', { category: stream.category })}
                >
                  <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={recommendedStreams}
                renderItem={renderRecommendedStream}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.recommendedList}
              />
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoSection: {
    position: 'relative',
    backgroundColor: '#000',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
  },
  streamInfo: {
    flex: 1,
    marginLeft: 16,
  },
  streamTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF0000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF0000',
    marginRight: 6,
  },
  liveText: {
    fontSize: 12,
    color: '#FF0000',
    fontWeight: 'bold',
    marginRight: 8,
  },
  viewerCount: {
    fontSize: 12,
    color: '#ccc',
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'center',
  },
  qualityControls: {
    flexDirection: 'row',
    marginLeft: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 16,
    padding: 4,
  },
  qualityButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 2,
  },
  qualityButtonActive: {
    backgroundColor: '#F45303',
  },
  qualityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  playButton: {
    marginHorizontal: 16,
  },
  controlButton: {
    padding: 8,
  },
  contentSection: {
    flex: 1,
  },
  streamDetails: {
    padding: 20,
    margin: 16,
    borderRadius: 12,
  },
  streamTitleLarge: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  streamMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  streamerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streamerName: {
    fontSize: 16,
    marginRight: 8,
  },
  liveBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF0000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  liveTextSmall: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  viewerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewerCountLarge: {
    fontSize: 14,
    marginLeft: 4,
  },
  streamDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  recommendedSection: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  recommendedList: {
    paddingRight: 16,
  },
  recommendedCard: {
    width: 200,
    borderRadius: 8,
    marginRight: 12,
    overflow: 'hidden',
  },
  recommendedImageContainer: {
    height: 120,
    position: 'relative',
  },
  recommendedImage: {
    width: '100%',
    height: '100%',
  },
  recommendedOverlay: {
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
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 6,
  },
  viewerText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  recommendedInfo: {
    padding: 12,
  },
  recommendedTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  recommendedStreamer: {
    fontSize: 12,
  },
});

export default LiveStreamingPage;