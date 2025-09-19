import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon/Icon';
import { ICONS } from '../../constants/icons';
import UserService from '../../services/user/UserService';
import { Transaction } from '../../types/user';
import { useNavigation } from '@react-navigation/native';
import { ProfileStackNavigationProp } from '../../@types/navigation';

interface TransactionHistoryProps {
  onRefresh?: () => void;
  refreshing?: boolean;
  limit?: number; // Add limit prop to control number of transactions shown
  demoMode?: boolean; // Add demoMode prop to show sample transactions
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ 
  onRefresh = () => {}, 
  refreshing = false,
  limit = 5, // Default to showing 5 transactions
  demoMode = false // Default to false
}) => {
  const navigation = useNavigation<ProfileStackNavigationProp>();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      // If in demo mode, show sample transactions
      if (demoMode) {
        const sampleTransactions: Transaction[] = [
          {
            id: '1',
            type: 'revenue',
            amount: 2500.00,
            description: 'Content Resale',
            date: '2023-06-15',
            category: 'Earnings'
          },
          {
            id: '2',
            type: 'expenditure',
            amount: 1200.50,
            description: 'Video Purchase',
            date: '2023-06-10',
            category: 'Content'
          },
          {
            id: '3',
            type: 'revenue',
            amount: 1800.75,
            description: 'Subscription Referral',
            date: '2023-06-05',
            category: 'Referral'
          },
          {
            id: '4',
            type: 'expenditure',
            amount: 800.25,
            description: 'Premium Content',
            date: '2023-06-01',
            category: 'Content'
          },
          {
            id: '5',
            type: 'revenue',
            amount: 3200.00,
            description: 'Monthly Earnings',
            date: '2023-05-30',
            category: 'Earnings'
          }
        ];
        setTransactions(limit ? sampleTransactions.slice(0, limit) : sampleTransactions);
        return;
      }

      const userService = UserService.getInstance();
      const transactionHistory = await userService.getTransactionHistory();
      // Apply limit if specified
      setTransactions(limit ? transactionHistory.slice(0, limit) : transactionHistory);
    } catch (error) {
      console.error('Error loading transactions:', error);
      // If no user is logged in, don't show transactions
      if (error instanceof Error && error.message === 'No user logged in') {
        setTransactions([]);
      }
    }
  };

  const handleRefresh = async () => {
    await loadTransactions();
    onRefresh();
  };

  const handleSeeAll = () => {
    // Navigate to full transaction history screen
    navigation.navigate('Main', { screen: 'ProfileStack', params: { screen: 'SpredWallet' } });
  };

  const formatAmount = (amount: number, type: 'expenditure' | 'revenue') => {
    const prefix = type === 'expenditure' ? '-₦' : '+₦';
    return `${prefix}${amount.toLocaleString('en-NG')}`;
  };

  const getAmountColor = (type: 'expenditure' | 'revenue') => {
    return type === 'expenditure' ? '#F44336' : '#4CAF50';
  };

  const getIcon = (type: 'expenditure' | 'revenue') => {
    return type === 'expenditure' ? ICONS.TRENDING_DOWN : ICONS.TRENDING_UP;
  };

  const getIconColor = (type: 'expenditure' | 'revenue') => {
    return type === 'expenditure' ? '#F44336' : '#4CAF50';
  };

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionLeft}>
        <View style={[styles.iconContainer, { backgroundColor: `${getIconColor(item.type)}20` }]}>
          <Icon 
            name={getIcon(item.type)} 
            size={20} 
            color={getIconColor(item.type)} 
          />
        </View>
        <View style={styles.transactionInfo}>
          <CustomText style={styles.transactionDescription} fontSize={14} fontWeight="500">
            {item.description}
          </CustomText>
          <CustomText style={styles.transactionCategory} fontSize={12}>
            {item.category} • {item.date}
          </CustomText>
        </View>
      </View>
      <CustomText 
        style={[styles.transactionAmount, { color: getAmountColor(item.type) }]} 
        fontSize={14} 
        fontWeight="600"
      >
        {formatAmount(item.amount, item.type)}
      </CustomText>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CustomText style={styles.title} fontSize={16} fontWeight="600">
          Transaction History
        </CustomText>
        <TouchableOpacity onPress={handleSeeAll}>
          <CustomText style={styles.seeAll} fontSize={14} color="#F45303">
            See All
          </CustomText>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#F45303']}
            tintColor="#F45303"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <CustomText style={styles.emptyText} fontSize={14}>
              No transactions yet
            </CustomText>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    color: '#999',
  },
});

export default TransactionHistory;