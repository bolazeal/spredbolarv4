import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  BackHandler,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Video } from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import LiveStreamService from '../../services/LiveStreamService';
import LiveStreamManager from '../../services/LiveStreamManager';

interface LiveStream {
  id: string;
  title: string;
  streamer: string;
  viewers: number;
  thumbnail: string;
  category: string;
  isLive: boolean;
  startTime: Date;
  chatEnabled: boolean;
  streamUrl?: string;
}

interface EnhancedLivePlayerProps {
  route: {
    params: {
      stream: LiveStream;
    };
  };
  navigation: any;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const EnhancedLivePlayer: React.FC<EnhancedLivePlayerProps> = ({ route, navigation }) => {
  const { stream } = route.params;
  const { colors } = useTheme();
  const videoRef = useRef<any>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showChat, setShowChat] = useState(true);
  const [viewers, setViewers] = useState(stream.viewers);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  const [streamQuality, setStreamQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [streamStats, setStreamStats] = useState<any>(null);

  // Initialize live stream manager
  const streamManager = LiveStreamManager.getInstance();

  useEffect(() => {
    loadChatMessages();

    // Get actual stream config from manager
    const streamConfig = streamManager.getStreamById(stream.id);
    if (streamConfig) {
      setViewers(streamConfig.viewers);
      setStreamQuality(streamConfig.quality || 'medium');
      setStreamStats(streamManager.getStreamStats(stream.id));
    }

    const viewerInterval = setInterval(() => {
      setViewers(prev => Math.max(100, prev + Math.floor(Math.random() * 20 - 10)));
      // Update stream manager with new viewer count
      streamManager.updateViewers(stream.id, viewers);
    }, 5000);

    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      clearInterval(viewerInterval);
      backHandler.remove();
    };
  }, []);

  const handleBackPress = () => {
    if (isFullscreen) {
      setIsFullscreen(false);
      return true;
    }
    navigation.goBack();
    return true;
  };

  const loadChatMessages = async () => {
    const messages = await LiveStreamService.getInstance().getChatMessages(stream.id);
    setChatMessages(messages);
  };

  const sendMessage = async () => {
    if (newMessage.trim()) {
      await LiveStreamService.getInstance().sendChatMessage(
        stream.id,
        'You',
        newMessage
      );
      setNewMessage('');
      loadChatMessages();
    }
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

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  const renderChatMessage = ({ item }: any) => (
    <View style={styles.chatMessage}>
      <Text style={[styles.chatUsername, { color: colors.primary }]}>
        {item.username}:
      </Text>
      <Text style={[styles.chatText, { color: colors.text }]}>
        {item.message}
      </Text>
    </View>
  );

  // Get stream URL from stream manager
  const getStreamUrl = () => {
    const streamConfig = streamManager.getStreamById(stream.id);
    return streamConfig?.streamUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Video Player */}
      <View style={[styles.videoContainer, { height: isFullscreen ? screenHeight : 250 }]}>
        <Video
          ref={videoRef}
          source={{ uri: getStreamUrl() }}
          style={styles.videoPlayer}
          resizeMode="cover"
          controls={false}
          playInBackground={false}
          playWhenInactive={false}
          repeat={true}
          paused={!isPlaying}
          volume={volume}
          muted={isMuted}
          onError={(error) => console.log('Video Error:', error)}
        />

        {/* Video Overlay Controls */}
        <View style={styles.videoOverlay}>
          <View style={styles.topControls}>
            <TouchableOpacity onPress={handleBackPress} style={styles.controlButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.streamInfo}>
              <Text style={styles.streamTitle}>{stream.title}</Text>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
                <Text style={styles.viewerCount}>{viewers.toLocaleString()} viewers</Text>
              </View>
            </View>
            <TouchableOpacity onPress={toggleFullscreen} style={styles.controlButton}>
              <Icon name={isFullscreen ? "fullscreen-exit" : "fullscreen"} size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomControls}>
            <TouchableOpacity onPress={togglePlayback} style={styles.playButton}>
              <Icon name={isPlaying ? "pause" : "play-arrow"} size={32} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleMute} style={styles.controlButton}>
              <Icon name={isMuted ? "volume-off" : "volume-up"} size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleChat} style={styles.controlButton}>
              <Icon name="chat" size={24} color="#fff" />
            </TouchableOpacity>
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

      {/* Chat Container */}
      {showChat && !isFullscreen && (
        <View style={[styles.chatContainer, { backgroundColor: colors.surface }]}>
          <View style={styles.chatHeader}>
            <Text style={[styles.chatTitle, { color: colors.text }]}>Live Chat</Text>
            <TouchableOpacity onPress={toggleChat}>
              <Icon name="close" size={20} color={colors.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={chatMessages}
            renderItem={renderChatMessage}
            keyExtractor={(item) => item.id}
            style={styles.chatList}
            showsVerticalScrollIndicator={false}
            inverted={true}
          />

          <View style={[styles.chatInput, { borderTopColor: colors.border }]}>
            <TextInput
              style={[styles.messageInput, {
                backgroundColor: colors.background,
                color: colors.text
              }]}
              placeholder="Type a message..."
              placeholderTextColor={colors.textSecondary}
              value={newMessage}
              onChangeText={setNewMessage}
              multiline
            />
            <TouchableOpacity
              style={[styles.sendButton, { backgroundColor: colors.primary }]}
              onPress={sendMessage}
            >
              <Icon name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Chat Toggle Button */}
      {!showChat && !isFullscreen && (
        <TouchableOpacity
          style={[styles.chatToggle, { backgroundColor: colors.primary }]}
          onPress={toggleChat}
        >
          <Icon name="chat" size={20} color="#fff" />
          <Text style={styles.chatToggleText}>Show Chat</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoContainer: {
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
  chatContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatList: {
    flex: 1,
    padding: 16,
  },
  chatMessage: {
    marginBottom: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chatUsername: {
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 6,
  },
  chatText: {
    fontSize: 14,
    flex: 1,
  },
  chatInput: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    alignItems: 'flex-end',
  },
  messageInput: {
    flex: 1,
    padding: 12,
    borderRadius: 20,
    marginRight: 8,
    maxHeight: 80,
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    margin: 16,
    borderRadius: 8,
    justifyContent: 'center',
  },
  chatToggleText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default EnhancedLivePlayer;