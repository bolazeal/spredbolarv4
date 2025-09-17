import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  Animated,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
  isVerified?: boolean;
}

interface CommentsProps {
  contentId: string;
  contentType: 'video' | 'photo' | 'short';
  visible: boolean;
  onClose: () => void;
  onCommentAdded?: (comment: Omit<Comment, 'id' | 'timestamp'>) => void;
  onCommentLiked?: (commentId: string, isLiked: boolean) => void;
}

export const Comments: React.FC<CommentsProps> = ({
  contentId,
  contentType,
  visible,
  onClose,
  onCommentAdded,
  onCommentLiked,
}) => {
  const { colors } = useTheme();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const slideAnim = useRef(new Animated.Value(Dimensions.get('window').height)).current;
  const flatListRef = useRef<FlatList>(null);

  // Mock comments data
  const mockComments: Comment[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'John Doe',
      content: 'This is amazing! Great content! 🎉',
      timestamp: '2 hours ago',
      likes: 24,
      isLiked: true,
      isVerified: true,
      replies: [
        {
          id: '1-1',
          userId: 'user2',
          userName: 'Jane Smith',
          content: 'I totally agree! 👍',
          timestamp: '1 hour ago',
          likes: 5,
          isLiked: false,
        },
      ],
    },
    {
      id: '2',
      userId: 'user3',
      userName: 'Mike Johnson',
      content: 'Thanks for sharing this! Really helpful.',
      timestamp: '3 hours ago',
      likes: 12,
      isLiked: false,
    },
    {
      id: '3',
      userId: 'user4',
      userName: 'Sarah Wilson',
      content: 'Can you make more content like this? 😊',
      timestamp: '5 hours ago',
      likes: 8,
      isLiked: true,
      isVerified: true,
    },
  ];

  useEffect(() => {
    if (visible) {
      // Load comments
      setComments(mockComments);

      // Animate modal up
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // Animate modal down
      Animated.timing(slideAnim, {
        toValue: Dimensions.get('window').height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    setIsLoading(true);
    const comment: Omit<Comment, 'id' | 'timestamp'> = {
      userId: 'current-user',
      userName: 'You',
      content: newComment.trim(),
      likes: 0,
      isLiked: false,
    };

    // Simulate API call
    setTimeout(() => {
      const newCommentWithId: Comment = {
        ...comment,
        id: Date.now().toString(),
        timestamp: 'Just now',
      };

      setComments(prev => [newCommentWithId, ...prev]);
      setNewComment('');
      setIsLoading(false);

      onCommentAdded?.(comment);

      // Scroll to top
      flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }, 500);
  };

  const handleLikeComment = (commentId: string) => {
    setComments(prev =>
      prev.map(comment => {
        if (comment.id === commentId) {
          const newLikedState = !comment.isLiked;
          return {
            ...comment,
            likes: newLikedState ? comment.likes + 1 : comment.likes - 1,
            isLiked: newLikedState,
          };
        }
        return comment;
      })
    );

    const comment = comments.find(c => c.id === commentId);
    if (comment) {
      onCommentLiked?.(commentId, !comment.isLiked);
    }
  };

  const handleReplyComment = (commentId: string) => {
    setReplyingTo(commentId);
    setReplyText('');
  };

  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;

    const reply: Comment = {
      id: `${commentId}-${Date.now()}`,
      userId: 'current-user',
      userName: 'You',
      content: replyText.trim(),
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setComments(prev =>
      prev.map(comment => {
        if (comment.id === commentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), reply],
          };
        }
        return comment;
      })
    );

    setReplyingTo(null);
    setReplyText('');
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  const renderComment = ({ item: comment }: { item: Comment }) => (
    <View style={styles.commentContainer}>
      <View style={styles.commentHeader}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.avatarText} fontSize={14} fontWeight="bold">
            {comment.userName.charAt(0).toUpperCase()}
          </CustomText>
          {comment.isVerified && (
            <Icon name={ICONS.CHECK_CIRCLE} size={12} color="#4CAF50" style={styles.verifiedBadge} />
          )}
        </View>
        <View style={styles.commentContent}>
          <View style={styles.commentMeta}>
            <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {comment.userName}
            </CustomText>
            <CustomText style={[styles.timestamp, { color: colors.textSecondary }]} fontSize={12}>
              {formatTimestamp(comment.timestamp)}
            </CustomText>
          </View>
          <CustomText style={[styles.commentText, { color: colors.text }]} fontSize={14}>
            {comment.content}
          </CustomText>
          <View style={styles.commentActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleLikeComment(comment.id)}
            >
              <Icon
                name={ICONS.HEART}
                size={16}
                color={comment.isLiked ? '#FF1744' : colors.textSecondary}
              />
              <CustomText
                style={[
                  styles.actionText,
                  { color: comment.isLiked ? '#FF1744' : colors.textSecondary }
                ]}
                fontSize={12}
              >
                {comment.likes > 0 ? comment.likes : ''}
              </CustomText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleReplyComment(comment.id)}
            >
              <Icon name={ICONS.MESSAGE} size={16} color={colors.textSecondary} />
              <CustomText style={[styles.actionText, { color: colors.textSecondary }]} fontSize={12}>
                Reply
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map(reply => (
            <View key={reply.id} style={styles.replyContainer}>
              <View style={styles.replyHeader}>
                <View style={[styles.replyAvatar, { backgroundColor: colors.primary }]}>
                  <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold">
                    {reply.userName.charAt(0).toUpperCase()}
                  </CustomText>
                </View>
                <View style={styles.replyContent}>
                  <View style={styles.replyMeta}>
                    <CustomText style={[styles.userName, { color: colors.text }]} fontSize={12} fontWeight="600">
                      {reply.userName}
                    </CustomText>
                    <CustomText style={[styles.timestamp, { color: colors.textSecondary }]} fontSize={10}>
                      {formatTimestamp(reply.timestamp)}
                    </CustomText>
                  </View>
                  <CustomText style={[styles.commentText, { color: colors.text }]} fontSize={12}>
                    {reply.content}
                  </CustomText>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleLikeComment(reply.id)}
                  >
                    <Icon
                      name={ICONS.HEART}
                      size={14}
                      color={reply.isLiked ? '#FF1744' : colors.textSecondary}
                    />
                    <CustomText
                      style={[
                        styles.actionText,
                        { color: reply.isLiked ? '#FF1744' : colors.textSecondary }
                      ]}
                      fontSize={10}
                    >
                      {reply.likes > 0 ? reply.likes : ''}
                    </CustomText>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Reply Input */}
      {replyingTo === comment.id && (
        <View style={styles.replyInputContainer}>
          <TextInput
            style={[styles.replyInput, { backgroundColor: colors.background, color: colors.text }]}
            placeholder="Write a reply..."
            placeholderTextColor={colors.textSecondary}
            value={replyText}
            onChangeText={setReplyText}
            multiline
          />
          <View style={styles.replyActions}>
            <TouchableOpacity
              style={[styles.replyButton, { backgroundColor: colors.textSecondary }]}
              onPress={() => setReplyingTo(null)}
            >
              <CustomText style={styles.replyButtonText} fontSize={12}>Cancel</CustomText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.replyButton, { backgroundColor: colors.primary }]}
              onPress={() => handleAddReply(comment.id)}
            >
              <CustomText style={[styles.replyButtonText, { color: '#FFFFFF' }]} fontSize={12}>
                Reply
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Overlay */}
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={onClose}
        />

        {/* Comments Panel */}
        <Animated.View
          style={[
            styles.commentsPanel,
            { backgroundColor: colors.background, transform: [{ translateY: slideAnim }] }
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name={ICONS.CLOSE} size={24} color={colors.text} />
            </TouchableOpacity>
            <CustomText style={[styles.title, { color: colors.text }]} fontSize={16} fontWeight="bold">
              Comments ({comments.length})
            </CustomText>
            <View style={styles.placeholder} />
          </View>

          {/* Comments List */}
          <FlatList
            ref={flatListRef}
            data={comments}
            renderItem={renderComment}
            keyExtractor={item => item.id}
            style={styles.commentsList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name={ICONS.COMMENT} size={48} color={colors.textSecondary} />
                <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                  No comments yet. Be the first to comment!
                </CustomText>
              </View>
            }
          />

          {/* Comment Input */}
          <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
            <View style={[styles.inputWrapper, { backgroundColor: colors.backgroundLight }]}>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Add a comment..."
                placeholderTextColor={colors.textSecondary}
                value={newComment}
                onChangeText={setNewComment}
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  { backgroundColor: newComment.trim() ? colors.primary : colors.textSecondary }
                ]}
                onPress={handleAddComment}
                disabled={!newComment.trim() || isLoading}
              >
                {isLoading ? (
                  <Icon name={ICONS.LOADER} size={20} color="#FFFFFF" />
                ) : (
                  <Icon name={ICONS.SEND} size={20} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  commentsPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Dimensions.get('window').height * 0.8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
  commentsList: {
    flex: 1,
    padding: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 16,
  },
  commentContainer: {
    marginBottom: 16,
  },
  commentHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  commentContent: {
    flex: 1,
  },
  commentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    marginRight: 8,
  },
  timestamp: {
    fontWeight: '500',
  },
  commentText: {
    lineHeight: 20,
    marginBottom: 8,
  },
  commentActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontWeight: '500',
  },
  repliesContainer: {
    marginLeft: 44,
    marginTop: 8,
  },
  replyContainer: {
    marginBottom: 8,
  },
  replyHeader: {
    flexDirection: 'row',
  },
  replyAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  replyContent: {
    flex: 1,
  },
  replyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  replyInputContainer: {
    marginLeft: 44,
    marginTop: 8,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 8,
  },
  replyInput: {
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 8,
    padding: 8,
    fontSize: 12,
    minHeight: 40,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  replyButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  replyButtonText: {
    fontWeight: '600',
  },
  inputContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: '#666',
  },
  input: {
    flex: 1,
    fontSize: 14,
    maxHeight: 100,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});

export default Comments;