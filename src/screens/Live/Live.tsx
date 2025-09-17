import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import VideoThumbnail from '../../components/VideoThumbnail/VideoThumbnail';
import LiveStreamService from '../../services/LiveStreamService';
import BottomNavigation from '../../components/BottomNavigation/BottomNavigation';

interface LiveStream {
  id: string;
  title: string;
  streamer: string;
  viewers: number;
  thumbnail: string;
  category: string;
  isLive: boolean;
}

const Live = ({ navigation }: any) => {
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showStartModal, setShowStartModal] = useState(false);
  const [streamTitle, setStreamTitle] = useState('');
  const [streamCategory, setStreamCategory] = useState('Gaming');

  useEffect(() => {
    loadLiveStreams();
  }, []);

  const loadLiveStreams = async () => {
    const streams = await LiveStreamService.getInstance().getLiveStreams();
    setLiveStreams(streams);
  };
  
  const handleStartStream = async () => {
    if (streamTitle.trim()) {
      const streamId = await LiveStreamService.getInstance().startStream(streamTitle, streamCategory);
      Alert.alert('Success', 'Live stream started!');
      setShowStartModal(false);
      setStreamTitle('');
      loadLiveStreams();
    }
  };

  const renderLiveStream = ({ item }: { item: LiveStream }) => (
    <TouchableOpacity
      style={styles.streamCard}
      onPress={() => navigation.navigate('LivePlayer', { stream: item })}
    >
      <VideoThumbnail
        source={{ uri: item.thumbnail }}
        style={styles.thumbnail}
        showPlayButton={false}
      />
      
      {item.isLive && (
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      )}
      
      <View style={styles.streamInfo}>
        <Text style={styles.streamTitle}>{item.title}</Text>
        <Text style={styles.streamerName}>{item.streamer}</Text>
        <View style={styles.streamMeta}>
          <Icon name={ICONS.VISIBILITY} size={16} color="#999" />
          <Text style={styles.viewerCount}>{item.viewers} viewers</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Live Streams</Text>
        <TouchableOpacity onPress={loadLiveStreams}>
          <Icon name={ICONS.REFRESH} size={24} color="#F45303" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name={ICONS.SEARCH} size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search live streams..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.startStreamButton}
          onPress={() => setShowStartModal(true)}
        >
          <Icon name={ICONS.VIDEOCAM} size={20} color="#fff" />
          <Text style={styles.startStreamText}>Start Live Stream</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={liveStreams}
        renderItem={renderLiveStream}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.streamsList}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={showStartModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Start Live Stream</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Stream title"
              placeholderTextColor="#999"
              value={streamTitle}
              onChangeText={setStreamTitle}
            />
            
            <View style={styles.categorySelector}>
              {['Gaming', 'Music', 'Talk', 'Education'].map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryButton,
                    streamCategory === category && styles.selectedCategory
                  ]}
                  onPress={() => setStreamCategory(category)}
                >
                  <Text style={[
                    styles.categoryText,
                    streamCategory === category && styles.selectedCategoryText
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowStartModal(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleStartStream}
              >
                <Text style={styles.confirmText}>Start Stream</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <BottomNavigation />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    marginLeft: 12,
  },
  streamsList: {
    padding: 16,
  },
  streamCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 200,
  },
  liveBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF0000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  liveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  streamInfo: {
    padding: 16,
  },
  streamTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  streamerName: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
  },
  streamMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewerCount: {
    fontSize: 12,
    color: '#999',
  },
  category: {
    fontSize: 12,
    color: '#F45303',
    marginLeft: 'auto',
  },
  actions: {
    padding: 16,
  },
  startStreamButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  startStreamText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#2a2a2a',
    padding: 24,
    borderRadius: 16,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#343333',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  categorySelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#444',
  },
  selectedCategory: {
    backgroundColor: '#F45303',
  },
  categoryText: {
    color: '#ccc',
    fontSize: 14,
  },
  selectedCategoryText: {
    color: '#fff',
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: '#555',
    alignItems: 'center',
  },
  confirmButton: {
    flex: 1,
    padding: 12,
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: '#F45303',
    alignItems: 'center',
  },
  cancelText: {
    color: '#fff',
    fontWeight: '600',
  },
  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Live;