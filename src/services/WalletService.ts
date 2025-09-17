import AsyncStorage from '@react-native-async-storage/async-storage';

interface Transaction {
  id: string;
  type: 'credit' | 'debit' | 'transfer';
  amount: number;
  description: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  recipient?: string;
}

interface WalletData {
  balance: number;
  spredTokens: number;
  transactions: Transaction[];
}

class WalletService {
  private static instance: WalletService;

  static getInstance(): WalletService {
    if (!WalletService.instance) {
      WalletService.instance = new WalletService();
    }
    return WalletService.instance;
  }

  async getWalletData(): Promise<WalletData> {
    try {
      const stored = await AsyncStorage.getItem('wallet_data');
      return stored ? JSON.parse(stored) : { balance: 0, spredTokens: 0, transactions: [] };
    } catch (error) {
      return { balance: 0, spredTokens: 0, transactions: [] };
    }
  }

  async addFunds(amount: number): Promise<boolean> {
    try {
      const wallet = await this.getWalletData();
      wallet.balance += amount;
      
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'credit',
        amount,
        description: 'Account funding',
        timestamp: new Date(),
        status: 'completed',
      };
      
      wallet.transactions.unshift(transaction);
      await this.saveWalletData(wallet);
      return true;
    } catch (error) {
      return false;
    }
  }

  async transferSpredTokens(recipient: string, amount: number): Promise<boolean> {
    try {
      const wallet = await this.getWalletData();
      if (wallet.spredTokens < amount) return false;
      
      wallet.spredTokens -= amount;
      
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'transfer',
        amount,
        description: `Transfer to ${recipient}`,
        timestamp: new Date(),
        status: 'completed',
        recipient,
      };
      
      wallet.transactions.unshift(transaction);
      await this.saveWalletData(wallet);
      return true;
    } catch (error) {
      return false;
    }
  }

  async convertToSpredTokens(amount: number): Promise<boolean> {
    try {
      const wallet = await this.getWalletData();
      if (wallet.balance < amount) return false;
      
      wallet.balance -= amount;
      wallet.spredTokens += amount * 10; // 1 NGN = 10 Spred tokens
      
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'debit',
        amount,
        description: `Converted ₦${amount} to ${amount * 10} Spred tokens`,
        timestamp: new Date(),
        status: 'completed',
      };
      
      wallet.transactions.unshift(transaction);
      await this.saveWalletData(wallet);
      return true;
    } catch (error) {
      return false;
    }
  }

  private async saveWalletData(wallet: WalletData): Promise<void> {
    await AsyncStorage.setItem('wallet_data', JSON.stringify(wallet));
  }
}

export default WalletService;