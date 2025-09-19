import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  RefreshControl,
  ActivityIndicator,
  Animated,
  Modal,
  SafeAreaView,
  PanResponder,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
  category: 'engagement' | 'creation' | 'social' | 'discovery' | 'milestone';
}

interface Streak {
  id: string;
  type: 'daily' | 'weekly' | 'monthly';
  current: number;
  best: number;
  startDate: string;
  isActive: boolean;
  multiplier: number;
}

interface Reward {
  id: string;
  title: string;
  description: string;
  type: 'badge' | 'points' | 'feature' | 'discount';
  icon: string;
  value: number;
  claimed: boolean;
  expiresAt?: string;
  conditions: string[];
}

interface LeaderboardEntry {
  id: string;
  rank: number;
  user: {
    id: string;
    name: string;
    username: string;
    avatar?: string;
    isVerified: boolean;
  };
  score: number;
  change: 'up' | 'down' | 'same';
  changeValue: number;
  stats: {
    videos: number;
    likes: number;
    shares: number;
    comments: number;
  };
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'special';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  timeLimit: string;
  progress: number;
  target: number;
  completed: boolean;
  reward: string;
  participants: number;
}

interface GamificationProps {
  onAchievementUnlock?: (achievement: Achievement) => void;
  onRewardClaim?: (reward: Reward) => void;
  onChallengeComplete?: (challenge: Challenge) => void;
  onUserPress?: (userId: string) => void;
  onLeaderboardRefresh?: () => void;
}

