import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CacheService from './CacheService';
import environmentService from '../config/environment';

// Simple mutex implementation without external dependency
class Mutex {
  private locked = false;
  private waiting: (() => void)[] = [];

  async acquire(): Promise<() => void> {
    return new Promise((resolve) => {
      if (!this.locked) {
        this.locked = true;
        resolve(() => this.release());
      } else {
        this.waiting.push(() => {
          this.locked = true;
          resolve(() => this.release());
        });
      }
    });
  }

  release(): void {
    this.locked = false;
    if (this.waiting.length > 0) {
      const next = this.waiting.shift();
      next?.();
    }
  }

  async waitForUnlock(): Promise<void> {
    if (!this.locked) return;
    return new Promise((resolve) => {
      this.waiting.push(resolve);
    });
  }

  isLocked(): boolean {
    return this.locked;
  }
}

interface OfflineQueueItem {
  id: string;
  type: 'mutation' | 'query';
  endpoint: string;
  method: string;
  data?: any;
  timestamp: number;
  retryCount: number;
  maxRetries: number;
}

interface OfflineState {
  isOnline: boolean;
  lastOnlineTime: number | null;
  pendingMutations: number;
  syncInProgress: boolean;
}

class OfflineService {
  private static instance: OfflineService;
  private isOnline: boolean = true;
  private netInfoUnsubscribe: (() => void) | null = null;
  private syncMutex = new Mutex();
  private offlineQueue: OfflineQueueItem[] = [];
  private listeners: Set<(state: OfflineState) => void> = new Set();
  private cacheService = CacheService.getInstance();

  // Configuration
  private readonly MAX_QUEUE_SIZE = 100;
  private readonly MAX_RETRY_ATTEMPTS = 3;
  private readonly SYNC_INTERVAL = 30000; // 30 seconds
  private readonly QUEUE_STORAGE_KEY = 'offline_queue';
  private readonly OFFLINE_STATE_KEY = 'offline_state';

  private constructor() {
    this.initialize();
  }

  static getInstance(): OfflineService {
    if (!OfflineService.instance) {
      OfflineService.instance = new OfflineService();
    }
    return OfflineService.instance;
  }

  private async initialize() {
    // Load persisted offline queue
    await this.loadOfflineQueue();

    // Setup network monitoring
    this.setupNetworkMonitoring();

    // Start periodic sync
    this.startPeriodicSync();

    // Load offline state
    await this.loadOfflineState();
  }

  private setupNetworkMonitoring() {
    this.netInfoUnsubscribe = NetInfo.addEventListener(this.handleNetworkChange);
    NetInfo.fetch().then(this.handleNetworkChange);
  }

  private handleNetworkChange = (state: NetInfoState) => {
    const wasOnline = this.isOnline;
    this.isOnline = state.isConnected ?? false;

    if (environmentService.appConfig.debugMode) {
      console.log('🌐 Network status changed:', {
        isConnected: state.isConnected,
        type: state.type,
        isInternetReachable: state.isInternetReachable,
      });
    }

    // Notify listeners
    this.notifyListeners();

    // If we just came back online, trigger sync
    if (!wasOnline && this.isOnline) {
      this.syncOfflineQueue();
    }
  };

  private startPeriodicSync() {
    setInterval(() => {
      if (this.isOnline && this.offlineQueue.length > 0) {
        this.syncOfflineQueue();
      }
    }, this.SYNC_INTERVAL);
  }

  // Queue management
  async addToQueue(
    endpoint: string,
    method: string,
    data?: any,
    type: 'mutation' | 'query' = 'mutation'
  ): Promise<string> {
    const queueItem: OfflineQueueItem = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      endpoint,
      method,
      data,
      timestamp: Date.now(),
      retryCount: 0,
      maxRetries: this.MAX_RETRY_ATTEMPTS,
    };

    // Check queue size limit
    if (this.offlineQueue.length >= this.MAX_QUEUE_SIZE) {
      // Remove oldest item
      this.offlineQueue.shift();
    }

    this.offlineQueue.push(queueItem);
    await this.persistOfflineQueue();

    if (environmentService.appConfig.debugMode) {
      console.log('📋 Added to offline queue:', queueItem);
    }

