import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  Animated,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'content' | 'social' | 'engagement' | 'milestone';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedAt?: string;
  reward: {
    type: 'points' | 'badge' | 'feature' | 'title';
    value: number | string;
  };
}

interface UserStats {
  level: number;
  experience: number;
  experienceToNext: number;
  totalPoints: number;
  dailyStreak: number;
  weeklyStreak: number;
  monthlyStreak: number;
  achievements: Achievement[];
  activeChallenges: Challenge[];
  badges: Badge[];
  titles: Title[];
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  category: 'views' | 'likes' | 'comments' | 'shares' | 'uploads' | 'social';
  target: number;
  current: number;
  reward: number;
  timeRemaining: string;
  completed: boolean;
  claimed: boolean;
}

interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  earnedAt: string;
}

interface Title {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  userAvatar?: string;
  points: number;
  level: number;
  isCurrentUser: boolean;
  change: 'up' | 'down' | 'same';
}

interface GamificationSystemProps {
  userId: string;
  onAchievementUnlock?: (achievement: Achievement) => void;
  onLevelUp?: (newLevel: number) => void;
  onChallengeComplete?: (challenge: Challenge) => void;
}

export const GamificationSystem: React.FC<GamificationSystemProps> = ({
  userId,
  onAchievementUnlock,
  onLevelUp,
  onChallengeComplete,
}) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'achievements' | 'challenges' | 'leaderboard'>('dashboard');
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Mock user stats
  const mockUserStats: UserStats = {
    level: 15,
    experience: 2450,
    experienceToNext: 3000,
    totalPoints: 12850,
    dailyStreak: 7,
    weeklyStreak: 3,
    monthlyStreak: 1,
    achievements: [
      {
        id: '1',
        title: 'First Steps',
        description: 'Upload your first video',
        icon: ICONS.PLAY_CIRCLE,
        category: 'content',
        rarity: 'common',
        progress: 1,
        maxProgress: 1,
        unlocked: true,
        unlockedAt: '2024-01-15',
        reward: { type: 'points', value: 100 },
      },
      {
        id: '2',
        title: 'Social Butterfly',
        description: 'Get 100 likes on your content',
        icon: ICONS.HEART,
        category: 'social',
        rarity: 'rare',
        progress: 87,
        maxProgress: 100,
        unlocked: false,
        reward: { type: 'points', value: 500 },
      },
      {
        id: '3',
        title: 'Content Creator',
        description: 'Upload 50 videos',
        icon: ICONS.VIDEO_LIBRARY,
        category: 'content',
        rarity: 'epic',
        progress: 32,
        maxProgress: 50,
        unlocked: false,
        reward: { type: 'badge', value: 'Creator' },
      },
    ],
    activeChallenges: [
      {
        id: 'daily1',
        title: 'Daily Viewer',
        description: 'Watch 10 videos today',
        type: 'daily',
        category: 'views',
        target: 10,
        current: 7,
        reward: 50,
        timeRemaining: '14h 23m',
        completed: false,
        claimed: false,
      },
      {
        id: 'weekly1',
        title: 'Weekly Social',
        description: 'Engage with 25 posts this week',
        type: 'weekly',
        category: 'social',
        target: 25,
        current: 18,
        reward: 200,
        timeRemaining: '3d 14h',
        completed: false,
        claimed: false,
      },
    ],
    badges: [
      {
        id: 'badge1',
        name: 'Rising Star',
        icon: ICONS.STAR,
        color: '#FFD700',
        description: 'Reach level 10',
        earnedAt: '2024-01-10',
      },
    ],
    titles: [
      {
        id: 'title1',
        name: 'Content Pioneer',
        color: '#4CAF50',
        icon: ICONS.ROCKET_LAUNCH,
        description: 'First 100 users',
        unlocked: true,
      },
    ],
  };

  // Mock leaderboard data
  const mockLeaderboard: LeaderboardEntry[] = [
    {
      rank: 1,
      userId: 'user1',
      userName: 'Genevieve Nnaji',
      points: 25680,
      level: 25,
      isCurrentUser: false,
      change: 'same',
    },
    {
      rank: 2,
      userId: 'user2',
      userName: 'Burna Boy',
      points: 23450,
      level: 23,
      isCurrentUser: false,
      change: 'up',
    },
    {
      rank: 3,
      userId: 'user3',
      userName: 'Kunle Remi',
      points: 19820,
      level: 21,
      isCurrentUser: false,
      change: 'down',
    },
    {
      rank: 15,
      userId: 'current-user',
      userName: 'You',
      points: 12850,
      level: 15,
      isCurrentUser: true,
      change: 'up',
    },
  ];

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUserStats(mockUserStats);
      setLeaderboard(mockLeaderboard);
      setLoading(false);
    }, 1500);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadUserData();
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

  const getCategoryColor = (category: Achievement['category']) => {
    switch (category) {
      case 'content': return '#4CAF50';
      case 'social': return '#2196F3';
      case 'engagement': return '#FF9800';
      case 'milestone': return '#9C27B0';
      default: return '#9E9E9E';
    }
  };

  const renderDashboard = () => (
    <ScrollView style={styles.dashboardContainer} showsVerticalScrollIndicator={false}>
      {/* Level Progress */}
      <View style={[styles.card, { backgroundColor: colors.backgroundLight }]}>
        <View style={styles.levelHeader}>
          <View style={styles.levelInfo}>
            <CustomText style={[styles.levelText, { color: colors.text }]} fontSize={32} fontWeight="bold">
              Level {userStats?.level}
            </CustomText>
            <CustomText style={[styles.levelSubtitle, { color: colors.textSecondary }]} fontSize={14}>
              Content Creator
            </CustomText>
          </View>
          <View style={[styles.levelBadge, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.levelBadgeText} fontSize={18} fontWeight="bold" color="#FFFFFF">
              {userStats?.level}
            </CustomText>
          </View>
        </View>

        <View style={styles.expContainer}>
          <View style={[styles.expBar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.expProgress,
                {
                  backgroundColor: colors.primary,
                  width: `${((userStats?.experience || 0) / (userStats?.experienceToNext || 1)) * 100}%`,
                }
              ]}
            />
          </View>
          <CustomText style={[styles.expText, { color: colors.textSecondary }]} fontSize={12}>
            {userStats?.experience} / {userStats?.experienceToNext} XP
          </CustomText>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <CustomText style={[styles.statValue, { color: colors.primary }]} fontSize={20} fontWeight="bold">
              {userStats?.totalPoints}
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
              Total Points
            </CustomText>
          </View>
          <View style={styles.statItem}>
            <CustomText style={[styles.statValue, { color: colors.primary }]} fontSize={20} fontWeight="bold">
              {userStats?.dailyStreak}d
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
              Daily Streak
            </CustomText>
          </View>
          <View style={styles.statItem}>
            <CustomText style={[styles.statValue, { color: colors.primary }]} fontSize={20} fontWeight="bold">
              {userStats?.achievements.filter(a => a.unlocked).length}
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
              Achievements
            </CustomText>
          </View>
        </View>
      </View>

      {/* Active Challenges */}
      <View style={styles.section}>
        <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={18} fontWeight="600">
          Active Challenges
        </CustomText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {userStats?.activeChallenges.map(challenge => (
            <View
              key={challenge.id}
              style={[
                styles.challengeCard,
                { backgroundColor: colors.backgroundLight }
              ]}
            >
              <View style={styles.challengeHeader}>
                <CustomText style={[styles.challengeTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
                  {challenge.title}
                </CustomText>
                <CustomText style={[styles.challengeReward, { color: colors.primary }]} fontSize={12}>
                  +{challenge.reward} pts
                </CustomText>
              </View>
              <CustomText style={[styles.challengeDesc, { color: colors.textSecondary }]} fontSize={12}>
                {challenge.description}
              </CustomText>
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: colors.primary,
                        width: `${(challenge.current / challenge.target) * 100}%`,
                      }
                    ]}
                  />
                </View>
                <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={10}>
                  {challenge.current}/{challenge.target}
                </CustomText>
              </View>
              <CustomText style={[styles.timeRemaining, { color: colors.textSecondary }]} fontSize={10}>
                {challenge.timeRemaining}
              </CustomText>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Recent Achievements */}
      <View style={styles.section}>
        <CustomText style={[styles.sectionTitle, { color: colors.text }]} fontSize={18} fontWeight="600">
          Recent Achievements
        </CustomText>
        {userStats?.achievements.filter(a => a.unlocked).slice(0, 3).map(achievement => (
          <View
            key={achievement.id}
            style={[
              styles.achievementCard,
              { backgroundColor: colors.backgroundLight }
            ]}
          >
            <View style={[styles.achievementIcon, { backgroundColor: getCategoryColor(achievement.category) + '20' }]}>
              <Icon name={achievement.icon} size={24} color={getCategoryColor(achievement.category)} />
            </View>
            <View style={styles.achievementContent}>
              <CustomText style={[styles.achievementTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
                {achievement.title}
              </CustomText>
              <CustomText style={[styles.achievementDesc, { color: colors.textSecondary }]} fontSize={12}>
                {achievement.description}
              </CustomText>
            </View>
            <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(achievement.rarity) }]}>
              <CustomText style={styles.rarityText} fontSize={10} color="#FFFFFF">
                {achievement.rarity.toUpperCase()}
              </CustomText>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderAchievements = () => (
    <FlatList
      data={userStats?.achievements}
      renderItem={({ item }) => (
        <View style={[styles.achievementItem, { backgroundColor: colors.backgroundLight }]}>
          <View style={[styles.achievementIcon, { backgroundColor: item.unlocked ? getCategoryColor(item.category) + '20' : colors.border }]}>
            <Icon
              name={item.icon}
              size={24}
              color={item.unlocked ? getCategoryColor(item.category) : colors.textSecondary}
            />
          </View>
          <View style={styles.achievementContent}>
            <CustomText style={[styles.achievementTitle, { color: item.unlocked ? colors.text : colors.textSecondary }]} fontSize={14} fontWeight="600">
              {item.title}
            </CustomText>
            <CustomText style={[styles.achievementDesc, { color: colors.textSecondary }]} fontSize={12}>
              {item.description}
            </CustomText>
            {!item.unlocked && (
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: getCategoryColor(item.category),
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
          </View>
          <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(item.rarity) }]}>
            <CustomText style={styles.rarityText} fontSize={10} color="#FFFFFF">
              {item.rarity.toUpperCase()}
            </CustomText>
          </View>
        </View>
      )}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
        />
      }
    />
  );

  const renderChallenges = () => (
    <FlatList
      data={userStats?.activeChallenges}
      renderItem={({ item }) => (
        <View style={[styles.challengeItem, { backgroundColor: colors.backgroundLight }]}>
          <View style={styles.challengeHeader}>
            <CustomText style={[styles.challengeTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              {item.title}
            </CustomText>
            <View style={[styles.challengeTypeBadge, { backgroundColor: colors.primary + '20' }]}>
              <CustomText style={[styles.challengeTypeText, { color: colors.primary }]} fontSize={10}>
                {item.type.toUpperCase()}
              </CustomText>
            </View>
          </View>
          <CustomText style={[styles.challengeDesc, { color: colors.textSecondary }]} fontSize={14}>
            {item.description}
          </CustomText>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: item.completed ? '#4CAF50' : colors.primary,
                    width: `${(item.current / item.target) * 100}%`,
                  }
                ]}
              />
            </View>
            <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={12}>
              {item.current}/{item.target}
            </CustomText>
          </View>
          <View style={styles.challengeFooter}>
            <CustomText style={[styles.timeRemaining, { color: colors.textSecondary }]} fontSize={12}>
              {item.timeRemaining}
            </CustomText>
            <CustomText style={[styles.challengeReward, { color: colors.primary }]} fontSize={14} fontWeight="600">
              Reward: {item.reward} pts
            </CustomText>
          </View>
        </View>
      )}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
        />
      }
    />
  );

  const renderLeaderboard = () => (
    <FlatList
      data={leaderboard}
      renderItem={({ item }) => (
        <View style={[
          styles.leaderboardItem,
          {
            backgroundColor: item.isCurrentUser ? colors.primary + '20' : colors.backgroundLight,
            borderColor: item.isCurrentUser ? colors.primary : 'transparent',
          }
        ]}>
          <View style={styles.rankContainer}>
            <CustomText style={[
              styles.rankText,
              { color: item.rank <= 3 ? colors.primary : colors.text }
            ]} fontSize={16} fontWeight="bold">
              #{item.rank}
            </CustomText>
            {item.change === 'up' && (
              <Icon name={ICONS.CHEVRON_UP} size={12} color="#4CAF50" />
            )}
            {item.change === 'down' && (
              <Icon name={ICONS.CHEVRON_DOWN} size={12} color="#F44336" />
            )}
          </View>
          <View style={[styles.leaderboardAvatar, { backgroundColor: colors.primary }]}>
            <CustomText style={styles.avatarText} fontSize={14} fontWeight="bold">
              {item.userName.charAt(0).toUpperCase()}
            </CustomText>
          </View>
          <View style={styles.leaderboardUserInfo}>
            <CustomText style={[styles.leaderboardName, { color: colors.text }]} fontSize={14} fontWeight="600">
              {item.userName}
            </CustomText>
            <CustomText style={[styles.leaderboardLevel, { color: colors.textSecondary }]} fontSize={12}>
              Level {item.level}
            </CustomText>
          </View>
          <View style={styles.leaderboardPoints}>
            <CustomText style={[styles.pointsText, { color: colors.primary }]} fontSize={16} fontWeight="bold">
              {item.points.toLocaleString()}
            </CustomText>
            <CustomText style={[styles.pointsLabel, { color: colors.textSecondary }]} fontSize={10}>
              points
            </CustomText>
          </View>
        </View>
      )}
      keyExtractor={item => item.userId}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
        />
      }
    />
  );

  if (loading || !userStats) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Gamification
        </CustomText>
        <CustomText style={[styles.headerSubtitle, { color: colors.textSecondary }]} fontSize={12}>
          Level up and earn rewards!
        </CustomText>
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.background }]}>
        {(['dashboard', 'achievements', 'challenges', 'leaderboard'] as const).map(tab => (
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
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'achievements' && renderAchievements()}
        {activeTab === 'challenges' && renderChallenges()}
        {activeTab === 'leaderboard' && renderLeaderboard()}
      </View>
    </View>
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    marginBottom: 4,
  },
  headerSubtitle: {
    textAlign: 'center',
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
  content: {
    flex: 1,
  },
  dashboardContainer: {
    flex: 1,
    padding: 16,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  levelInfo: {
    flex: 1,
  },
  levelText: {},
  levelSubtitle: {
    marginTop: 4,
  },
  levelBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadgeText: {},
  expContainer: {
    marginBottom: 16,
  },
  expBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  expProgress: {
    height: '100%',
    borderRadius: 4,
  },
  expText: {
    textAlign: 'right',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {},
  statLabel: {
    marginTop: 4,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  challengeCard: {
    width: 200,
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  challengeTitle: {
    flex: 1,
    marginRight: 8,
  },
  challengeReward: {},
  challengeDesc: {
    marginBottom: 8,
  },
  progressContainer: {
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    textAlign: 'right',
  },
  timeRemaining: {
    textAlign: 'right',
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    marginBottom: 2,
  },
  achievementDesc: {},
  rarityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  rarityText: {
    fontWeight: 'bold',
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  challengeItem: {
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  challengeTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  challengeTypeText: {
    fontWeight: 'bold',
  },
  challengeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  rankContainer: {
    alignItems: 'center',
    width: 50,
  },
  rankText: {},
  leaderboardAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
  },
  leaderboardUserInfo: {
    flex: 1,
  },
  leaderboardName: {
    marginBottom: 2,
  },
  leaderboardLevel: {},
  leaderboardPoints: {
    alignItems: 'flex-end',
  },
  pointsText: {},
  pointsLabel: {},
});

export default GamificationSystem;