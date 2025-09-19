import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  RefreshControl,
  Modal,
  TextInput,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { launchImageLibrary } from 'react-native-image-picker'; // Temporarily disabled due to build issues
import UserService from '../../services/user/UserService';
import AuthService from '../../services/AuthService';
import { useAuth } from '../../contexts/AuthContext';
import { User } from '../../types/user';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const EnhancedAccount = () => {
  const navigation = useNavigation();
  const { user: authUser, logout: authLogout, isAuthenticated } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);
  const [editForm, setEditForm] = useState({ displayName: '', bio: '' });
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      // Get authentication info
      const token = await AuthService.getInstance().getStoredToken();
      setAuthToken(token);
      
      // Try to refresh user data from server first
      if (token) {
        await AuthService.getInstance().refreshUserData();
      }
      
      // Try to get user from UserService first
      let currentUser = await UserService.getInstance().getCurrentUser();
      
      // If no user in UserService, get from AuthService storage
      if (!currentUser && token) {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          currentUser = JSON.parse(userData);
        }
      }
      
      // If still no user, create a default user profile using stored auth data
      if (!currentUser && token) {
        const storedUserData = await AsyncStorage.getItem('userData');
        const authUser = storedUserData ? JSON.parse(storedUserData) : null;
        
        currentUser = {
          id: authUser?.id || 'guest_user',
          email: authUser?.email || 'guest@spred.cc',
          username: authUser?.username || 'guest',
          displayName: authUser?.displayName || 'Guest User',
          avatar: null,
          bio: `Welcome to Spred! User since ${new Date().getFullYear()}`,
          joinDate: authUser?.createdAt?.split('T')[0] || new Date().toISOString().split('T')[0],
          subscription: {
            type: 'free',
            status: 'active',
            startDate: new Date().toISOString().split('T')[0],
            endDate: null,
            autoRenew: false,
            features: ['Basic Streaming'],
          },
          preferences: {
            language: 'en',
            videoQuality: 'auto',
            autoplay: true,
            notifications: {
              newContent: true,
              recommendations: true,
              subscriptions: true,
            },
            privacy: {
              profileVisible: true,
              watchHistoryVisible: false,
            },
          },
          stats: {
            totalWatchTime: 0,
            videosWatched: 0,
            favoriteGenres: [],
            streakDays: 0,
          },
          financialStats: {
            totalExpenditure: 0,
            totalRevenue: 0,
            walletBalance: 0,
            tokenBalance: 0
          },
          transactionHistory: []
        };
      }
      
      if (currentUser) {
        setUser(currentUser);
        setEditForm({ 
          displayName: currentUser.displayName || '', 
          bio: currentUser.bio || '' 
        });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUser();
    setRefreshing(false);
  };

  const handleEditProfile = () => {
    setEditModalVisible(true);
  };

  const saveProfile = async () => {
    try {
      const updatedUser = await UserService.getInstance().updateProfile({
        displayName: editForm.displayName,
        bio: editForm.bio,
      });
      setUser(updatedUser);
      setEditModalVisible(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleAvatarChange = () => {
    // Temporarily disabled due to build issues
    Alert.alert('Feature Unavailable', 'Avatar change feature is temporarily disabled due to build issues. This will be fixed in the next update.');
    /*
    const options = {
      title: 'Select Avatar',
      mediaType: 'photo' as const,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;

      if (response.errorMessage) {
        console.error('Image picker error:', response.errorMessage);
        return;
      }

      if (response.assets && response.assets[0]) {
        setSelectedAvatar(response.assets[0].uri);
        UserService.getInstance().updateAvatar(response.assets[0].uri);
        loadUser();
      }
    });
    */
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: async () => {
          await authLogout();
          // Navigation will be handled automatically by AuthContext
        }}
      ]
    );
  };

  const formatWatchTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    return `${hours}h`;
  };

  const getSubscriptionColor = (type: string) => {
    switch (type) {
      case 'premium': return '#F45303';
      case 'pro': return '#9C27B0';
      default: return '#666';
    }
  };

  const menuItems = [
    { icon: ICONS.PERSON, title: 'Edit Profile', onPress: handleEditProfile },
    { icon: ICONS.DASHBOARD, title: 'Creator Dashboard', onPress: () => navigation.navigate('Main', { screen: 'UploadStack', params: { screen: 'CreatorDashboard' } }) },
    { icon: ICONS.ACCOUNT_BALANCE_WALLET, title: 'Spred Wallet', onPress: () => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'SpredWallet' } }) },
    //{ icon: ICONS.HISTORY, title: 'Watch History', onPress: () => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'WatchHistory' } }) },//
    { icon: ICONS.FAVORITE, title: 'My Favorites', onPress: () => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'Favorites' } }) },
    { icon: ICONS.DOWNLOAD, title: 'Downloads', onPress: () => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'Download' } }) },
    { icon: ICONS.SETTINGS, title: 'Settings', onPress: () => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'Settings' } }) },
    { icon: ICONS.INFO, title: 'Notifications', onPress: () => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'Notifications' } }) },
    { icon: ICONS.INFO, title: 'Help & Support', onPress: () => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'Help' } }) },
    { icon: ICONS.INFO, title: 'About', onPress: () => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'About' } }) },
    { icon: ICONS.LOGOUT, title: 'Logout', onPress: handleLogout, isDestructive: true },
  ];

  if (!user && !isAuthenticated) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#F45303', fontSize: 32, marginBottom: 16 }}>👤</Text>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>No User Logged In</Text>
        <Text style={{ color: '#999', fontSize: 14, textAlign: 'center', marginBottom: 20 }}>Please sign in to access your account.</Text>
        <TouchableOpacity
          onPress={authLogout}
          style={{ backgroundColor: '#F45303', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Sign In</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Add a check for user being null
  if (!user) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#F45303', fontSize: 32, marginBottom: 16 }}>👤</Text>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>Loading Profile...</Text>
        <Text style={{ color: '#999', fontSize: 14, textAlign: 'center', marginBottom: 20 }}>Please wait while we load your profile.</Text>
      </View>
    );
  }

  // Add financial stats to the stats container
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Enhanced Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.coverPhoto}>
            <View style={styles.coverOverlay} />
            <TouchableOpacity style={styles.coverEditButton}>
              <Icon name={ICONS.CAMERA_ALT} size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileContent}>
            <View style={styles.avatarSection}>
              <TouchableOpacity onPress={handleAvatarChange} style={styles.avatarContainer}>
                {selectedAvatar || user?.avatar ? (
                  <Image
                    source={{ uri: selectedAvatar || user?.avatar || '' }}
                    style={styles.avatar}
                  />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>
                      {user?.displayName?.charAt(0).toUpperCase() || 'U'}
                    </Text>
                  </View>
                )}
                <View style={styles.avatarEditButton}>
                  <Icon name={ICONS.CAMERA_ALT} size={14} color="#fff" />
                </View>
              </TouchableOpacity>
              
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
                <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
                {user?.bio && <Text style={styles.userBio}>{user.bio}</Text>}
                
                <View style={styles.subscriptionBadge}>
                  <Icon name={ICONS.STAR} size={12} color="#fff" />
                  <Text style={styles.subscriptionText}>
                    {(user?.subscription?.type?.charAt(0).toUpperCase() + user?.subscription?.type?.slice(1) || 'Free')} Member
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Enhanced Stats Cards - Add financial stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Icon name={ICONS.PLAY_CIRCLE_FILLED} size={24} color="#F45303" />
            <Text style={styles.statNumber}>{user?.stats?.videosWatched || 0}</Text>
            <Text style={styles.statLabel}>Videos Watched</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.SCHEDULE} size={24} color="#F45303" />
            <Text style={styles.statNumber}>{formatWatchTime(user?.stats?.totalWatchTime || 0)}</Text>
            <Text style={styles.statLabel}>Watch Time</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.LOCAL_FIRE_DEPARTMENT} size={24} color="#F45303" />
            <Text style={styles.statNumber}>{user?.stats?.streakDays || 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </View>

        {/* Financial Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Icon name={ICONS.ACCOUNT_BALANCE_WALLET} size={24} color="#4CAF50" />
            <Text style={styles.statNumber}>₦{(user?.financialStats?.walletBalance || 0).toLocaleString('en-NG')}</Text>
            <Text style={styles.statLabel}>Wallet Balance</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.TRENDING_UP} size={24} color="#2196F3" />
            <Text style={styles.statNumber}>₦{(user?.financialStats?.totalRevenue || 0).toLocaleString('en-NG')}</Text>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.TRENDING_DOWN} size={24} color="#F44336" />
            <Text style={styles.statNumber}>₦{(user?.financialStats?.totalExpenditure || 0).toLocaleString('en-NG')}</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
        </View>

        {/* Favorite Genres */}
        <View style={styles.genresContainer}>
          <Text style={styles.sectionTitle}>Favorite Genres</Text>
          <View style={styles.genresList}>
            {user?.stats?.favoriteGenres?.map((genre, index) => (
              <View key={index} style={styles.genreChip}>
                <Text style={styles.genreText}>{genre}</Text>
              </View>
            )) || (
              <View style={styles.genreChip}>
                <Text style={styles.genreText}>No genres yet</Text>
              </View>
            )}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'WatchHistory' } })}>
              <Icon name={ICONS.HISTORY} size={20} color="#F45303" />
              <Text style={styles.quickActionText}>History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'Favorites' } })}>
              <Icon name={ICONS.FAVORITE} size={20} color="#F45303" />
              <Text style={styles.quickActionText}>Favorites</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Main', { screen: 'LibraryStack', params: { screen: 'Download' } })}>
              <Icon name={ICONS.DOWNLOAD} size={20} color="#F45303" />
              <Text style={styles.quickActionText}>Downloads</Text>
            </TouchableOpacity>
        
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Account</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                item.isDestructive && styles.destructiveMenuItem
              ]}
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, item.isDestructive && styles.destructiveIconContainer]}>
                  <Icon
                    name={item.icon}
                    size={20}
                    color={item.isDestructive ? '#FF4444' : '#F45303'}
                  />
                </View>
                <Text
                  style={[
                    styles.menuText,
                    item.isDestructive && styles.destructiveMenuText
                  ]}
                >
                  {item.title}
                </Text>
              </View>
              <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Transaction History - Simplified to avoid VirtualizedList nesting */}
        <View style={styles.sectionContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>Transaction History</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'SpredWallet' } })}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* Sample transactions */}
          <View>
            {[
              { id: '1', type: 'revenue', amount: 2500.00, description: 'Content Resale', date: '2023-06-15', category: 'Earnings' },
              { id: '2', type: 'expenditure', amount: 1200.50, description: 'Video Purchase', date: '2023-06-10', category: 'Content' },
              { id: '3', type: 'revenue', amount: 1800.75, description: 'Subscription Referral', date: '2023-06-05', category: 'Referral' },
            ].map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: transaction.type === 'revenue' ? '#4CAF5020' : '#F4433620' }]}>
                    <Icon
                      name={transaction.type === 'revenue' ? ICONS.TRENDING_UP : ICONS.TRENDING_DOWN}
                      size={20}
                      color={transaction.type === 'revenue' ? '#4CAF50' : '#F44336'}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionDescription}>{transaction.description}</Text>
                    <Text style={styles.transactionCategory}>{transaction.category} • {transaction.date}</Text>
                  </View>
                </View>
                <Text
                  style={[styles.transactionAmount, { color: transaction.type === 'revenue' ? '#4CAF50' : '#F44336' }]}
                  fontSize={14}
                  fontWeight="600"
                >
                  {transaction.type === 'revenue' ? '+' : '-'}₦{transaction.amount.toLocaleString('en-NG')}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Authentication Info */}
        <View style={styles.authInfoContainer}>
          <Text style={styles.sectionTitle}>Authentication Status</Text>
          <View style={styles.authCard}>
            <View style={styles.authRow}>
              <Text style={styles.authLabel}>Status:</Text>
              <Text style={[styles.authValue, { color: authToken ? '#4CAF50' : '#F44336' }]}>
                {authToken ? '✓ Authenticated' : '✗ Not Authenticated'}
              </Text>
            </View>
            <View style={styles.authRow}>
              <Text style={styles.authLabel}>Token:</Text>
              <Text style={styles.authValue}>
                {authToken ? `${authToken.substring(0, 20)}...` : 'No token'}
              </Text>
            </View>
            <View style={styles.authRow}>
              <Text style={styles.authLabel}>User ID:</Text>
              <Text style={styles.authValue}>
                {user?.id || 'No ID'}
              </Text>
            </View>
            <View style={styles.authRow}>
              <Text style={styles.authLabel}>User Type:</Text>
              <Text style={styles.authValue}>
                {user?.id?.startsWith('user_') ? 'Authenticated User' : 'Guest User'}
              </Text>
            </View>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfoContainer}>
          <Text style={styles.appVersion}>Spred v1.0.0</Text>
          <Text style={styles.appCopyright}>© 2024 Spred Media. All rights reserved.</Text>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setEditModalVisible(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={saveProfile}>
              <Text style={styles.modalSave}>Save</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Display Name</Text>
              <TextInput
                style={styles.textInput}
                value={editForm.displayName}
                onChangeText={(text) => setEditForm({ ...editForm, displayName: text })}
                placeholder="Enter your display name"
                placeholderTextColor="#666"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bio</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={editForm.bio}
                onChangeText={(text) => setEditForm({ ...editForm, bio: text })}
                placeholder="Tell us about yourself"
                placeholderTextColor="#666"
                multiline
                numberOfLines={4}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    position: 'relative',
    marginBottom: 20,
  },
  coverPhoto: {
    height: 150,
    backgroundColor: '#F45303',
    position: 'relative',
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  coverEditButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
  profileContent: {
    paddingHorizontal: 20,
    marginTop: -40,
  },
  avatarSection: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#343333',
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F45303',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#343333',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  avatarEditButton: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#F45303',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#343333',
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  userBio: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  subscriptionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  subscriptionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.2)',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  genresContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  genresList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreChip: {
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.3)',
  },
  genreText: {
    color: '#F45303',
    fontSize: 12,
    fontWeight: '600',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.2)',
  },
  quickActionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  menuContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#111',
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  destructiveMenuItem: {
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderColor: 'rgba(255, 68, 68, 0.2)',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  destructiveIconContainer: {
    backgroundColor: 'rgba(255, 68, 68, 0.2)',
  },
  menuText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  destructiveMenuText: {
    color: '#FF4444',
  },
  authInfoContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  authCard: {
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.2)',
  },
  authRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  authLabel: {
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
  },
  authValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  appInfoContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  appVersion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  appCopyright: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#343333',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  modalCancel: {
    color: '#999',
    fontSize: 16,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalSave: {
    color: '#F45303',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  textInput: {
    backgroundColor: '#111',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
});

export default EnhancedAccount;