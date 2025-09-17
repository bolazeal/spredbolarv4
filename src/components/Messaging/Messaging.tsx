import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { MessageOptionsModal } from './MessageOptionsModal';
import { VoiceRecorder } from './VoiceRecorder';
import { CreateGroupChat } from './CreateGroupChat';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'video' | 'system';
  isRead: boolean;
  mediaUrl?: string;
  replyTo?: {
    messageId: string;
    content: string;
    senderName: string;
  };
}

interface Conversation {
  id: string;
  userId?: string;
  userName: string;
  userAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  isTyping: boolean;
  isVerified: boolean;
  isGroup?: boolean;
  groupAvatar?: string;
  participantCount?: number;
  isMuted?: boolean;
}

interface MessagingProps {
  conversationId?: string;
  userId?: string;
  onBackPress?: () => void;
  onUserPress?: (userId: string) => void;
}

export const Messaging: React.FC<MessagingProps> = ({
  conversationId,
  userId,
  onBackPress,
  onUserPress,
}) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'chats' | 'requests'>('chats');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showMessageOptions, setShowMessageOptions] = useState(false);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const flatListRef = useRef<FlatList>(null);
  const textInputRef = useRef<TextInput>(null);

  // Mock conversations data
  const mockConversations: Conversation[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'Genevieve Nnaji',
      userAvatar: undefined,
      lastMessage: 'Looking forward to collaborating! 🎬',
      lastMessageTime: '2m ago',
      unreadCount: 2,
      isOnline: true,
      isTyping: false,
      isVerified: true,
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Burna Boy',
      userAvatar: undefined,
      lastMessage: 'The track is fire! 🔥',
      lastMessageTime: '1h ago',
      unreadCount: 0,
      isOnline: true,
      isTyping: true,
      isVerified: true,
    },
    {
      id: 'group1',
      userName: 'Film Makers Community',
      groupAvatar: undefined,
      lastMessage: 'Kunle: Great work everyone!',
      lastMessageTime: '30m ago',
      unreadCount: 15,
      isOnline: true,
      isTyping: false,
      isVerified: true,
      isGroup: true,
      participantCount: 25,
      isMuted: false,
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'Kunle Remi',
      userAvatar: undefined,
      lastMessage: 'Thanks for the support!',
      lastMessageTime: '3h ago',
      unreadCount: 0,
      isOnline: false,
      isTyping: false,
      isVerified: true,
    },
    {
      id: '4',
      userId: 'user4',
      userName: 'Tunde Ednut',
      userAvatar: undefined,
      lastMessage: 'Check out this new content 😂',
      lastMessageTime: '1d ago',
      unreadCount: 5,
      isOnline: false,
      isTyping: false,
      isVerified: true,
    },
    {
      id: 'group2',
      userName: 'Music Producers',
      groupAvatar: undefined,
      lastMessage: 'Simi: New beat dropped!',
      lastMessageTime: '2h ago',
      unreadCount: 3,
      isOnline: true,
      isTyping: false,
      isVerified: false,
      isGroup: true,
      participantCount: 12,
      isMuted: true,
    },
    {
      id: '5',
      userId: 'user5',
      userName: 'Simi',
      userAvatar: undefined,
      lastMessage: 'When are we recording?',
      lastMessageTime: '2d ago',
      unreadCount: 0,
      isOnline: false,
      isTyping: false,
      isVerified: true,
    },
  ];

  // Mock messages data
  const mockMessages: Message[] = [
    {
      id: '1',
      senderId: 'user1',
      receiverId: 'current-user',
      content: 'Hey there! I love your content',
      timestamp: '10:30 AM',
      type: 'text',
      isRead: true,
    },
    {
      id: '2',
      senderId: 'current-user',
      receiverId: 'user1',
      content: 'Thank you so much! 🙏',
      timestamp: '10:32 AM',
      type: 'text',
      isRead: true,
    },
    {
      id: '3',
      senderId: 'user1',
      receiverId: 'current-user',
      content: 'I was wondering if you\'d be interested in collaborating on a project?',
      timestamp: '10:35 AM',
      type: 'text',
      isRead: true,
    },
    {
      id: '4',
      senderId: 'current-user',
      receiverId: 'user1',
      content: 'That sounds amazing! What kind of project?',
      timestamp: '10:36 AM',
      type: 'text',
      isRead: true,
    },
    {
      id: '5',
      senderId: 'user1',
      receiverId: 'current-user',
      content: 'A short film about African culture. I think your style would be perfect!',
      timestamp: '10:40 AM',
      type: 'text',
      isRead: true,
    },
    {
      id: '6',
      senderId: 'current-user',
      receiverId: 'user1',
      content: 'I\'m definitely interested! Let\'s discuss the details 🎬',
      timestamp: '10:42 AM',
      type: 'text',
      isRead: false,
    },
  ];

  useEffect(() => {
    if (conversationId || userId) {
      // Load specific conversation
      setTimeout(() => {
        setMessages(mockMessages);
        setSelectedConversation(conversationId || '1');
        setLoading(false);
      }, 1000);
    } else {
      // Load conversations list
      setTimeout(() => {
        setConversations(mockConversations);
        setLoading(false);
      }, 1000);
    }
  }, [conversationId, userId]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || isSending) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: 'current-user',
      receiverId: selectedConversation || 'user1',
      content: newMessage.trim(),
      timestamp: 'Just now',
      type: 'text',
      isRead: false,
    };

    setIsSending(true);
    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate API call
    setTimeout(() => {
      setIsSending(false);

      // Simulate reply
      setTimeout(() => {
        const reply: Message = {
          id: (Date.now() + 1).toString(),
          senderId: selectedConversation || 'user1',
          receiverId: 'current-user',
          content: 'Sounds great! Let\'s make it happen 🎉',
          timestamp: 'Just now',
          type: 'text',
          isRead: false,
        };
        setMessages(prev => [...prev, reply]);
      }, 2000);
    }, 1000);
  };

  const handleMediaSelect = (type: 'image' | 'video' | 'audio' | 'document') => {
    setShowMessageOptions(false);
    // Handle media selection logic
    Alert.alert('Media Selected', `Selected ${type} file`);
  };

  const handleVoiceRecord = () => {
    setShowMessageOptions(false);
    setShowVoiceRecorder(true);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
  };

  const handleStopRecording = (duration: number, audioPath?: string) => {
    setIsRecording(false);
    setShowVoiceRecorder(false);

    if (duration > 0) {
      const message: Message = {
        id: Date.now().toString(),
        senderId: 'current-user',
        receiverId: selectedConversation || 'user1',
        content: `Voice message (${Math.floor(duration / 60)}:${(duration % 60).toString().padStart(2, '0')})`,
        timestamp: 'Just now',
        type: 'audio',
        isRead: false,
        mediaUrl: audioPath,
      };
      setMessages(prev => [...prev, message]);
    }
  };

  const handleCancelRecording = () => {
    setIsRecording(false);
    setShowVoiceRecorder(false);
  };

  const handleGifSelect = () => {
    setShowMessageOptions(false);
    Alert.alert('GIF Selected', 'GIF selection coming soon!');
  };

  const handleGroupCreated = (groupData: any) => {
    // Add the new group to conversations
    const newGroup: Conversation = {
      id: `group${Date.now()}`,
      userName: groupData.name,
      lastMessage: 'Group created',
      lastMessageTime: 'Just now',
      unreadCount: 0,
      isOnline: true,
      isTyping: false,
      isVerified: false,
      isGroup: true,
      participantCount: groupData.participants.length + 1,
      isMuted: false,
    };
    setConversations(prev => [newGroup, ...prev]);
  };

  const handleCreateGroup = () => {
    setShowCreateGroup(true);
  };

  const handleConversationPress = (conversationId: string) => {
    setSelectedConversation(conversationId);
    setMessages(mockMessages);
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity
      style={[
        styles.conversationCard,
        { backgroundColor: colors.backgroundLight }
      ]}
      onPress={() => handleConversationPress(item.id)}
      activeOpacity={0.8}
    >
      <View style={styles.avatarContainer}>
        {item.isGroup ? (
          <View style={[
            styles.groupAvatar,
            { backgroundColor: colors.primary }
          ]}>
            <Icon name={ICONS.PEOPLE} size={24} color="#FFFFFF" />
            {item.isOnline && <View style={styles.onlineIndicator} />}
          </View>
        ) : (
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
              {item.userName.charAt(0).toUpperCase()}
            </CustomText>
            {item.isOnline && <View style={styles.onlineIndicator} />}
            {item.isVerified && (
              <Icon name={ICONS.VERIFIED} size={12} color="#4CAF50" style={styles.verifiedBadge} />
            )}
          </View>
        )}
      </View>

      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <View style={styles.userNameContainer}>
            <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {item.userName}
            </CustomText>
            {item.isGroup && item.participantCount && (
              <CustomText style={[styles.participantCount, { color: colors.textSecondary }]} fontSize={10}>
                {item.participantCount} members
              </CustomText>
            )}
          </View>
          <View style={styles.headerRight}>
            {item.isMuted && (
              <Icon name={ICONS.VOLUME_OFF} size={12} color={colors.textSecondary} style={styles.muteIcon} />
            )}
            <CustomText style={[styles.timestamp, { color: colors.textSecondary }]} fontSize={12}>
              {item.lastMessageTime}
            </CustomText>
          </View>
        </View>

        <View style={styles.conversationMessage}>
          {item.isTyping ? (
            <CustomText style={[styles.typingText, { color: colors.primary }]} fontSize={12}>
              typing...
            </CustomText>
          ) : (
            <CustomText style={[styles.lastMessage, { color: colors.textSecondary }]} fontSize={12} numberOfLines={1}>
              {item.lastMessage}
            </CustomText>
          )}
        </View>
      </View>

      {item.unreadCount > 0 && (
        <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.unreadCount} fontSize={10} color="#FFFFFF" fontWeight="bold">
            {item.unreadCount > 99 ? '99+' : item.unreadCount}
          </CustomText>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderMessage = ({ item }: { item: Message }) => {
    const isCurrentUser = item.senderId === 'current-user';

    return (
      <View style={[
        styles.messageContainer,
        isCurrentUser ? styles.currentUserMessage : styles.otherUserMessage
      ]}>
        {!isCurrentUser && (
          <View style={[styles.messageAvatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.messageAvatarText} fontSize={12} fontWeight="bold">
              G
            </CustomText>
          </View>
        )}

        <View style={[
          styles.messageBubble,
          {
            backgroundColor: isCurrentUser ? colors.primary : colors.backgroundLight,
          }
        ]}>
          <CustomText
            style={[
              styles.messageText,
              { color: isCurrentUser ? '#FFFFFF' : colors.text }
            ]}
            fontSize={14}
          >
            {item.content}
          </CustomText>
          <CustomText
            style={[
              styles.messageTimestamp,
              { color: isCurrentUser ? 'rgba(255, 255, 255, 0.7)' : colors.textSecondary }
            ]}
            fontSize={10}
          >
            {formatTimestamp(item.timestamp)}
          </CustomText>
        </View>
      </View>
    );
  };

  const renderChatInterface = () => (
    <View style={[styles.chatContainer, { backgroundColor: colors.background }]}>
      {/* Chat Header */}
      <View style={[styles.chatHeader, { backgroundColor: colors.background }]}>
        <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.userInfo} onPress={() => onUserPress?.(selectedConversation || 'user1')}>
          <View style={[styles.headerAvatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={16} fontWeight="bold">
              G
            </CustomText>
            <View style={styles.onlineIndicator} />
          </View>
          <View style={styles.headerUserInfo}>
            <CustomText style={[styles.headerUserName, { color: colors.text }]} fontSize={16} fontWeight="600">
              Genevieve Nnaji
            </CustomText>
            <CustomText style={[styles.headerStatus, { color: colors.textSecondary }]} fontSize={12}>
              Online
            </CustomText>
          </View>
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name={ICONS.PHONE} size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name={ICONS.VIDEOCAM} size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name={ICONS.MORE_VERTICAL} size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      />

      {/* Message Input */}
      <View style={[styles.messageInputContainer, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={styles.attachButton}
          onPress={() => setShowMessageOptions(true)}
        >
          <Icon name={ICONS.ATTACH_FILE} size={20} color={colors.textSecondary} />
        </TouchableOpacity>

        <TextInput
          ref={textInputRef}
          style={[styles.messageInput, { backgroundColor: colors.backgroundLight, color: colors.text }]}
          placeholder="Type a message..."
          placeholderTextColor={colors.textSecondary}
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          maxLength={500}
        />

        {newMessage.trim() ? (
          <TouchableOpacity
            style={[styles.sendButton, { backgroundColor: colors.primary }]}
            onPress={handleSendMessage}
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Icon name={ICONS.SEND} size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.micButton}
            onPressIn={() => setShowVoiceRecorder(true)}
          >
            <Icon name={ICONS.MIC} size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderConversationsList = () => (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Messages
        </CustomText>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.searchButton}>
            <Icon name={ICONS.SEARCH} size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchButton} onPress={handleCreateGroup}>
            <Icon name={ICONS.PERSON_ADD} size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
        {(['chats', 'requests'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              { borderBottomColor: activeTab === tab ? colors.primary : 'transparent' }
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <CustomText
              style={[
                styles.tabText,
                { color: activeTab === tab ? colors.primary : colors.textSecondary }
              ]}
              fontSize={14} fontWeight="600"
            >
              {tab === 'chats' ? 'Chats' : 'Requests'}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Conversations List */}
      <FlatList
        data={conversations}
        renderItem={renderConversation}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
            <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
              No conversations yet
            </CustomText>
            <CustomText style={[styles.emptySubtext, { color: colors.textSecondary }]} fontSize={12}>
              Start a conversation with someone new
            </CustomText>
          </View>
        }
      />
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  return selectedConversation ? (
    <>
      {renderChatInterface()}
      <MessageOptionsModal
        visible={showMessageOptions}
        onClose={() => setShowMessageOptions(false)}
        onMediaSelect={handleMediaSelect}
        onVoiceRecord={handleVoiceRecord}
        onGifSelect={handleGifSelect}
      />
      <VoiceRecorder
        visible={showVoiceRecorder}
        onStartRecording={handleStartRecording}
        onStopRecording={handleStopRecording}
        onCancelRecording={handleCancelRecording}
      />
    </>
  ) : (
    <>
      {renderConversationsList()}
      <CreateGroupChat
        visible={showCreateGroup}
        onClose={() => setShowCreateGroup(false)}
        onGroupCreated={handleGroupCreated}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    flex: 1,
  },
  searchButton: {
    padding: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderBottomWidth: 2,
    alignItems: 'center',
  },
  tabText: {
    fontWeight: '600',
  },
  conversationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    flex: 1,
  },
  timestamp: {
    fontWeight: '500',
  },
  conversationMessage: {
    flex: 1,
  },
  lastMessage: {
    flex: 1,
  },
  typingText: {
    fontStyle: 'italic',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadCount: {
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    marginTop: 8,
    textAlign: 'center',
  },
  chatContainer: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerUserInfo: {
    flex: 1,
  },
  headerUserName: {
    marginBottom: 2,
  },
  headerStatus: {
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  groupAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarContainer: {
    marginRight: 12,
  },
  userNameContainer: {
    flex: 1,
  },
  participantCount: {
    fontWeight: '500',
    marginLeft: 4,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  muteIcon: {
    marginRight: 4,
  },
  headerButton: {
    padding: 4,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  currentUserMessage: {
    justifyContent: 'flex-end',
  },
  otherUserMessage: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  messageAvatarText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  messageBubble: {
    maxWidth: '70%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  messageText: {
    lineHeight: 18,
    marginBottom: 4,
  },
  messageTimestamp: {
    alignSelf: 'flex-end',
  },
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  attachButton: {
    padding: 8,
    marginRight: 8,
  },
  messageInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    fontSize: 14,
    maxHeight: 100,
    textAlignVertical: 'top',
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  micButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});

export default Messaging;