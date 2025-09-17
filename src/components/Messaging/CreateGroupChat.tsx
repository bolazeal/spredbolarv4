import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface User {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  isVerified: boolean;
  isOnline: boolean;
}

interface CreateGroupChatProps {
  visible: boolean;
  onClose: () => void;
  onGroupCreated: (groupData: {
    name: string;
    description: string;
    participants: string[];
    avatar?: string;
  }) => void;
  availableUsers?: User[];
}

export const CreateGroupChat: React.FC<CreateGroupChatProps> = ({
  visible,
  onClose,
  onGroupCreated,
  availableUsers = [],
}) => {
  const { colors } = useTheme();
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock users if none provided
  const mockUsers: User[] = [
    {
      id: 'user1',
      name: 'Genevieve Nnaji',
      username: '@genevievennaji',
      isVerified: true,
      isOnline: true,
    },
    {
      id: 'user2',
      name: 'Burna Boy',
      username: '@burnaboy',
      isVerified: true,
      isOnline: true,
    },
    {
      id: 'user3',
      name: 'Kunle Remi',
      username: '@kunleremi',
      isVerified: true,
      isOnline: false,
    },
    {
      id: 'user4',
      name: 'Tunde Ednut',
      username: '@tundeednut',
      isVerified: true,
      isOnline: false,
    },
    {
      id: 'user5',
      name: 'Simi',
      username: '@symplysimi',
      isVerified: true,
      isOnline: true,
    },
    {
      id: 'user6',
      name: 'Basketmouth',
      username: '@basketmouth',
      isVerified: true,
      isOnline: false,
    },
  ];

  const users = availableUsers.length > 0 ? availableUsers : mockUsers;

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUserSelect = (userId: string) => {
    setSelectedUsers(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        if (prev.length >= 50) {
          Alert.alert('Limit Reached', 'You can only add up to 50 participants.');
          return prev;
        }
        return [...prev, userId];
      }
    });
  };

  const handleRemoveUser = (userId: string) => {
    setSelectedUsers(prev => prev.filter(id => id !== userId));
  };

  const handleCreateGroup = async () => {
    if (!groupName.trim()) {
      Alert.alert('Required Field', 'Please enter a group name.');
      return;
    }

    if (selectedUsers.length < 2) {
      Alert.alert('Minimum Participants', 'Please select at least 2 participants.');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      onGroupCreated({
        name: groupName.trim(),
        description: groupDescription.trim(),
        participants: selectedUsers,
      });

      // Reset form
      setGroupName('');
      setGroupDescription('');
      setSelectedUsers([]);
      setSearchQuery('');
      setLoading(false);
      onClose();
    }, 1500);
  };

  const renderSelectedUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return null;

    return (
      <View style={[styles.selectedUser, { backgroundColor: colors.backgroundLight }]}>
        <View style={[styles.selectedAvatar, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold">
            {user.name.charAt(0).toUpperCase()}
          </CustomText>
        </View>
        <CustomText style={[styles.selectedName, { color: colors.text }]} fontSize={12} numberOfLines={1}>
          {user.name}
        </CustomText>
        <TouchableOpacity onPress={() => handleRemoveUser(userId)}>
          <Icon name={ICONS.CLOSE} size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderUser = ({ item }: { item: User }) => {
    const isSelected = selectedUsers.includes(item.id);

    return (
      <TouchableOpacity
        style={[
          styles.userItem,
          { backgroundColor: colors.backgroundLight }
        ]}
        onPress={() => handleUserSelect(item.id)}
      >
        <View style={styles.userInfo}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={14} fontWeight="bold">
              {item.name.charAt(0).toUpperCase()}
            </CustomText>
            {item.isOnline && <View style={styles.onlineIndicator} />}
            {item.isVerified && (
              <Icon name={ICONS.VERIFIED} size={10} color="#4CAF50" style={styles.verifiedBadge} />
            )}
          </View>
          <View style={styles.userDetails}>
            <CustomText style={[styles.userName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {item.name}
            </CustomText>
            <CustomText style={[styles.userUsername, { color: colors.textSecondary }]} fontSize={12}>
              {item.username}
            </CustomText>
          </View>
        </View>
        <View style={[
          styles.checkbox,
          {
            backgroundColor: isSelected ? colors.primary : 'transparent',
            borderColor: colors.primary,
          }
        ]}>
          {isSelected && <Icon name={ICONS.CHECK} size={16} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Icon name={ICONS.CLOSE} size={24} color={colors.text} />
          </TouchableOpacity>
          <CustomText style={[styles.title, { color: colors.text }]} fontSize={18} fontWeight="600">
            Create Group Chat
          </CustomText>
          <TouchableOpacity
            style={[
              styles.createButton,
              { backgroundColor: selectedUsers.length >= 2 ? colors.primary : colors.backgroundLight }
            ]}
            onPress={handleCreateGroup}
            disabled={loading || selectedUsers.length < 2}
          >
            {loading ? (
              <ActivityIndicator size="small" color={selectedUsers.length >= 2 ? '#FFFFFF' : colors.textSecondary} />
            ) : (
              <CustomText
                style={[
                  styles.createButtonText,
                  { color: selectedUsers.length >= 2 ? '#FFFFFF' : colors.textSecondary }
                ]}
                fontSize={14} fontWeight="600"
              >
                Create
              </CustomText>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Group Info */}
          <View style={styles.section}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Group Info
            </CustomText>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.backgroundLight,
                  color: colors.text,
                  borderColor: colors.border,
                }
              ]}
              placeholder="Group name"
              placeholderTextColor={colors.textSecondary}
              value={groupName}
              onChangeText={setGroupName}
              maxLength={50}
            />

            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor: colors.backgroundLight,
                  color: colors.text,
                  borderColor: colors.border,
                }
              ]}
              placeholder="Group description (optional)"
              placeholderTextColor={colors.textSecondary}
              value={groupDescription}
              onChangeText={setGroupDescription}
              multiline
              numberOfLines={3}
              maxLength={200}
            />
          </View>

          {/* Selected Users */}
          {selectedUsers.length > 0 && (
            <View style={styles.section}>
              <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
                Participants ({selectedUsers.length}/50)
              </CustomText>
              <View style={styles.selectedUsersContainer}>
                {selectedUsers.map(renderSelectedUser)}
              </View>
            </View>
          )}

          {/* Add Participants */}
          <View style={styles.section}>
            <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              Add Participants
            </CustomText>

            <View style={[
              styles.searchContainer,
              { backgroundColor: colors.backgroundLight }
            ]}>
              <Icon name={ICONS.SEARCH} size={20} color={colors.textSecondary} style={styles.searchIcon} />
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                placeholder="Search users..."
                placeholderTextColor={colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <FlatList
              data={filteredUsers}
              renderItem={renderUser}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Icon name={ICONS.SEARCH} size={48} color={colors.textSecondary} />
                  <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                    No users found
                  </CustomText>
                </View>
              }
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 4,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  createButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  sectionTitle: {
    marginBottom: 16,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 16,
    marginBottom: 12,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  selectedUsersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectedUser: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 4,
  },
  selectedAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
  },
  selectedName: {
    flex: 1,
    maxWidth: 80,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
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
  userDetails: {
    flex: 1,
  },
  userName: {
    marginBottom: 2,
  },
  userUsername: {
    fontWeight: '500',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default CreateGroupChat;