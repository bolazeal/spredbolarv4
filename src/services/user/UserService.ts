import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, WatchHistoryItem, FavoriteItem, Subscription, FinancialStats, Transaction } from '../../types/user';

class UserService {
  private static instance: UserService;
  private currentUser: User | null = null;

  static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  // Profile Management
  async getCurrentUser(): Promise<User | null> {
    if (this.currentUser) return this.currentUser;
    
    try {
      const userData = await AsyncStorage.getItem('currentUser');
      if (userData) {
        this.currentUser = JSON.parse(userData);
        return this.currentUser;
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
    return null;
  }

  async updateProfile(updates: Partial<User>): Promise<User> {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('No user logged in');

    const updatedUser = { ...user, ...updates };
    await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUser));
    this.currentUser = updatedUser;
    return updatedUser;
  }

  async updateAvatar(avatarUri: string): Promise<void> {
    await this.updateProfile({ avatar: avatarUri });
  }

  // Financial Management
  async getFinancialStats(): Promise<FinancialStats> {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('No user logged in');
    
    return user.financialStats || {
      totalExpenditure: 0,
      totalRevenue: 0,
      walletBalance: 0,
      tokenBalance: 0
    };
  }

  async updateFinancialStats(updates: Partial<FinancialStats>): Promise<void> {
    const financialStats = await this.getFinancialStats();
    const updatedFinancialStats = { ...financialStats, ...updates, lastTransactionDate: new Date().toISOString() };
    await this.updateProfile({ financialStats: updatedFinancialStats });
  }

  async addExpenditure(amount: number, description: string, category: string): Promise<void> {
    // Validate amount
    if (amount <= 0) {
      throw new Error('Expenditure amount must be greater than zero');
    }
    
    const financialStats = await this.getFinancialStats();
    const updatedFinancialStats = {
      ...financialStats,
      totalExpenditure: financialStats.totalExpenditure + amount,
      walletBalance: Math.max(0, financialStats.walletBalance - amount) // Ensure balance doesn't go negative
    };
    
    // Add transaction to history
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'expenditure',
      amount,
      description,
      date: new Date().toISOString().split('T')[0],
      category
    };
    
    const user = await this.getCurrentUser();
    if (user) {
      const transactionHistory = user.transactionHistory || [];
      const updatedTransactionHistory = [transaction, ...transactionHistory].slice(0, 50); // Keep last 50 transactions
      await this.updateProfile({ 
        financialStats: updatedFinancialStats,
        transactionHistory: updatedTransactionHistory
      });
    }
  }

  async addRevenue(amount: number, description: string, category: string): Promise<void> {
    // Validate amount
    if (amount <= 0) {
      throw new Error('Revenue amount must be greater than zero');
    }
    
    const financialStats = await this.getFinancialStats();
    const updatedFinancialStats = {
      ...financialStats,
      totalRevenue: financialStats.totalRevenue + amount,
      walletBalance: financialStats.walletBalance + amount
    };
    
    // Add transaction to history
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'revenue',
      amount,
      description,
      date: new Date().toISOString().split('T')[0],
      category
    };
    
    const user = await this.getCurrentUser();
    if (user) {
      const transactionHistory = user.transactionHistory || [];
      const updatedTransactionHistory = [transaction, ...transactionHistory].slice(0, 50); // Keep last 50 transactions
      await this.updateProfile({ 
        financialStats: updatedFinancialStats,
        transactionHistory: updatedTransactionHistory
      });
    }
  }

  async getTransactionHistory(): Promise<Transaction[]> {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('No user logged in');
    
    return user.transactionHistory || [];
  }

  // Watch History
  async getWatchHistory(): Promise<WatchHistoryItem[]> {
    try {
      const history = await AsyncStorage.getItem('watchHistory');
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Error loading watch history:', error);
      return [];
    }
  }

  async addToWatchHistory(item: Omit<WatchHistoryItem, 'id' | 'watchedAt'>): Promise<void> {
    const history = await this.getWatchHistory();
    const newItem: WatchHistoryItem = {
      ...item,
      id: Date.now().toString(),
      watchedAt: new Date().toISOString(),
    };

    // Remove existing entry for same video
    const filteredHistory = history.filter(h => h.videoId !== item.videoId);
    const updatedHistory = [newItem, ...filteredHistory].slice(0, 100); // Keep last 100

    await AsyncStorage.setItem('watchHistory', JSON.stringify(updatedHistory));
  }

  async clearWatchHistory(): Promise<void> {
    await AsyncStorage.removeItem('watchHistory');
  }

  // Favorites
  async getFavorites(): Promise<FavoriteItem[]> {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error loading favorites:', error);
      return [];
    }
  }

  async addToFavorites(item: Omit<FavoriteItem, 'id' | 'addedAt'>): Promise<void> {
    const favorites = await this.getFavorites();
    
    // Check if already in favorites
    if (favorites.some(f => f.videoId === item.videoId)) return;

    const newItem: FavoriteItem = {
      ...item,
      id: Date.now().toString(),
      addedAt: new Date().toISOString(),
    };

    const updatedFavorites = [newItem, ...favorites];
    await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  }

  async removeFromFavorites(videoId: string): Promise<void> {
    const favorites = await this.getFavorites();
    const updatedFavorites = favorites.filter(f => f.videoId !== videoId);
    await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  }

  async isFavorite(videoId: string): Promise<boolean> {
    const favorites = await this.getFavorites();
    return favorites.some(f => f.videoId === videoId);
  }

  // Subscription Management
  async getSubscription(): Promise<Subscription | null> {
    const user = await this.getCurrentUser();
    return user?.subscription || null;
  }

  async updateSubscription(subscription: Subscription): Promise<void> {
    await this.updateProfile({ subscription });
  }

  async cancelSubscription(): Promise<void> {
    const subscription = await this.getSubscription();
    if (subscription) {
      await this.updateSubscription({
        ...subscription,
        status: 'cancelled',
        autoRenew: false,
      });
    }
  }
}

export default UserService;