import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import LiveStreamService from '../../services/LiveStreamService';

const LivePlayer = ({ route, navigation }: any) => {
  const { stream } = route.params || {};
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showChat, setShowChat] = useState(true);
  const [viewers, setViewers] = useState(stream?.viewers || 1000);

  useEffect(() => {
    loadChatMessages();
    
    const interval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 10 - 5));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadChatMessages = async () => {
    if (stream?.id) {
      const messages = await LiveStreamService.getInstance().getChatMessages(stream.id);
      setChatMessages(messages);
    }
  };

  const sendMessage = async () => {
    if (newMessage.trim() && stream?.id) {
      await LiveStreamService.getInstance().sendChatMessage(
        stream.id,
        'CurrentUser',
        newMessage
      );
      setNewMessage('');
      loadChatMessages();
    }
  };

  const renderChatMessage = ({ item }: any) => (
    <View style={styles.chatMessage}>
      <Text style={styles.chatUsername}>{item.username}:</Text>
      <Text style={styles.chatText}>{item.message}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.streamInfo}>
          <Text style={styles.streamTitle}>{stream?.title || 'Live Stream'}</Text>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
            <Text style={styles.viewerCount}>{viewers} viewers</Text>
          </View>
        </View>
      </View>

      <View style={styles.videoArea}>
        <Text style={styles.videoPlaceholder}>Live Stream Video Player</Text>
        <Text style={styles.streamerName}>by {stream?.streamer || 'Stream Host'}</Text>
      </View>

      {showChat && (
        <View style={styles.chatContainer}>
          <View style={styles.chatHeader}>
            <Text style={styles.chatTitle}>Live Chat</Text>
            <TouchableOpacity onPress={() => setShowChat(false)}>
              <Icon name={ICONS.CLOSE} size={20} color="#999" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={chatMessages}
            renderItem={renderChatMessage}
            keyExtractor={(item) => item.id}
            style={styles.chatList}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.chatInput}>
            <TextInput
              style={styles.messageInput}
              placeholder="Type a message..."
              placeholderTextColor="#999"
              value={newMessage}
              onChangeText={setNewMessage}
              multiline
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Icon name={ICONS.SEND} size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!showChat && (
        <TouchableOpacity
          style={styles.chatToggle}
          onPress={() => setShowChat(true)}
        >
          <Icon name={ICONS.CHAT} size={20} color="#fff" />
          <Text style={styles.chatToggleText}>Show Chat</Text>
        </TouchableOpacity>
      )}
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
    padding: 16,
    paddingTop: 50,
  },
  streamInfo: {
    marginLeft: 16,
    flex: 1,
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
    color: '#999',
  },
  videoArea: {
    height: 200,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  streamerName: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    margin: 16,
    borderRadius: 12,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  chatList: {
    flex: 1,
    padding: 16,
  },
  chatMessage: {
    marginBottom: 8,
  },
  chatUsername: {
    fontSize: 12,
    color: '#F45303',
    fontWeight: 'bold',
  },
  chatText: {
    fontSize: 14,
    color: '#fff',
    marginTop: 2,
  },
  chatInput: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#343333',
    color: '#fff',
    padding: 12,
    borderRadius: 20,
    marginRight: 8,
    maxHeight: 80,
  },
  sendButton: {
    backgroundColor: '#F45303',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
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

export default LivePlayer;