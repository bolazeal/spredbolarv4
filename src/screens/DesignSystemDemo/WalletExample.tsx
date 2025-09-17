import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { DesignSystemProvider } from '../../theme/design-system/context/DesignSystemContext';
import {
  DesignText,
  DesignButton,
  DesignCard,
  DesignBadge,
  DesignProgress,
} from '../../theme/design-system/components';
import { spacing, color } from '../../theme/design-system/utils';

const WalletExample: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'balance' | 'send' | 'receive' | 'history'>('balance');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  const balance = 1250.75;
  const monthlySpending = 450;
  const monthlyLimit = 1000;

  const handleSend = () => {
    if (!amount || !recipient) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    Alert.alert('Success', `Sent $${amount} to ${recipient}`);
    setAmount('');
    setRecipient('');
  };

  const transactions = [
    { id: 1, type: 'receive', amount: 50.00, description: 'From John Doe', date: '2 hours ago' },
    { id: 2, type: 'send', amount: 25.50, description: 'To Jane Smith', date: '1 day ago' },
    { id: 3, type: 'receive', amount: 100.00, description: 'Payment received', date: '2 days ago' },
    { id: 4, type: 'send', amount: 15.00, description: 'Subscription', date: '3 days ago' },
  ];

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        {/* Header with Balance */}
        <DesignCard style={styles.balanceCard}>
          <DesignText variant="body" style={styles.balanceLabel}>
            Total Balance
          </DesignText>
          <DesignText variant="heading-1" style={styles.balanceAmount}>
            ${balance.toFixed(2)}
          </DesignText>
          <DesignBadge variant="success" style={styles.balanceBadge}>
            +5.2% this month
          </DesignBadge>

          {/* Monthly Spending */}
          <View style={styles.spendingContainer}>
            <View style={styles.spendingHeader}>
              <DesignText variant="body">Monthly Spending</DesignText>
              <DesignText variant="caption">${monthlySpending} / ${monthlyLimit}</DesignText>
            </View>
            <DesignProgress
              value={(monthlySpending / monthlyLimit) * 100}
              showLabel
              color={color.semantic.success}
              style={styles.spendingProgress}
            />
          </View>
        </DesignCard>

        {/* Action Tabs */}
        <View style={styles.tabContainer}>
          {[
            { key: 'balance', label: 'Balance', icon: '💰' },
            { key: 'send', label: 'Send', icon: '⬆️' },
            { key: 'receive', label: 'Receive', icon: '⬇️' },
            { key: 'history', label: 'History', icon: '📊' },
          ].map((tab) => (
            <DesignButton
              key={tab.key}
              variant={selectedTab === tab.key ? 'primary' : 'ghost'}
              size="sm"
              onPress={() => setSelectedTab(tab.key as any)}
              style={styles.tabButton}
            >
              {tab.icon} {tab.label}
            </DesignButton>
          ))}
        </View>

        {/* Tab Content */}
        {selectedTab === 'send' && (
          <DesignCard style={styles.tabCard}>
            <DesignText variant="heading-3" style={styles.tabTitle}>
              Send Money
            </DesignText>
            <View style={styles.formContainer}>
              <DesignText variant="label">Amount</DesignText>
              <DesignText variant="body" style={styles.input}>
                ${amount || '0.00'}
              </DesignText>

              <DesignText variant="label" style={styles.inputLabel}>
                Recipient
              </DesignText>
              <DesignText variant="body" style={styles.input}>
                {recipient || 'Enter username or email'}
              </DesignText>

              <View style={styles.quickAmounts}>
                {[10, 25, 50, 100].map((amt) => (
                  <DesignButton
                    key={amt}
                    variant="outline"
                    size="sm"
                    onPress={() => setAmount(amt.toString())}
                    style={styles.quickAmountButton}
                  >
                    ${amt}
                  </DesignButton>
                ))}
              </View>

              <DesignButton
                variant="primary"
                onPress={handleSend}
                style={styles.sendButton}
              >
                Send Money
              </DesignButton>
            </View>
          </DesignCard>
        )}

        {selectedTab === 'receive' && (
          <DesignCard style={styles.tabCard}>
            <DesignText variant="heading-3" style={styles.tabTitle}>
              Receive Money
            </DesignText>
            <View style={styles.receiveContainer}>
              <View style={styles.qrPlaceholder}>
                <DesignText variant="heading-2" style={styles.qrIcon}>
                  📱
                </DesignText>
                <DesignText variant="body">QR Code</DesignText>
              </View>
              <DesignText variant="body" style={styles.receiveAddress}>
                spred:user:sarahjohnson
              </DesignText>
              <DesignButton variant="outline" style={styles.copyButton}>
                📋 Copy Address
              </DesignButton>
            </View>
          </DesignCard>
        )}

        {selectedTab === 'history' && (
          <DesignCard style={styles.tabCard}>
            <DesignText variant="heading-3" style={styles.tabTitle}>
              Transaction History
            </DesignText>
            <View style={styles.transactionsList}>
              {transactions.map((transaction) => (
                <View key={transaction.id} style={styles.transactionItem}>
                  <View style={styles.transactionLeft}>
                    <View style={[
                      styles.transactionIcon,
                      { backgroundColor: transaction.type === 'receive' ? color.semantic.success : color.semantic.error }
                    ]}>
                      <DesignText variant="body" style={styles.transactionIconText}>
                        {transaction.type === 'receive' ? '⬇️' : '⬆️'}
                      </DesignText>
                    </View>
                    <View>
                      <DesignText variant="body">{transaction.description}</DesignText>
                      <DesignText variant="caption" style={styles.transactionDate}>
                        {transaction.date}
                      </DesignText>
                    </View>
                  </View>
                  <DesignText variant="body" style={[
                    styles.transactionAmount,
                    { color: transaction.type === 'receive' ? color.semantic.success : color.semantic.error }
                  ]}>
                    {transaction.type === 'receive' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </DesignText>
                </View>
              ))}
            </View>
          </DesignCard>
        )}

        {/* Quick Actions */}
        <DesignCard style={styles.actionsCard}>
          <DesignText variant="heading-3" style={styles.actionsTitle}>
            Quick Actions
          </DesignText>
          <View style={styles.quickActions}>
            <DesignButton variant="outline" style={styles.quickActionButton}>
              💳 Add Funds
            </DesignButton>
            <DesignButton variant="outline" style={styles.quickActionButton}>
              🏧 Withdraw
            </DesignButton>
            <DesignButton variant="outline" style={styles.quickActionButton}>
              📤 Request
            </DesignButton>
            <DesignButton variant="outline" style={styles.quickActionButton}>
              🎁 Gift
            </DesignButton>
          </View>
        </DesignCard>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              15
            </DesignText>
            <DesignText variant="caption">This Month</DesignText>
          </DesignCard>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              $2.4K
            </DesignText>
            <DesignText variant="caption">Total Sent</DesignText>
          </DesignCard>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              98%
            </DesignText>
            <DesignText variant="caption">Success Rate</DesignText>
          </DesignCard>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </DesignSystemProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background.primary,
  },
  balanceCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
    alignItems: 'center',
  },
  balanceLabel: {
    color: color.text.secondary,
    marginBottom: spacing.get('sm'),
  },
  balanceAmount: {
    marginBottom: spacing.get('sm'),
  },
  balanceBadge: {
    marginBottom: spacing.get('lg'),
  },
  spendingContainer: {
    width: '100%',
  },
  spendingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.get('sm'),
  },
  spendingProgress: {
    height: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.get('lg'),
    marginBottom: spacing.get('md'),
    backgroundColor: color.background.secondary,
    borderRadius: 12,
    padding: spacing.get('xs'),
  },
  tabButton: {
    flex: 1,
  },
  tabCard: {
    marginHorizontal: spacing.get('lg'),
    marginBottom: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  tabTitle: {
    marginBottom: spacing.get('lg'),
  },
  formContainer: {
    gap: spacing.get('md'),
  },
  input: {
    padding: spacing.get('md'),
    backgroundColor: color.background.secondary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.border.default,
  },
  inputLabel: {
    marginTop: spacing.get('md'),
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    flexWrap: 'wrap',
  },
  quickAmountButton: {
    minWidth: 70,
  },
  sendButton: {
    marginTop: spacing.get('lg'),
  },
  receiveContainer: {
    alignItems: 'center',
    gap: spacing.get('lg'),
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: color.background.secondary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrIcon: {
    fontSize: 48,
    marginBottom: spacing.get('sm'),
  },
  receiveAddress: {
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  copyButton: {
    minWidth: 150,
  },
  transactionsList: {
    gap: spacing.get('md'),
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.get('sm'),
    borderBottomWidth: 1,
    borderBottomColor: color.border.default,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.get('md'),
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionIconText: {
    fontSize: 16,
  },
  transactionDate: {
    color: color.text.tertiary,
  },
  transactionAmount: {
    fontWeight: 'bold',
  },
  actionsCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  actionsTitle: {
    marginBottom: spacing.get('lg'),
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    flexWrap: 'wrap',
  },
  quickActionButton: {
    flex: 1,
    minWidth: 100,
  },
  statsContainer: {
    flexDirection: 'row',
    margin: spacing.get('lg'),
    gap: spacing.get('md'),
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.get('md'),
  },
  statNumber: {
    marginBottom: spacing.get('xs'),
  },
  bottomSpacing: {
    height: spacing.get('xl'),
  },
});

export default WalletExample;