export const Gamification: React.FC<GamificationProps> = ({
  onAchievementUnlock,
  onRewardClaim,
  onChallengeComplete,
  onUserPress,
  onLeaderboardRefresh,
}) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'achievements' | 'streaks' | 'challenges' | 'leaderboard'>('achievements');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);

  const [userStats, setUserStats] = useState({
    level: 15,
    totalPoints: 2580,
    nextLevelPoints: 3000,
    currentLevelPoints: 2000,
    rank: '#127',
    totalAchievements: 24,
    unlockedAchievements: 18,
    currentStreak: 7,
    bestStreak: 21,
  });

  const mockAchievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Upload your first video',
      icon: ICONS.PLAY_CIRCLE,
      rarity: 'common',
      points: 50,
      unlocked: true,
      unlockedAt: '2023-01-15',
      progress: 1,
      maxProgress: 1,
      category: 'creation',
    },
    {
      id: '2',
      title: 'Social Butterfly',
      description: 'Follow 100 creators',
      icon: ICONS.PERSON_ADD,
      rarity: 'common',
      points: 100,
      unlocked: true,
      unlockedAt: '2023-02-20',
      progress: 100,
      maxProgress: 100,
      category: 'social',
    },
    {
      id: '3',
      title: 'Rising Star',
      description: 'Get 1000 likes on your content',
      icon: ICONS.STAR,
      rarity: 'rare',
      points: 250,
      unlocked: true,
      unlockedAt: '2023-03-10',
      progress: 1000,
      maxProgress: 1000,
      category: 'engagement',
    },
    {
      id: '4',
      title: 'Content Creator',
      description: 'Upload 50 videos',
      icon: ICONS.VIDEO_LIBRARY,
      rarity: 'rare',
      points: 300,
      unlocked: false,
      progress: 42,
      maxProgress: 50,
      category: 'creation',
    },
    {
      id: '5',
      title: 'Community Leader',
      description: 'Join 10 communities',
      icon: ICONS.PEOPLE,
      rarity: 'epic',
      points: 500,
      unlocked: false,
      progress: 7,
      maxProgress: 10,
      category: 'social',
    },
    {
      id: '6',
      title: 'Trending Master',
      description: 'Have 3 videos in trending',
      icon: ICONS.TRENDING_UP,
      rarity: 'legendary',
      points: 1000,
      unlocked: false,
      progress: 1,
      maxProgress: 3,
      category: 'milestone',
    },
    {
      id: '7',
      title: 'Early Bird',
      description: 'Use app daily for 30 days',
      icon: ICONS.ACCESS_TIME,
      rarity: 'rare',
      points: 200,
      unlocked: false,
      progress: 25,
      maxProgress: 30,
      category: 'engagement',
    },
    {
      id: '8',
      title: 'Explorer',
      description: 'Discover 50 new creators',
      icon: ICONS.EXPLORE,
      rarity: 'common',
      points: 150,
      unlocked: true,
      unlockedAt: '2023-04-05',
      progress: 50,
      maxProgress: 50,
      category: 'discovery',
    },
  ];

  const mockStreaks: Streak[] = [
    {
      id: '1',
      type: 'daily',
      current: 7,
      best: 21,
      startDate: '2023-12-01',
      isActive: true,
      multiplier: 1.5,
    },
    {
      id: '2',
      type: 'weekly',
      current: 3,
      best: 8,
      startDate: '2023-11-15',
      isActive: true,
      multiplier: 2.0,
    },
    {
      id: '3',
      type: 'monthly',
      current: 2,
      best: 4,
      startDate: '2023-10-01',
      isActive: true,
      multiplier: 3.0,
    },
  ];

  const mockChallenges: Challenge[] = [
    {
      id: '1',
      title: 'Daily Watcher',
      description: 'Watch 10 videos today',
      type: 'daily',
      difficulty: 'easy',
      points: 50,
      timeLimit: '23:59:59',
      progress: 6,
      target: 10,
      completed: false,
      reward: '50 points + Watcher badge',
      participants: 15420,
    },
    {
      id: '2',
      title: 'Social Engagement',
      description: 'Like and comment on 20 posts',
      type: 'daily',
      difficulty: 'medium',
      points: 100,
      timeLimit: '23:59:59',
      progress: 15,
      target: 20,
      completed: false,
      reward: '100 points + Social Star badge',
      participants: 8765,
    },
    {
      id: '3',
      title: 'Content Creator',
      description: 'Upload 3 videos this week',
      type: 'weekly',
      difficulty: 'hard',
      points: 500,
      timeLimit: '6 days left',
      progress: 1,
      target: 3,
      completed: false,
      reward: '500 points + Creator badge',
      participants: 2341,
    },
    {
      id: '4',
      title: 'Community Builder',
      description: 'Invite 5 friends to join',
      type: 'weekly',
      difficulty: 'medium',
      points: 300,
      timeLimit: '5 days left',
      progress: 2,
      target: 5,
      completed: false,
      reward: '300 points + Inviter badge',
      participants: 5678,
    },
    {
      id: '5',
      title: 'Special: Holiday Edition',
      description: 'Create holiday-themed content',
      type: 'special',
      difficulty: 'hard',
      points: 1000,
      timeLimit: '2 weeks left',
      progress: 0,
      target: 1,
      completed: false,
      reward: '1000 points + Exclusive badge + Feature',
      participants: 892,
    },
  ];

  const mockLeaderboard: LeaderboardEntry[] = [
    {
      id: '1',
      rank: 1,
      user: {
        id: 'user1',
        name: 'ContentKing',
        username: '@contentking',
        isVerified: true,
      },
      score: 15890,
      change: 'same',
      changeValue: 0,
      stats: {
        videos: 342,
        likes: 45600,
        shares: 8900,
        comments: 12300,
      },
    },
    {
      id: '2',
      rank: 2,
      user: {
        id: 'user2',
        name: 'StarCreator',
        username: '@starcreator',
        isVerified: true,
      },
      score: 14230,
      change: 'up',
      changeValue: 2,
      stats: {
        videos: 267,
        likes: 38900,
        shares: 7200,
        comments: 9800,
      },
    },
    {
      id: '3',
      rank: 3,
      user: {
        id: 'user3',
        name: 'ViralMaster',
        username: '@viralmaster',
        isVerified: false,
      },
      score: 12850,
      change: 'down',
      changeValue: 1,
      stats: {
        videos: 189,
        likes: 34200,
        shares: 15600,
        comments: 7600,
      },
    },
    {
      id: '4',
      rank: 4,
      user: {
        id: 'user4',
        name: 'SocialButterfly',
        username: '@socialbutterfly',
        isVerified: true,
      },
      score: 11670,
      change: 'up',
      changeValue: 3,
      stats: {
        videos: 98,
        likes: 28900,
        shares: 12300,
        comments: 15600,
      },
    },
    {
      id: '5',
      rank: 5,
      user: {
        id: 'user5',
        name: 'RisingStar',
        username: '@risingstar',
        isVerified: false,
      },
      score: 10340,
      change: 'up',
      changeValue: 5,
      stats: {
        videos: 156,
        likes: 22300,
        shares: 6700,
        comments: 8900,
      },
    },
  ];

  const mockRewards: Reward[] = [
    {
      id: '1',
      title: 'Daily Login Bonus',
      description: 'Bonus points for daily login',
      type: 'points',
      icon: ICONS.CALENDAR,
      value: 25,
      claimed: false,
      conditions: ['Login daily for 7 days'],
    },
    {
      id: '2',
      title: 'Exclusive Badge',
      description: 'Special achievement badge',
      type: 'badge',
      icon: ICONS.STAR,
      value: 1,
      claimed: false,
      conditions: ['Complete 5 challenges'],
    },
    {
      id: '3',
      title: 'Feature Boost',
      description: 'Get featured on trending page',
      type: 'feature',
      icon: ICONS.TRENDING_UP,
      value: 1,
      claimed: false,
      expiresAt: '2023-12-31',
      conditions: ['Reach level 20'],
    },
  ];

  const [achievements, setAchievements] = useState<Achievement[]>(mockAchievements);
  const [streaks, setStreaks] = useState<Streak[]>(mockStreaks);
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(mockLeaderboard);
  const [rewards, setRewards] = useState<Reward[]>(mockRewards);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    onLeaderboardRefresh?.();
    setRefreshing(false);
  };

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return '#9E9E9E';
      case 'rare': return '#2196F3';
      case 'epic': return '#9C27B0';
      case 'legendary': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const getDifficultyColor = (difficulty: Challenge['difficulty']) => {
    switch (difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#4CAF50';
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderAchievement = ({ item }: { item: Achievement }) => (
    <TouchableOpacity
      style={[
        styles.achievementCard,
        {
          backgroundColor: colors.backgroundLight,
          borderColor: item.unlocked ? getRarityColor(item.rarity) : colors.border,
        }
      ]}
      onPress={() => {
        setSelectedAchievement(item);
        setShowAchievementModal(true);
      }}
      disabled={!item.unlocked}
      activeOpacity={item.unlocked ? 0.8 : 1}
    >
      <View style={styles.achievementHeader}>
        <View style={[
          styles.achievementIcon,
          {
            backgroundColor: item.unlocked ? getRarityColor(item.rarity) + '20' : colors.background,
            borderColor: getRarityColor(item.rarity),
          }
        ]}>
          <Icon
            name={item.icon || 'emoji-events'}
            size={24}
            color={item.unlocked ? getRarityColor(item.rarity) : colors.textSecondary}
          />
        </View>
        <View style={styles.achievementInfo}>
          <CustomText style={[styles.achievementTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
            {item.title}
          </CustomText>
          <CustomText style={[styles.achievementDescription, { color: colors.textSecondary }]} fontSize={12} numberOfLines={2}>
            {item.description}
          </CustomText>
          <View style={styles.achievementMeta}>
            <CustomText style={[styles.achievementPoints, { color: getRarityColor(item.rarity) }]} fontSize={12} fontWeight="600">
              {item.points} pts
            </CustomText>
            <CustomText style={[styles.achievementRarity, { color: getRarityColor(item.rarity) }]} fontSize={10}>
              {item.rarity}
            </CustomText>
          </View>
        </View>
      </View>

      {!item.unlocked && (
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: getRarityColor(item.rarity),
                  width: `${(item.progress / item.maxProgress) * 100}%`,
                }
              ]}
            />
          </View>
          <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={10}>
            {item.progress}/{item.maxProgress}
          </CustomText>
        </View>
      )}

      {item.unlocked && (
        <View style={styles.unlockedBadge}>
          <Icon name={ICONS.CHECK} size={16} color="#4CAF50" />
          <CustomText style={styles.unlockedText} fontSize={10} color="#4CAF50">
            Unlocked
          </CustomText>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderStreak = ({ item }: { item: Streak }) => (
    <View style={[styles.streakCard, { backgroundColor: colors.backgroundLight }]}>
      <View style={styles.streakHeader}>
        <View style={[styles.streakIcon, { backgroundColor: colors.primary + '20' }]}>
          <Icon name={ICONS.LOCAL_FIRE_DEPARTMENT} size={24} color={colors.primary} />
        </View>
        <View style={styles.streakInfo}>
          <CustomText style={[styles.streakTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
            {item.type === 'daily' ? 'Daily Streak' : item.type === 'weekly' ? 'Weekly Streak' : 'Monthly Streak'}
          </CustomText>
          <CustomText style={[styles.streakDescription, { color: colors.textSecondary }]} fontSize={12}>
            {item.current} day streak • Best: {item.best} days
          </CustomText>
        </View>
        <View style={[styles.multiplierBadge, { backgroundColor: colors.primary + '20' }]}>
          <CustomText style={[styles.multiplierText, { color: colors.primary }]} fontSize={12} fontWeight="bold">
            {item.multiplier}x
          </CustomText>
        </View>
      </View>

      {item.isActive && (
        <View style={styles.activeStreakBadge}>
          <Icon name={ICONS.FIBER_MANUAL_RECORD} size={8} color="#4CAF50" />
          <CustomText style={styles.activeStreakText} fontSize={10} color="#4CAF50">
            Active
          </CustomText>
        </View>
      )}
    </View>
  );

  const renderChallenge = ({ item }: { item: Challenge }) => (
    <TouchableOpacity
      style={[
        styles.challengeCard,
        {
          backgroundColor: colors.backgroundLight,
          borderColor: getDifficultyColor(item.difficulty),
        }
      ]}
      onPress={() => {
        if (item.completed) {
          onChallengeComplete?.(item);
        }
      }}
      activeOpacity={0.8}
    >
      <View style={styles.challengeHeader}>
        <View style={[
          styles.challengeIcon,
          {
            backgroundColor: getDifficultyColor(item.difficulty) + '20',
            borderColor: getDifficultyColor(item.difficulty),
          }
        ]}>
          <Icon name={item.type === 'daily' ? ICONS.CALENDAR : item.type === 'weekly' ? ICONS.SCHEDULE : ICONS.STAR} size={20} color={getDifficultyColor(item.difficulty)} />
        </View>
        <View style={styles.challengeInfo}>
          <CustomText style={[styles.challengeTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
            {item.title}
          </CustomText>
          <CustomText style={[styles.challengeDescription, { color: colors.textSecondary }]} fontSize={12} numberOfLines={2}>
            {item.description}
          </CustomText>
          <View style={styles.challengeMeta}>
            <CustomText style={[styles.challengePoints, { color: getDifficultyColor(item.difficulty) }]} fontSize={12} fontWeight="600">
              {item.points} pts
            </CustomText>
            <CustomText style={[styles.challengeDifficulty, { color: getDifficultyColor(item.difficulty) }]} fontSize={10}>
              {item.difficulty}
            </CustomText>
          </View>
        </View>
      </View>

      <View style={styles.challengeProgress}>
        <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: getDifficultyColor(item.difficulty),
                width: `${(item.progress / item.target) * 100}%`,
              }
            ]}
          />
        </View>
        <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={10}>
          {item.progress}/{item.target}
        </CustomText>
      </View>

      <View style={styles.challengeFooter}>
        <CustomText style={[styles.challengeTime, { color: colors.textSecondary }]} fontSize={10}>
          {item.timeLimit}
        </CustomText>
        <CustomText style={[styles.challengeParticipants, { color: colors.textSecondary }]} fontSize={10}>
          {formatNumber(item.participants)} participants
        </CustomText>
        {item.completed && (
          <View style={styles.completedBadge}>
            <Icon name={ICONS.CHECK} size={12} color="#4CAF50" />
            <CustomText style={styles.completedText} fontSize={10} color="#4CAF50">
              Completed
            </CustomText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderLeaderboardEntry = ({ item }: { item: LeaderboardEntry }) => (
    <TouchableOpacity
      style={[
        styles.leaderboardEntry,
        {
          backgroundColor: colors.backgroundLight,
          borderColor: item.rank <= 3 ? colors.primary : colors.border,
        }
      ]}
      onPress={() => onUserPress?.(item.user.id)}
      activeOpacity={0.8}
    >
      <View style={styles.rankContainer}>
        {item.rank <= 3 ? (
          <View style={[styles.medal, { backgroundColor: item.rank === 1 ? '#FFD700' : item.rank === 2 ? '#C0C0C0' : '#CD7F32' }]}>
            <CustomText style={styles.medalText} fontSize={14} fontWeight="bold" color="#FFFFFF">
              {item.rank}
            </CustomText>
          </View>
        ) : (
          <CustomText style={[styles.rankNumber, { color: colors.text }]} fontSize={16} fontWeight="bold">
            {item.rank}
          </CustomText>
        )}
      </View>

      <View style={styles.leaderboardUser}>
        <View style={[styles.userAvatar, { backgroundColor: colors.primary }]}>
          <CustomText style={styles.avatarText} fontSize={12} fontWeight="bold" color="#FFFFFF">
            {item.user.name.charAt(0).toUpperCase()}
          </CustomText>
          {item.user.isVerified && (
            <Icon name={ICONS.VERIFIED} size={10} color="#4CAF50" style={styles.verifiedBadge} />
          )}
        </View>
        <View style={styles.leaderboardUserInfo}>
          <CustomText style={[styles.leaderboardUserName, { color: colors.text }]} fontSize={14} fontWeight="600">
            {item.user.name}
          </CustomText>
          <CustomText style={[styles.leaderboardUserUsername, { color: colors.textSecondary }]} fontSize={12}>
            {item.user.username}
          </CustomText>
        </View>
      </View>

      <View style={styles.leaderboardScore}>
        <CustomText style={[styles.scoreNumber, { color: colors.text }]} fontSize={16} fontWeight="bold">
          {formatNumber(item.score)}
        </CustomText>
        <View style={styles.rankChange}>
          {item.change === 'up' && (
            <Icon name={ICONS.CHEVRON_UP} size={12} color="#4CAF50" />
          )}
          {item.change === 'down' && (
            <Icon name={ICONS.CHEVRON_DOWN} size={12} color="#F44336" />
          )}
          {item.changeValue !== 0 && (
            <CustomText style={[styles.changeValue, { color: item.change === 'up' ? '#4CAF50' : '#F44336' }]} fontSize={10}>
              {item.changeValue}
            </CustomText>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* User Stats Header */}
      <View style={[styles.statsHeader, { backgroundColor: colors.backgroundLight }]}>
        <View style={styles.levelProgress}>
          <CustomText style={[styles.levelText, { color: colors.text }]} fontSize={16} fontWeight="bold">
            Level {userStats.level}
          </CustomText>
          <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.primary,
                  width: `${((userStats.totalPoints - userStats.currentLevelPoints) / (userStats.nextLevelPoints - userStats.currentLevelPoints)) * 100}%`,
                }
              ]}
            />
          </View>
          <CustomText style={[styles.pointsText, { color: colors.textSecondary }]} fontSize={12}>
            {userStats.totalPoints}/{userStats.nextLevelPoints} XP
          </CustomText>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <CustomText style={[styles.statNumber, { color: colors.primary }]} fontSize={18} fontWeight="bold">
              {userStats.rank}
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={10}>
              Rank
            </CustomText>
          </View>
          <View style={styles.statItem}>
            <CustomText style={[styles.statNumber, { color: colors.primary }]} fontSize={18} fontWeight="bold">
              {userStats.unlockedAchievements}
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={10}>
              Achievements
            </CustomText>
          </View>
          <View style={styles.statItem}>
            <CustomText style={[styles.statNumber, { color: colors.primary }]} fontSize={18} fontWeight="bold">
              {userStats.currentStreak}
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={10}>
              Streak
            </CustomText>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
        {(['achievements', 'streaks', 'challenges', 'leaderboard'] as const).map(tab => (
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
              fontSize={12} fontWeight="600"
            >
              {tab === 'achievements' ? 'Achievements' :
               tab === 'streaks' ? 'Streaks' :
               tab === 'challenges' ? 'Challenges' : 'Leaderboard'}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {activeTab === 'achievements' && (
          <View style={styles.contentContainer}>
            <FlatList
              data={achievements}
              renderItem={renderAchievement}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContainer}
            />
          </View>
        )}

        {activeTab === 'streaks' && (
          <View style={styles.contentContainer}>
            <FlatList
              data={streaks}
              renderItem={renderStreak}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContainer}
            />
          </View>
        )}

        {activeTab === 'challenges' && (
          <View style={styles.contentContainer}>
            <FlatList
              data={challenges}
              renderItem={renderChallenge}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContainer}
            />
          </View>
        )}

        {activeTab === 'leaderboard' && (
          <View style={styles.contentContainer}>
            <View style={[styles.leaderboardHeader, { backgroundColor: colors.backgroundLight }]}>
              <CustomText style={[styles.leaderboardTitle, { color: colors.text }]} fontSize={16} fontWeight="bold">
                Top Creators
              </CustomText>
              <CustomText style={[styles.leaderboardSubtitle, { color: colors.textSecondary }]} fontSize={12}>
                Updated every hour
              </CustomText>
            </View>
            <FlatList
              data={leaderboard}
              renderItem={renderLeaderboardEntry}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContainer}
            />
          </View>
        )}
      </ScrollView>

      {/* Achievement Detail Modal */}
      <Modal
        visible={showAchievementModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAchievementModal(false)}
      >
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          {selectedAchievement && (
            <AchievementDetail
              achievement={selectedAchievement}
              onClose={() => setShowAchievementModal(false)}
            />
          )}
        </SafeAreaView>
      </Modal>

      {/* Rewards Modal */}
      <Modal
        visible={showRewardModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowRewardModal(false)}
      >
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={styles.rewardsContainer}>
            <View style={styles.rewardsHeader}>
              <TouchableOpacity onPress={() => setShowRewardModal(false)} style={styles.backButton}>
                <Icon name={ICONS.ARROW_LEFT} size={24} color={colors.text} />
              </TouchableOpacity>
              <CustomText style={[styles.rewardsTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
                Available Rewards
              </CustomText>
            </View>
            <FlatList
              data={rewards}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.rewardCard, { backgroundColor: colors.backgroundLight }]}
                  onPress={() => {
                    setSelectedReward(item);
                    onRewardClaim?.(item);
                  }}
                  disabled={item.claimed}
                >
                  <View style={styles.rewardHeader}>
                    <View style={[styles.rewardIcon, { backgroundColor: colors.primary + '20' }]}>
                      <Icon name={item.icon} size={24} color={colors.primary} />
                    </View>
                    <View style={styles.rewardInfo}>
                      <CustomText style={[styles.rewardTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
                        {item.title}
                      </CustomText>
                      <CustomText style={[styles.rewardDescription, { color: colors.textSecondary }]} fontSize={12}>
                        {item.description}
                      </CustomText>
                    </View>
                  </View>
                  <View style={styles.rewardActions}>
                    <CustomText style={[styles.rewardValue, { color: colors.primary }]} fontSize={12} fontWeight="600">
                      {item.type === 'points' ? `${item.value} pts` : item.type === 'badge' ? `${item.value} badge` : 'Feature'}
                    </CustomText>
                    {item.claimed ? (
                      <View style={styles.claimedBadge}>
                        <Icon name={ICONS.CHECK} size={12} color="#4CAF50" />
                        <CustomText style={styles.claimedText} fontSize={10} color="#4CAF50">
                          Claimed
                        </CustomText>
                      </View>
                    ) : (
                      <TouchableOpacity style={[styles.claimButton, { backgroundColor: colors.primary }]}>
                        <CustomText style={styles.claimButtonText} fontSize={12} fontWeight="600" color="#FFFFFF">
                          Claim
                        </CustomText>
                      </TouchableOpacity>
                    )}
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.rewardsList}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

// Achievement Detail Component
const AchievementDetail: React.FC<{
  achievement: Achievement;
  onClose: () => void;
}> = ({ achievement, onClose }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.achievementDetailContainer}>
      <View style={styles.achievementDetailHeader}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color={colors.text} />
        </TouchableOpacity>
        <CustomText style={[styles.achievementDetailTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
          Achievement Details
        </CustomText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.achievementDetailCard, { backgroundColor: colors.backgroundLight }]}>
          <View style={[
            styles.achievementDetailIcon,
            {
              backgroundColor: getRarityColor(achievement.rarity) + '20',
              borderColor: getRarityColor(achievement.rarity),
            }
          ]}>
            <Icon
              name={achievement.icon}
              size={48}
              color={getRarityColor(achievement.rarity)}
            />
          </View>

          <CustomText style={[styles.achievementDetailTitleText, { color: colors.text }]} fontSize={24} fontWeight="bold">
            {achievement.title}
          </CustomText>
          <CustomText style={[styles.achievementDetailDescription, { color: colors.textSecondary }]} fontSize={16}>
            {achievement.description}
          </CustomText>

          <View style={styles.achievementDetailMeta}>
            <View style={styles.metaItem}>
              <CustomText style={[styles.metaLabel, { color: colors.textSecondary }]} fontSize={12}>
                Points
              </CustomText>
              <CustomText style={[styles.metaValue, { color: colors.primary }]} fontSize={16} fontWeight="bold">
                {achievement.points}
              </CustomText>
            </View>
            <View style={styles.metaItem}>
              <CustomText style={[styles.metaLabel, { color: colors.textSecondary }]} fontSize={12}>
                Rarity
              </CustomText>
              <CustomText style={[styles.metaValue, { color: getRarityColor(achievement.rarity) }]} fontSize={16} fontWeight="bold">
                {achievement.rarity}
              </CustomText>
            </View>
            <View style={styles.metaItem}>
              <CustomText style={[styles.metaLabel, { color: colors.textSecondary }]} fontSize={12}>
                Category
              </CustomText>
              <CustomText style={[styles.metaValue, { color: colors.primary }]} fontSize={16} fontWeight="bold">
                {achievement.category}
              </CustomText>
            </View>
          </View>

          {achievement.unlocked && (
            <View style={styles.unlockedSection}>
              <Icon name={ICONS.CHECK_CIRCLE} size={24} color="#4CAF50" />
              <CustomText style={[styles.unlockedText, { color: colors.text }]} fontSize={14} fontWeight="600">
                Unlocked on {achievement.unlockedAt}
              </CustomText>
            </View>
          )}

          {!achievement.unlocked && (
            <View style={styles.progressSection}>
              <CustomText style={[styles.progressTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
                Progress
              </CustomText>
              <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: getRarityColor(achievement.rarity),
                      width: `${(achievement.progress / achievement.maxProgress) * 100}%`,
                    }
                  ]}
                />
              </View>
              <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={12}>
                {achievement.progress} / {achievement.maxProgress}
              </CustomText>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

// Helper function for rarity color
const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'common': return '#9E9E9E';
    case 'rare': return '#2196F3';
    case 'epic': return '#9C27B0';
    case 'legendary': return '#FF9800';
    default: return '#9E9E9E';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statsHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  levelProgress: {
    marginBottom: 16,
  },
  levelText: {
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  pointsText: {
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    marginBottom: 2,
  },
  statLabel: {
    fontWeight: '500',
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
  contentContainer: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
  },
  achievementCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  achievementHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginRight: 12,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    marginBottom: 4,
  },
  achievementDescription: {
    lineHeight: 16,
  },
  achievementMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  achievementPoints: {
    fontWeight: '600',
  },
  achievementRarity: {
    fontWeight: '500',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressText: {
    marginTop: 4,
    textAlign: 'right',
  },
  unlockedBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  unlockedText: {
    fontWeight: '600',
  },
  streakCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  streakInfo: {
    flex: 1,
  },
  streakTitle: {
    marginBottom: 4,
  },
  streakDescription: {
    lineHeight: 16,
  },
  multiplierBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  multiplierText: {
    fontWeight: 'bold',
  },
  activeStreakBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  activeStreakText: {
    fontWeight: '600',
  },
  challengeCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  challengeHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  challengeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginRight: 12,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    marginBottom: 4,
  },
  challengeDescription: {
    lineHeight: 16,
  },
  challengeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  challengePoints: {
    fontWeight: '600',
  },
  challengeDifficulty: {
    fontWeight: '500',
  },
  challengeProgress: {
    marginTop: 8,
  },
  challengeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  challengeTime: {
    fontWeight: '500',
  },
  challengeParticipants: {
    fontWeight: '500',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontWeight: '600',
  },
  leaderboardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  leaderboardTitle: {
    marginBottom: 4,
  },
  leaderboardSubtitle: {
    fontWeight: '500',
  },
  leaderboardEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  medal: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  medalText: {
    color: '#FFFFFF',
  },
  rankNumber: {
    fontWeight: 'bold',
  },
  leaderboardUser: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  leaderboardUserInfo: {
    flex: 1,
  },
  leaderboardUserName: {
    marginBottom: 2,
  },
  leaderboardUserUsername: {
    fontWeight: '500',
  },
  leaderboardScore: {
    alignItems: 'flex-end',
  },
  scoreNumber: {
    marginBottom: 4,
  },
  rankChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  changeValue: {
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
  },
  achievementDetailContainer: {
    flex: 1,
  },
  achievementDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 4,
  },
  achievementDetailTitle: {
    flex: 1,
    textAlign: 'center',
  },
  achievementDetailCard: {
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  achievementDetailIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    marginBottom: 16,
  },
  achievementDetailTitleText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  achievementDetailDescription: {
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 20,
  },
  achievementDetailMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    marginBottom: 4,
  },
  metaValue: {
    fontWeight: 'bold',
  },
  unlockedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unlockedText: {
    fontWeight: '600',
  },
  progressSection: {
    width: '100%',
    alignItems: 'center',
  },
  progressTitle: {
    marginBottom: 8,
  },
  rewardsContainer: {
    flex: 1,
  },
  rewardsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  rewardsTitle: {
    flex: 1,
    textAlign: 'center',
  },
  rewardsList: {
    padding: 16,
  },
  rewardCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  rewardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rewardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardTitle: {
    marginBottom: 4,
  },
  rewardDescription: {
    lineHeight: 16,
  },
  rewardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardValue: {
    fontWeight: '600',
  },
  claimedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  claimedText: {
    fontWeight: '600',
  },
  claimButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  claimButtonText: {
    fontWeight: '600',
  },
});

export default Gamification;