    this.notifyListeners();
    return queueItem.id;
  }

  async removeFromQueue(itemId: string): Promise<void> {
    this.offlineQueue = this.offlineQueue.filter(item => item.id !== itemId);
    await this.persistOfflineQueue();
    this.notifyListeners();
  }

  async retryQueueItem(itemId: string): Promise<void> {
    const item = this.offlineQueue.find(item => item.id === itemId);
    if (item && item.retryCount < item.maxRetries) {
      item.retryCount++;
      await this.persistOfflineQueue();
      this.notifyListeners();
    }
  }

  // Synchronization
  async syncOfflineQueue(): Promise<void> {
    if (!this.isOnline || this.offlineQueue.length === 0) {
      return;
    }

    const release = await this.syncMutex.acquire();

    try {
      const itemsToSync = [...this.offlineQueue];

      for (const item of itemsToSync) {
        try {
          await this.syncQueueItem(item);
          await this.removeFromQueue(item.id);

          if (environmentService.appConfig.debugMode) {
            console.log('✅ Synced offline item:', item.id);
          }
        } catch (error) {
          if (environmentService.appConfig.debugMode) {
            console.error('❌ Failed to sync item:', item.id, error);
          }

          // Increment retry count
          await this.retryQueueItem(item.id);

          // Remove if max retries exceeded
          if (item.retryCount >= item.maxRetries) {
            await this.removeFromQueue(item.id);
          }
        }
      }
    } finally {
      release();
    }
  }

  private async syncQueueItem(item: OfflineQueueItem): Promise<void> {
    // This would integrate with your API service
    // For now, we'll simulate the sync
    const token = await AsyncStorage.getItem('userToken');

    const response = await fetch(`${environmentService.apiConfig.baseUrl}${item.endpoint}`, {
      method: item.method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        'mobileAppByPassIVAndKey': environmentService.apiConfig.headers.mobileAppByPassIVAndKey,
        'username': environmentService.apiConfig.headers.username,
        'password': environmentService.apiConfig.headers.password,
      },
      body: item.data ? JSON.stringify(item.data) : undefined,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  }

  // State management
  getOfflineState(): OfflineState {
    return {
      isOnline: this.isOnline,
      lastOnlineTime: this.getLastOnlineTime(),
      pendingMutations: this.offlineQueue.length,
      syncInProgress: this.syncMutex.isLocked(),
    };
  }

  private getLastOnlineTime(): number | null {
    // This would be stored and retrieved from AsyncStorage
    return null; // TODO: Implement last online time tracking
  }

  // Cache management for offline viewing
  async prepareOfflineCache(): Promise<void> {
    if (!this.isOnline) return;

    try {
      // Cache essential data for offline viewing
      const essentialData = [
        'categories',
        'user_profile',
        'favorites',
        'watch_history',
      ];

      for (const key of essentialData) {
        // Mark data as offline-ready
        const data = this.cacheService.get(key);
        if (data) {
          await this.cacheService.set(`offline_${key}`, data, 24 * 60 * 60 * 1000); // 24 hours
        }
      }

      if (environmentService.appConfig.debugMode) {
        console.log('📦 Prepared offline cache');
      }
    } catch (error) {
      console.error('Failed to prepare offline cache:', error);
    }
  }

  getOfflineData(key: string): any {
    return this.cacheService.get(`offline_${key}`);
  }

  // Persistence
  private async persistOfflineQueue(): Promise<void> {
    try {
      await AsyncStorage.setItem(this.QUEUE_STORAGE_KEY, JSON.stringify(this.offlineQueue));
    } catch (error) {
      console.error('Failed to persist offline queue:', error);
    }
  }

  private async loadOfflineQueue(): Promise<void> {
    try {
      const queueData = await AsyncStorage.getItem(this.QUEUE_STORAGE_KEY);
      if (queueData) {
        this.offlineQueue = JSON.parse(queueData);
      }
    } catch (error) {
      console.error('Failed to load offline queue:', error);
      this.offlineQueue = [];
    }
  }

  private async loadOfflineState(): Promise<void> {
    try {
      const stateData = await AsyncStorage.getItem(this.OFFLINE_STATE_KEY);
      if (stateData) {
        const state = JSON.parse(stateData);
        // Restore relevant state
      }
    } catch (error) {
      console.error('Failed to load offline state:', error);
    }
  }

  // Event listeners
  addListener(callback: (state: OfflineState) => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifyListeners(): void {
    const state = this.getOfflineState();
    this.listeners.forEach(callback => callback(state));
  }

  // Cleanup
  destroy(): void {
    if (this.netInfoUnsubscribe) {
      this.netInfoUnsubscribe();
    }
    this.listeners.clear();
  }

  // Utility methods
  isNetworkAvailable(): boolean {
    return this.isOnline;
  }

  getQueueLength(): number {
    return this.offlineQueue.length;
  }

  getQueueItems(): OfflineQueueItem[] {
    return [...this.offlineQueue];
  }

  clearQueue(): Promise<void> {
    this.offlineQueue = [];
    return this.persistOfflineQueue();
  }
}

export default OfflineService;
export type { OfflineQueueItem, OfflineState };