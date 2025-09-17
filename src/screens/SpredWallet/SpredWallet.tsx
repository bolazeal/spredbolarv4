import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  ScrollView,
  View,
  StatusBar,
  Alert,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme';
import { CustomText } from '../../components/CustomText/CustomText';
import UserService from '../../services/user/UserService';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { FinancialStats } from '../../types/user';

const SpredWallet = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [financialStats, setFinancialStats] = useState<FinancialStats>({
    walletBalance: 0,
    totalRevenue: 0,
    totalExpenditure: 0,
    tokenBalance: 0
  });
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get financial stats from UserService
      const userService = UserService.getInstance();
      const user = await userService.getCurrentUser();
      
      // Check if user is logged in
      if (!user) {
        // Enable demo mode with sample data
        setIsDemoMode(true);
        setFinancialStats({
          walletBalance: 15000.75,
          totalRevenue: 8500.50,
          totalExpenditure: 3200.25,
          tokenBalance: 1250,
          lastTransactionDate: new Date().toISOString()
        });
        setIsLoading(false);
        return;
      }
      
      const stats = await userService.getFinancialStats();
      setFinancialStats(stats);
    } catch (err: any) {
      setError('Failed to load wallet data: ' + (err.message || 'Unknown error'));
      console.error('Wallet loading error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWalletData();
    setRefreshing(false);
  };

  const handleDeposit = () => {
    if (isDemoMode) {
      Alert.alert(
        'Demo Mode', 
        'This is a demo of the Spred Wallet. In a real account, you would be able to deposit funds here.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    try {
      navigation.navigate('Deposit' as never);
    } catch (err) {
      Alert.alert('Navigation Error', 'Could not navigate to Deposit screen');
    }
  };

  const handleFeaturePress = (feature: string) => {
    if (isDemoMode) {
      Alert.alert(
        'Demo Mode', 
        `This is a demo of the ${feature} feature. In a real account, you would be able to use this feature.`,
        [{ text: 'OK' }]
      );
      return;
    }
    
    Alert.alert('Coming Soon', `${feature} feature will be available soon!`);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <StatusBar barStyle="light-content" backgroundColor="#343333" />
        <ActivityIndicator size="large" color="#F45303" />
        <CustomText style={[styles.loadingText, { color: colors.text }]} fontSize={16}>
          Loading wallet...
        </CustomText>
      </View>
    );
  }

  if (error && !isDemoMode) {
    return (
      <View style={[styles.container, styles.centered]}>
        <StatusBar barStyle="light-content" backgroundColor="#343333" />
        <CustomText style={[styles.errorText, { color: colors.error }]} fontSize={16}>
          {error}
        </CustomText>
        <TouchableOpacity style={styles.retryButton} onPress={loadWalletData}>
          <CustomText style={styles.retryButtonText} fontSize={14}>
            Retry
          </CustomText>
        </TouchableOpacity>
        {error && !error.includes('log in') && (
          <TouchableOpacity 
            style={[styles.retryButton, { backgroundColor: '#555', marginTop: 10 }]} 
            onPress={() => navigation.navigate('Account' as never)}
          >
            <CustomText style={styles.retryButtonText} fontSize={14}>
              Go to Account
            </CustomText>
          </TouchableOpacity>
        )}
      </View>
    );
  }
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      
      {/* Demo Mode Banner */}
      {isDemoMode && (
        <View style={styles.demoBanner}>
          <CustomText style={styles.demoBannerText} fontSize={14} fontWeight="600">
            DEMO MODE - This is a preview of wallet features
          </CustomText>
        </View>
      )}
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#F45303']}
            tintColor="#F45303"
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <CustomText style={styles.backButtonText} fontSize={18}>←</CustomText>
          </TouchableOpacity>
          <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="600">
            Spred Wallet
          </CustomText>
          <View style={styles.headerSpacer} />
        </View>

        {/* Wallet Details Section */}
        <View style={styles.sectionHeader}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="700">
            WALLET DETAILS
          </CustomText>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <CustomText style={styles.balanceLabel} fontSize={16} fontWeight="600">
            Available Balance
          </CustomText>
          <View style={styles.divider} />
          <CustomText style={styles.balanceAmount} fontSize={24} fontWeight="bold">
            ₦{financialStats.walletBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </CustomText>
        </View>

        {/* Financial Overview */}
        <View style={styles.financialOverview}>
          <View style={styles.financialCard}>
            <View style={styles.financialCardHeader}>
              <Icon name={ICONS.TRENDING_UP} size={20} color="#4CAF50" />
              <CustomText style={styles.financialCardTitle} fontSize={14} fontWeight="600">
                Revenue
              </CustomText>
            </View>
            <CustomText style={styles.financialCardAmount} fontSize={18} fontWeight="bold">
              ₦{financialStats.totalRevenue.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </CustomText>
            <CustomText style={styles.financialCardSubtitle} fontSize={12}>
              Total earned from reselling
            </CustomText>
          </View>

          <View style={styles.financialCard}>
            <View style={styles.financialCardHeader}>
              <Icon name={ICONS.TRENDING_DOWN} size={20} color="#F44336" />
              <CustomText style={styles.financialCardTitle} fontSize={14} fontWeight="600">
                Expenditure
              </CustomText>
            </View>
            <CustomText style={styles.financialCardAmount} fontSize={18} fontWeight="bold">
              ₦{financialStats.totalExpenditure.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </CustomText>
            <CustomText style={styles.financialCardSubtitle} fontSize={12}>
              Total spent on content
            </CustomText>
          </View>
        </View>

        {/* Token Balance */}
        <View style={styles.tokenContainer}>
          <View style={styles.tokenCard}>
            <View style={styles.tokenHeader}>
              <Icon name={ICONS.STARS} size={20} color="#FFC107" />
              <CustomText style={styles.tokenTitle} fontSize={14} fontWeight="600">
                Spred Tokens
              </CustomText>
            </View>
            <CustomText style={styles.tokenAmount} fontSize={18} fontWeight="bold">
              {financialStats.tokenBalance.toLocaleString('en-NG')}
            </CustomText>
            <CustomText style={styles.tokenSubtitle} fontSize={12}>
              1 Token = ₦0.10
            </CustomText>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleDeposit}>
            <CustomText style={styles.primaryButtonText} fontSize={16} fontWeight="600">
              💰 Deposit
            </CustomText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => handleFeaturePress('Spred Coin')}
          >
            <CustomText style={[styles.secondaryButtonText, { color: colors.text }]} fontSize={16} fontWeight="600">
              🪙 Spred Coin
            </CustomText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => handleFeaturePress('Spred Token')}
          >
            <CustomText style={[styles.secondaryButtonText, { color: colors.text }]} fontSize={16} fontWeight="600">
              🎯 Spred Token
            </CustomText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => handleFeaturePress('Spred Gift Card')}
          >
            <CustomText style={[styles.secondaryButtonText, { color: colors.text }]} fontSize={16} fontWeight="600">
              🎁 Spred Gift Card
            </CustomText>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.cardBackground }]}>
            <CustomText style={[styles.statValue, { color: colors.primary500 }]} fontSize={18} fontWeight="bold">
              12
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
              Transactions
            </CustomText>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.cardBackground }]}>
            <CustomText style={[styles.statValue, { color: colors.success }]} fontSize={18} fontWeight="bold">
              ₦5,000
            </CustomText>
            <CustomText style={[styles.statLabel, { color: colors.textSecondary }]} fontSize={12}>
              This Month
            </CustomText>
          </View>
        </View>

        {/* Transaction History - Simplified to avoid VirtualizedList nesting */}
        <View style={styles.sectionContainer}>
          <View style={styles.header}>
            <CustomText style={styles.title} fontSize={16} fontWeight="600">
              Transaction History
            </CustomText>
            <TouchableOpacity onPress={() => navigation.navigate('SpredWallet')}>
              <CustomText style={styles.seeAll} fontSize={14} color="#F45303">
                See All
              </CustomText>
            </TouchableOpacity>
          </View>

          {/* Sample transactions */}
          <View>
            {[
              { id: '1', type: 'revenue', amount: 2500.00, description: 'Content Resale', date: '2023-06-15', category: 'Earnings' },
              { id: '2', type: 'expenditure', amount: 1200.50, description: 'Video Purchase', date: '2023-06-10', category: 'Content' },
              { id: '3', type: 'revenue', amount: 1800.75, description: 'Subscription Referral', date: '2023-06-05', category: 'Referral' },
              { id: '4', type: 'expenditure', amount: 800.25, description: 'Premium Content', date: '2023-06-01', category: 'Content' },
              { id: '5', type: 'revenue', amount: 3200.00, description: 'Monthly Earnings', date: '2023-05-30', category: 'Earnings' },
            ].map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: `${transaction.type === 'revenue' ? '#4CAF50' : '#F44336'}20` }]}>
                    <Icon
                      name={transaction.type === 'revenue' ? ICONS.TRENDING_UP : ICONS.TRENDING_DOWN}
                      size={20}
                      color={transaction.type === 'revenue' ? '#4CAF50' : '#F44336'}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <CustomText style={styles.transactionDescription} fontSize={14} fontWeight="500">
                      {transaction.description}
                    </CustomText>
                    <CustomText style={styles.transactionCategory} fontSize={12}>
                      {transaction.category} • {transaction.date}
                    </CustomText>
                  </View>
                </View>
                <CustomText
                  style={[styles.transactionAmount, { color: transaction.type === 'revenue' ? '#4CAF50' : '#F44336' }]}
                  fontSize={14}
                  fontWeight="600"
                >
                  {transaction.type === 'revenue' ? '+' : '-'}₦{transaction.amount.toLocaleString('en-NG')}
                </CustomText>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  demoBanner: {
    backgroundColor: '#F45303',
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  demoBannerText: {
    color: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#343333',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
  },
  headerTitle: {
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  sectionHeader: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#343333',
  },
  sectionTitle: {
    color: '#FFFFFF',
  },
  balanceCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#444',
    marginBottom: 20,
  },
  balanceLabel: {
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: '#444',
    marginVertical: 12,
  },
  balanceAmount: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  financialOverview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 16,
  },
  financialCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#444',
  },
  financialCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  financialCardTitle: {
    color: '#FFFFFF',
  },
  financialCardAmount: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  financialCardSubtitle: {
    color: '#999',
  },
  tokenContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  tokenCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#444',
  },
  tokenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  tokenTitle: {
    color: '#FFFFFF',
  },
  tokenAmount: {
    color: '#FFC107',
    marginBottom: 4,
  },
  tokenSubtitle: {
    color: '#999',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#343333',
  },
  primaryButton: {
    backgroundColor: '#F45303',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginRight: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    borderWidth: 1,
    borderColor: '#444',
  },
  secondaryButtonText: {
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#343333',
  },
  statCard: {
    width: '48%',
    borderRadius: 12,
    padding: 16,
  },
  statValue: {
    textAlign: 'center',
  },
  statLabel: {
    textAlign: 'center',
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#FFFFFF',
  },
  seeAll: {
    // Color will be set via props
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    color: '#FFFFFF',
    marginBottom: 2,
  },
  transactionCategory: {
    color: '#999',
  },
  transactionAmount: {
    // Color will be set dynamically
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  errorText: {
    marginTop: 16,
  },
  retryButton: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#F45303',
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#FFFFFF',
  },
});

export default SpredWallet;