import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Text,
  Image,
  Animated,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';
import { ShortsStackNavigationProp } from '../../@types/navigation';
import ShortsVideoItem from './components/ShortsVideoItem';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Test video data for shorts
const testShorts = [
  { 
    id: '1', 
    title: 'Beach Volleyball Epic Rally 🏐', 
    creator: 'sportsfan24', 
    avatar: '🏐',
    likes: 12500, 
    comments: 234,
    shares: 89,
    isLiked: false,
    isFollowing: false,
    description: 'This 5-minute rally had everyone on the edge of their seats! What a match! #beachvolleyball #sports #epic'
  },
  { 
    id: '2', 
    title: '5-Minute Healthy Breakfast Recipe 🥑', 
    creator: 'healthyguru', 
    avatar: '🥑',
    likes: 45000, 
    comments: 1200,
    shares: 567,
    isLiked: true,
    isFollowing: true,
    description: 'Quick, nutritious breakfast that takes less than 5 minutes to make! Perfect for busy mornings. #healthy #breakfast #recipe'
  },
  { 
    id: '3', 
    title: 'Golden Retriever Puppies Playing 🐶', 
    creator: 'puppylover', 
    avatar: '🐶',
    likes: 89000, 
    comments: 2100,
    shares: 890,
    isLiked: false,
    isFollowing: false,
    description: 'Watch these adorable golden retriever puppies play in the park! Pure joy 😍 #puppies #goldenretriever #cute'
  },
  { 
    id: '4', 
    title: 'Street Food Tour in Bangkok 🍜', 
    creator: 'foodieadventures', 
    avatar: '🍜',
    likes: 156000, 
    comments: 3400,
    shares: 1200,
    isLiked: true,
    isFollowing: false,
    description: 'Exploring the amazing street food scene in Bangkok! Which dish should I try next? #streetfood #bangkok #travel'
  },
  { 
    id: '5', 
    title: 'DIY Room Decor on a Budget 💡', 
    creator: 'craftyqueen', 
    avatar: '💡',
    likes: 67000, 
    comments: 890,
    shares: 445,
    isLiked: false,
    isFollowing: true,
    description: 'Transform your room with these budget-friendly DIY decor ideas! #diy #roomdecor #budgetdecor'
  },
];

const Shorts: React.FC = () => {
  const navigation = useNavigation<ShortsStackNavigationProp>();
  const { colors } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shorts, setShorts] = useState(testShorts);
  const flatListRef = useRef<FlatList>(null);
  const likeAnimation = useRef(new Animated.Value(1)).current;

  const handleLike = (id: string) => {
    // Animate like button
    Animated.sequence([
      Animated.timing(likeAnimation, {
        toValue: 1.3,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setShorts(prev => prev.map(short => 
      short.id === id 
        ? { ...short, isLiked: !short.isLiked, likes: short.isLiked ? short.likes - 1 : short.likes + 1 }
        : short
    ));
  };

  const handleFollow = (id: string) => {
    setShorts(prev => prev.map(short => 
      short.id === id 
        ? { ...short, isFollowing: !short.isFollowing }
        : short
    ));
  };

  const handleVideoPress = (id: string) => {
    // Navigate to the ShortsPlayer with the video ID
    navigation.navigate('ShortsPlayer', { videoId: id });
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  }).current;

  const renderVideoItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <ShortsVideoItem
        item={item}
        index={index}
        currentIndex={currentIndex}
        onLike={handleLike}
        onFollow={handleFollow}
        onPress={handleVideoPress}
        likeAnimation={likeAnimation}
      />
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" translucent />
      
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={() => navigation.navigate('Shorts')} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shorts</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name={ICONS.SEARCH} size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        ref={flatListRef}
        data={shorts}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={screenHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
        getItemLayout={(data, index) => ({
          length: screenHeight,
          offset: screenHeight * index,
          index,
        })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  topHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoContainer: {
    width: screenWidth,
    height: screenHeight,
    position: 'relative',
  },
  videoBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1a1a1a',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  playIcon: {
    marginBottom: 16,
  },
  videoTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  rightActions: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    alignItems: 'center',
    gap: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  followButton: {
    position: 'absolute',
    bottom: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F45303',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: {

  },
  actionCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 80,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  creatorName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  followTextButton: {
    marginLeft: 8,
  },
  followText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    marginBottom: 8,
  },
  musicInfo: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Shorts;