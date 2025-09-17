import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface Reward {
  id: string;
  name: string;
  description: string;
  type: 'badge' | 'title' | 'feature' | 'discount' | 'exclusive' | 'customization';
  category: 'achievement' | 'social' | 'content' | 'premium';
  cost: number;
  currency: 'points' | 'coins' | 'gems';
  icon: string;
  color: string;
  isLimited: boolean;
  stock?: number;
  requirements?: {
    type: 'level' | 'achievement' | 'streak' | 'points';
    value: number;
  };
  benefits: string[];
  popularity: number;
  isNew: boolean;
  isOwned: boolean;
  claimedAt?: string;
}

interface UserBalance {
  points: number;
  coins: number;
  gems: number;
}

interface Transaction {
  id: string;
  rewardId: string;
  rewardName: string;
  type: 'purchase' | 'redeem' | 'gift';
  cost: number;
  currency: 'points' | 'coins' | 'gems';
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

interface RewardsMarketplaceProps {
  userId: string;
  onRewardPurchase?: (reward: Reward) => void;
  onRewardRedeem?: (reward: Reward) => void;
}

export const RewardsMarketplace: React.FC<RewardsMarketplaceProps> = ({
  userId,
  onRewardPurchase,
  onRewardRedeem,
}) => {
  const { colors } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [userBalance, setUserBalance] = useState<UserBalance>({ points: 12850, coins: 250, gems: 5 });
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const categories = [
    { id: 'all', name: 'All', icon: ICONS.GRID },
    { id: 'achievement', name: 'Achievements', icon: ICONS.STAR },
    { id: 'social', name: 'Social', icon: ICONS.HEART },
    { id: 'content', name: 'Content', icon: ICONS.VIDEO_LIBRARY },
    { id: 'premium', name: 'Premium', icon: ICONS.DIAMOND },
  ];

  // Mock rewards data
  const mockRewards: Reward[] = [
    {
      id: '1',
      name: 'Golden Creator Badge',
      description: 'Exclusive golden badge for top creators',
      type: 'badge',
      category: 'achievement',
      cost: 5000,
      currency: 'points',
      icon: ICONS.STAR,
      color: '#FFD700',
      isLimited: true,
      stock: 50,
      requirements: { type: 'level', value: 20 },
      benefits: ['Visible on profile', 'Priority in search', 'Special border'],
      popularity: 95,
      isNew: false,
      isOwned: false,
    },
    {
      id: '2',
      name: 'Content Master Title',
      description: 'Special title for prolific creators',
      type: 'title',
      category: 'content',
      cost: 3000,
      currency: 'points',
      icon: ICONS.TITLE,
      color: '#9C27B0',
      isLimited: false,
      benefits: ['Display under username', 'Special mention in feed'],
      popularity: 78,
      isNew: true,
      isOwned: false,
    },
    {
      id: '3',
      name: 'Unlimited Uploads',
      description: 'Remove daily upload limits for 30 days',
      type: 'feature',
      category: 'premium',
      cost: 100,
      currency: 'coins',
      icon: ICONS.CLOUD_UPLOAD,
      color: '#4CAF50',
      isLimited: false,
      benefits: ['No upload limits', 'Higher quality encoding', 'Priority processing'],
      popularity: 88,
      isNew: false,
      isOwned: false,
    },
    {
      id: '4',
      name: 'Custom Profile Theme',
      description: 'Personalize your profile with custom themes',
      type: 'customization',
      category: 'social',
      cost: 1500,
      currency: 'points',
      icon: ICONS.PALETTE,
      color: '#2196F3',
      isLimited: true,
      stock: 100,
      benefits: ['Custom colors', 'Custom fonts', 'Profile layout options'],
      popularity: 65,
      isNew: true,
      isOwned: false,
    },
    {
      id: '5',
      name: 'Analytics Pro',
      description: 'Advanced analytics dashboard',
      type: 'feature',
      category: 'content',
      cost: 2000,
      currency: 'points',
      icon: ICONS.ANALYTICS,
      color: '#FF9800',
      isLimited: false,
      requirements: { type: 'level', value: 15 },
      benefits: ['Detailed stats', 'Audience insights', 'Revenue tracking'],
      popularity: 82,
      isNew: false,
      isOwned: true,
      claimedAt: '2024-01-10',
    },
    {
      id: '6',
      name: 'Exclusive Emoji Pack',
      description: 'Limited edition animated emojis',
      type: 'exclusive',
      category: 'social',
      cost: 10,
      currency: 'gems',
      icon: ICONS.EMOTION,
      color: '#E91E63',
      isLimited: true,
      stock: 25,
      benefits: ['20+ exclusive emojis', 'Animated effects', 'Premium reactions'],
      popularity: 91,
      isNew: true,
      isOwned: false,
    },
  ];

  useEffect(() => {
    loadRewardsData();
  }, []);

  const loadRewardsData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRewards(mockRewards);
      setTransactions([]);
      setLoading(false);
    }, 1500);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadRewardsData();
    setRefreshing(false);
  };

  const handlePurchase = (reward: Reward) => {
    const userCurrency = userBalance[reward.currency];

    if (userCurrency < reward.cost) {
      Alert.alert('Insufficient Balance', `You need ${reward.cost} ${reward.currency} to purchase this reward.`);
      return;
    }

    if (reward.requirements) {
      const userLevel = 15; // Mock user level
      if (reward.requirements.type === 'level' && userLevel < reward.requirements.value) {
        Alert.alert('Requirement Not Met', `You need to be level ${reward.requirements.value} to purchase this reward.`);
        return;
      }
    }

    Alert.alert(
      'Confirm Purchase',
      `Are you sure you want to purchase "${reward.name}" for ${reward.cost} ${reward.currency}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Purchase', onPress: () => confirmPurchase(reward) },
      ]
    );
  };

  const confirmPurchase = (reward: Reward) => {
    // Update user balance
    setUserBalance(prev => ({
      ...prev,
      [reward.currency]: prev[reward.currency] - reward.cost,
    }));

    // Mark reward as owned
    setRewards(prev =>
      prev.map(r =>
        r.id === reward.id
          ? { ...r, isOwned: true, claimedAt: new Date().toISOString() }
          : r
      )
    );

    // Add transaction
    const transaction: Transaction = {
      id: Date.now().toString(),
      rewardId: reward.id,
      rewardName: reward.name,
      type: 'purchase',
      cost: reward.cost,
      currency: reward.currency,
      timestamp: 'Just now',
      status: 'completed',
    };
    setTransactions(prev => [transaction, ...prev]);

    onRewardPurchase?.(reward);
    Alert.alert('Purchase Successful', `You have successfully purchased "${reward.name}"!`);
  };

  const filteredRewards = rewards.filter(reward => {
    if (activeCategory === 'all') return true;
    return reward.category === activeCategory;
  });

  const getCurrencyIcon = (currency: string) => {
    switch (currency) {
      case 'points': return ICONS.STAR;
      case 'coins': return ICONS.MONETIZE_ON;
      case 'gems': return ICONS.DIAMOND;
      default: return ICONS.STAR;
    }
  };

  const getCurrencyColor = (currency: string) => {
    switch (currency) {
      case 'points': return '#4CAF50';
      case 'coins': return '#FF9800';
      case 'gems': return '#9C27B0';
      default: return '#4CAF50';
    }
  };

  const renderBalanceCard = () => (
    <View style={[styles.balanceCard, { backgroundColor: colors.backgroundLight }]}>
      <CustomText style={[styles.balanceTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
        Your Balance
      </CustomText>
      <View style={styles.balanceGrid}>
        <View style={styles.balanceItem}>
          <Icon name={getCurrencyIcon('points')} size={20} color={getCurrencyColor('points')} />
          <CustomText style={[styles.balanceValue, { color: getCurrencyColor('points') }]} fontSize={18} fontWeight="bold">
            {userBalance.points.toLocaleString()}
          </CustomText>
          <CustomText style={[styles.balanceLabel, { color: colors.textSecondary }]} fontSize={12}>
            Points
          </CustomText>
        </View>
        <View style={styles.balanceItem}>
          <Icon name={getCurrencyIcon('coins')} size={20} color={getCurrencyColor('coins')} />
          <CustomText style={[styles.balanceValue, { color: getCurrencyColor('coins') }]} fontSize={18} fontWeight="bold">
            {userBalance.coins}
          </CustomText>
          <CustomText style={[styles.balanceLabel, { color: colors.textSecondary }]} fontSize={12}>
            Coins
          </CustomText>
        </View>
        <View style={styles.balanceItem}>
          <Icon name={getCurrencyIcon('gems')} size={20} color={getCurrencyColor('gems')} />
          <CustomText style={[styles.balanceValue, { color: getCurrencyColor('gems') }]} fontSize={18} fontWeight="bold">
            {userBalance.gems}
          </CustomText>
          <CustomText style={[styles.balanceLabel, { color: colors.textSecondary }]} fontSize={12}>
            Gems
          </CustomText>
        </View>
      </View>
    </View>
  );

  const renderCategory = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.categoryChip,
        {
          backgroundColor: activeCategory === item.id ? colors.primary : colors.backgroundLight,
        }
      ]}
      onPress={() => setActiveCategory(item.id)}
    >
      <Icon
        name={item.icon || 'storefront'}
        size={16}
        color={activeCategory === item.id ? '#FFFFFF' : colors.primary}
      />
      <CustomText
        style={[
          styles.categoryText,
          { color: activeCategory === item.id ? '#FFFFFF' : colors.primary }
        ]}
        fontSize={12} fontWeight="600"
      >
        {item.name}
      </CustomText>
    </TouchableOpacity>
  );

  const renderReward = ({ item }: { item: Reward }) => (
    <TouchableOpacity
      style={[
        styles.rewardCard,
        {
          backgroundColor: item.isOwned ? colors.primary + '10' : colors.backgroundLight,
          borderColor: item.isOwned ? colors.primary : 'transparent',
        }
      ]}
      onPress={() => item.isOwned ? null : handlePurchase(item)}
      disabled={item.isOwned}
      activeOpacity={0.8}
    >
      <View style={styles.rewardHeader}>
        <View style={[styles.rewardIcon, { backgroundColor: item.color + '20' }]}>
          <Icon name={item.icon} size={24} color={item.color} />
        </View>
        <View style={styles.rewardInfo}>
          <CustomText style={[styles.rewardName, { color: colors.text }]} fontSize={16} fontWeight="600">
            {item.name}
          </CustomText>
          <View style={styles.rewardMeta}>
            {item.isLimited && (
              <View style={[styles.limitedBadge, { backgroundColor: '#F44336' }]}>
                <CustomText style={styles.limitedText} fontSize={10} color="#FFFFFF">
                  Limited
                </CustomText>
              </View>
            )}
            {item.isNew && (
              <View style={[styles.newBadge, { backgroundColor: '#4CAF50' }]}>
                <CustomText style={styles.newText} fontSize={10} color="#FFFFFF">
                  New
                </CustomText>
              </View>
            )}
            {item.isOwned && (
              <View style={[styles.ownedBadge, { backgroundColor: colors.primary }]}>
                <CustomText style={styles.ownedText} fontSize={10} color="#FFFFFF">
                  Owned
                </CustomText>
              </View>
            )}
          </View>
        </View>
        <View style={styles.rewardPricing}>
          <View style={styles.priceContainer}>
            <Icon name={getCurrencyIcon(item.currency)} size={14} color={getCurrencyColor(item.currency)} />
            <CustomText style={[styles.price, { color: getCurrencyColor(item.currency) }]} fontSize={14} fontWeight="bold">
              {item.cost.toLocaleString()}
            </CustomText>
          </View>
          {item.isLimited && item.stock && (
            <CustomText style={[styles.stock, { color: colors.textSecondary }]} fontSize={10}>
              {item.stock} left
            </CustomText>
          )}
        </View>
      </View>

      <CustomText style={[styles.rewardDesc, { color: colors.textSecondary }]} fontSize={14} numberOfLines={2}>
        {item.description}
      </CustomText>

      {item.requirements && (
        <View style={styles.requirements}>
          <Icon name={ICONS.LOCK} size={12} color={colors.textSecondary} />
          <CustomText style={[styles.requirementText, { color: colors.textSecondary }]} fontSize={12}>
            Requires Level {item.requirements.value}
          </CustomText>
        </View>
      )}

      <View style={styles.benefits}>
        <CustomText style={[styles.benefitsTitle, { color: colors.text }]} fontSize={12} fontWeight="600">
          Benefits:
        </CustomText>
        {item.benefits.slice(0, 3).map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Icon name={ICONS.CHECK} size={10} color={colors.primary} />
            <CustomText style={[styles.benefitText, { color: colors.textSecondary }]} fontSize={11}>
              {benefit}
            </CustomText>
          </View>
        ))}
        {item.benefits.length > 3 && (
          <CustomText style={[styles.moreBenefits, { color: colors.textSecondary }]} fontSize={11}>
            +{item.benefits.length - 3} more
          </CustomText>
        )}
      </View>

      {!item.isOwned && (
        <TouchableOpacity
          style={[
            styles.purchaseButton,
            {
              backgroundColor: userBalance[item.currency] >= item.cost ? colors.primary : colors.border,
            }
          ]}
          onPress={() => handlePurchase(item)}
          disabled={userBalance[item.currency] < item.cost}
        >
          <CustomText
            style={[
              styles.purchaseText,
              { color: userBalance[item.currency] >= item.cost ? '#FFFFFF' : colors.textSecondary }
            ]}
            fontSize={14} fontWeight="600"
          >
            {userBalance[item.currency] >= item.cost ? 'Purchase' : 'Insufficient Balance'}
          </CustomText>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Rewards Marketplace
        </CustomText>
        <CustomText style={[styles.headerSubtitle, { color: colors.textSecondary }]} fontSize={12}>
          Spend your points on exclusive rewards
        </CustomText>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Balance Card */}
        {renderBalanceCard()}

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(renderCategory)}
          </ScrollView>
        </View>

        {/* Rewards Grid */}
        <View style={styles.rewardsContainer}>
          <FlatList
            data={filteredRewards}
            renderItem={renderReward}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name={ICONS.INBOX} size={48} color={colors.textSecondary} />
                <CustomText style={[styles.emptyText, { color: colors.textSecondary }]} fontSize={14}>
                  No rewards found in this category
                </CustomText>
              </View>
            }
          />
        </View>
      </ScrollView>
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
  balanceCard: {
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  balanceTitle: {
    marginBottom: 12,
  },
  balanceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceItem: {
    alignItems: 'center',
    flex: 1,
  },
  balanceValue: {
    marginTop: 4,
  },
  balanceLabel: {
    marginTop: 2,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    gap: 4,
  },
  categoryText: {
    fontWeight: '600',
  },
  rewardsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  rewardCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  rewardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  rewardName: {
    marginBottom: 4,
  },
  rewardMeta: {
    flexDirection: 'row',
    gap: 4,
  },
  limitedBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  limitedText: {
    fontWeight: 'bold',
  },
  newBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  newText: {
    fontWeight: 'bold',
  },
  ownedBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ownedText: {
    fontWeight: 'bold',
  },
  rewardPricing: {
    alignItems: 'flex-end',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  price: {},
  stock: {
    marginTop: 2,
  },
  rewardDesc: {
    marginBottom: 8,
    lineHeight: 18,
  },
  requirements: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  requirementText: {},
  benefits: {
    marginBottom: 12,
  },
  benefitsTitle: {
    marginBottom: 4,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  benefitText: {},
  moreBenefits: {
    marginTop: 2,
    fontStyle: 'italic',
  },
  purchaseButton: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  purchaseText: {
    fontWeight: '600',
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

export default RewardsMarketplace;