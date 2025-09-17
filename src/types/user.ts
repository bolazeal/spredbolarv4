export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  bio?: string;
  joinDate: string;
  subscription: Subscription;
  preferences: UserPreferences;
  stats: UserStats;
  // Financial information
  financialStats: FinancialStats;
  transactionHistory: Transaction[];
}

export interface Subscription {
  type: 'free' | 'premium' | 'pro';
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate?: string;
  autoRenew: boolean;
  features: string[];
}

export interface UserPreferences {
  language: string;
  videoQuality: 'auto' | '480p' | '720p' | '1080p' | '4K';
  autoplay: boolean;
  notifications: {
    newContent: boolean;
    recommendations: boolean;
    subscriptions: boolean;
  };
  privacy: {
    profileVisible: boolean;
    watchHistoryVisible: boolean;
  };
}

export interface UserStats {
  totalWatchTime: number;
  videosWatched: number;
  favoriteGenres: string[];
  streakDays: number;
}

export interface FinancialStats {
  /** Total amount spent on the platform */
  totalExpenditure: number;
  /** Total revenue generated (from reselling content) */
  totalRevenue: number;
  /** Current wallet balance */
  walletBalance: number;
  /** Current token balance */
  tokenBalance: number;
  /** Date of last transaction */
  lastTransactionDate?: string;
}

export interface Transaction {
  id: string;
  type: 'expenditure' | 'revenue';
  amount: number;
  description: string;
  date: string;
  category: string;
}

export interface WatchHistoryItem {
  id: string;
  videoId: string;
  title: string;
  thumbnail: string;
  watchedAt: string;
  progress: number;
  duration: number;
  completed: boolean;
}

export interface FavoriteItem {
  id: string;
  videoId: string;
  title: string;
  thumbnail: string;
  addedAt: string;
  type: 'movie' | 'series' | 'short';
}