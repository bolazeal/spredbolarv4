import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import WalletService from '../../services/WalletService';

const Wallet = ({ navigation }: any) => {
  const [walletData, setWalletData] = useState<any>(null);
  const [showFundModal, setShowFundModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [fundAmount, setFundAmount] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    const data = await WalletService.getInstance().getWalletData();
    setWalletData(data);
  };

  const handleAddFunds = async () => {
    const amount = parseFloat(fundAmount);
    if (amount > 0) {
      const success = await WalletService.getInstance().addFunds(amount);
      if (success) {
        Alert.alert('Success', 'Funds added successfully');
        loadWalletData();
        setShowFundModal(false);
        setFundAmount('');
      }
    }
  };

  const handleTransfer = async () => {
    const amount = parseFloat(transferAmount);
    if (amount > 0 && recipient.trim()) {
      const success = await WalletService.getInstance().transferSpredTokens(recipient, amount);
      if (success) {
        Alert.alert('Success', 'Spred tokens transferred successfully');
        loadWalletData();
        setShowTransferModal(false);
        setTransferAmount('');
        setRecipient('');
      } else {
        Alert.alert('Error', 'Insufficient Spred tokens');
      }
    }
  };

  const handleConvertTokens = async () => {
    Alert.alert(
      'Convert to Spred Tokens',
      'Convert ₦10 to 100 Spred tokens?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Convert',
          onPress: async () => {
            const success = await WalletService.getInstance().convertToSpredTokens(10);
            if (success) {
              Alert.alert('Success', 'Converted to Spred tokens');
              loadWalletData();
            } else {
              Alert.alert('Error', 'Insufficient balance');
            }
          },
        },
      ]
    );
  };

  if (!walletData) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Loading wallet...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Spred Wallet</Text>
        <TouchableOpacity onPress={loadWalletData}>
          <Icon name={ICONS.REFRESH} size={24} color="#F45303" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Account Balance</Text>
          <Text style={styles.balanceAmount}>₦{walletData.balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</Text>
          
          <View style={styles.tokenSection}>
            <Icon name={ICONS.STARS} size={20} color="#FFD700" />
            <Text style={styles.tokenAmount}>{walletData.spredTokens} Spred Tokens</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Icon name={ICONS.SHOPPING_CART} size={20} color="#F45303" />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Purchases</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.SHARE} size={20} color="#4CAF50" />
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Sales</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name={ICONS.TRENDING_UP} size={20} color="#FFD700" />
            <Text style={styles.statValue}>₦2,400</Text>
            <Text style={styles.statLabel}>Earned</Text>
          </View>
        </View>

        <View style={styles.paymentMethods}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>
          <TouchableOpacity style={styles.paymentOption}>
            <Icon name={ICONS.PHONE_ANDROID} size={24} color="#F45303" />
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentTitle}>Mobile Money</Text>
              <Text style={styles.paymentDesc}>MTN, Airtel, 9mobile</Text>
            </View>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.paymentOption}>
            <Icon name={ICONS.ACCOUNT_BALANCE} size={24} color="#F45303" />
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentTitle}>Bank Transfer</Text>
              <Text style={styles.paymentDesc}>All Nigerian banks</Text>
            </View>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.paymentOption}>
            <Icon name={ICONS.CREDIT_CARD} size={24} color="#F45303" />
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentTitle}>Debit Card</Text>
              <Text style={styles.paymentDesc}>Visa, Mastercard, Verve</Text>
            </View>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => setShowFundModal(true)}>
            <Icon name={ICONS.PLUS} size={20} color="#fff" />
            <Text style={styles.actionText}>Add Funds</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={() => setShowTransferModal(true)}>
            <Icon name={ICONS.SEND} size={20} color="#fff" />
            <Text style={styles.actionText}>Transfer Tokens</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleConvertTokens}>
            <Icon name={ICONS.SWAP_HORIZ} size={20} color="#fff" />
            <Text style={styles.actionText}>Convert Tokens</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {walletData.transactions.map((transaction: any) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionDesc}>{transaction.description}</Text>
                <Text style={styles.transactionDate}>
                  {new Date(transaction.timestamp).toLocaleDateString()}
                </Text>
              </View>
              <Text style={[
                styles.transactionAmount,
                { color: transaction.type === 'credit' ? '#4CAF50' : '#F45303' }
              ]}>
                {transaction.type === 'credit' ? '+' : '-'}₦{transaction.amount}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Fund Modal */}
      <Modal visible={showFundModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Funds</Text>
            <TextInput
              style={styles.input}
              placeholder="Amount (₦)"
              placeholderTextColor="#999"
              value={fundAmount}
              onChangeText={setFundAmount}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowFundModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleAddFunds}>
                <Text style={styles.confirmText}>Add Funds</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Transfer Modal */}
      <Modal visible={showTransferModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Transfer Spred Tokens</Text>
            <TextInput
              style={styles.input}
              placeholder="Recipient username"
              placeholderTextColor="#999"
              value={recipient}
              onChangeText={setRecipient}
            />
            <TextInput
              style={styles.input}
              placeholder="Amount (tokens)"
              placeholderTextColor="#999"
              value={transferAmount}
              onChangeText={setTransferAmount}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowTransferModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleTransfer}>
                <Text style={styles.confirmText}>Transfer</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  balanceCard: {
    backgroundColor: '#2a2a2a',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  tokenSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tokenAmount: {
    fontSize: 14,
    color: '#FFD700',
    marginLeft: 8,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    padding: 12,
    borderRadius: 12,
    marginHorizontal: 4,
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
  },
  transactionsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDesc: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#2a2a2a',
    padding: 24,
    borderRadius: 16,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#343333',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: '#555',
    alignItems: 'center',
  },
  confirmButton: {
    flex: 1,
    padding: 12,
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: '#F45303',
    alignItems: 'center',
  },
  cancelText: {
    color: '#fff',
    fontWeight: '600',
  },
  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },
  loadingText: {
    fontSize: 16,
    color: '#ccc',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  paymentMethods: {
    marginBottom: 24,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  paymentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  paymentDesc: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});

export default Wallet;