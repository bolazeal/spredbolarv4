import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

interface CacheEntry<T = any> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

interface CacheConfig {
  defaultTTL: number; // Time to live in milliseconds
  maxEntries: number; // Maximum number of entries
  storageKey: string;
}

class CacheService {
  private static instance: CacheService;
  private memoryCache = new Map<string, CacheEntry>();
  private config: CacheConfig;

  constructor() {
    this.config = {
      defaultTTL: 5 * 60 * 1000, // 5 minutes
      maxEntries: 100,
      storageKey: 'spred_cache',
    };
    this.initializeCache();
  }

  static getInstance(): CacheService {
    if (!CacheService.instance) {
      CacheService.instance = new CacheService();
    }
    return CacheService.instance;
  }

  private async initializeCache() {
    try {
      const cachedData = await AsyncStorage.getItem(this.config.storageKey);
      if (cachedData) {
        const parsed = JSON.parse(cachedData);
        // Restore valid entries to memory cache
        Object.entries(parsed).forEach(([key, entry]: [string, any]) => {
          if (entry.expiresAt > Date.now()) {
            this.memoryCache.set(key, entry);
          }
        });
      }
    } catch (error) {
      console.warn('Failed to initialize cache:', error);
    }
  }

  private async persistCache() {
    try {
      const cacheObject = Object.fromEntries(this.memoryCache);
      await AsyncStorage.setItem(this.config.storageKey, JSON.stringify(cacheObject));
    } catch (error) {
      console.warn('Failed to persist cache:', error);
    }
  }

  private cleanupExpiredEntries() {
    const now = Date.now();
    for (const [key, entry] of this.memoryCache.entries()) {
      if (entry.expiresAt <= now) {
        this.memoryCache.delete(key);
      }
    }
  }

  private enforceMaxEntries() {
    if (this.memoryCache.size > this.config.maxEntries) {
      // Remove oldest entries (simple LRU approximation)
      const entries = Array.from(this.memoryCache.entries());
      entries.sort((a, b) => a[1].timestamp - b[1].timestamp);

      const toRemove = entries.slice(0, this.memoryCache.size - this.config.maxEntries);
      toRemove.forEach(([key]) => this.memoryCache.delete(key));
    }
  }

  async set<T>(
    key: string,
    data: T,
    ttl: number = this.config.defaultTTL
  ): Promise<void> {
    const now = Date.now();
    const entry: CacheEntry<T> = {
      data,
      timestamp: now,
      expiresAt: now + ttl,
    };

    this.memoryCache.set(key, entry);
    this.enforceMaxEntries();
    await this.persistCache();
  }

  get<T>(key: string): T | null {
    this.cleanupExpiredEntries();

    const entry = this.memoryCache.get(key);
    if (!entry || entry.expiresAt <= Date.now()) {
      if (entry) {
        this.memoryCache.delete(key);
      }
      return null;
    }

    return entry.data as T;
  }

  has(key: string): boolean {
    this.cleanupExpiredEntries();
    return this.memoryCache.has(key);
  }

  delete(key: string): boolean {
    const deleted = this.memoryCache.delete(key);
    if (deleted) {
      this.persistCache();
    }
    return deleted;
  }

  clear(): void {
    this.memoryCache.clear();
    AsyncStorage.removeItem(this.config.storageKey);
  }

  clearExpired(): void {
    this.cleanupExpiredEntries();
  }

  getStats() {
    this.cleanupExpiredEntries();
    return {
      entries: this.memoryCache.size,
      maxEntries: this.config.maxEntries,
    };
  }

  // Specialized methods for different data types
  async setAPIResponse(endpoint: string, data: any, ttl?: number): Promise<void> {
    const key = `api_${endpoint}`;
    await this.set(key, data, ttl);
  }

  getAPIResponse(endpoint: string): any {
    const key = `api_${endpoint}`;
    return this.get(key);
  }

  async setImage(uri: string, data: any, ttl?: number): Promise<void> {
    const key = `image_${uri}`;
    await this.set(key, data, ttl);
  }

  getImage(uri: string): any {
    const key = `image_${uri}`;
    return this.get(key);
  }

  async setUserData(userId: string, data: any, ttl?: number): Promise<void> {
    const key = `user_${userId}`;
    await this.set(key, data, ttl);
  }

  getUserData(userId: string): any {
    const key = `user_${userId}`;
    return this.get(key);
  }

  // Cache with tags for bulk operations
  private tagIndex = new Map<string, Set<string>>();

  async setWithTags<T>(
    key: string,
    data: T,
    tags: string[] = [],
    ttl?: number
  ): Promise<void> {
    await this.set(key, data, ttl);

    // Update tag index
    tags.forEach(tag => {
      if (!this.tagIndex.has(tag)) {
        this.tagIndex.set(tag, new Set());
      }
      this.tagIndex.get(tag)!.add(key);
    });
  }

  invalidateByTag(tag: string): void {
    const keys = this.tagIndex.get(tag);
    if (keys) {
      keys.forEach(key => this.memoryCache.delete(key));
      this.persistCache();
    }
  }

  invalidateByTags(tags: string[]): void {
    tags.forEach(tag => this.invalidateByTag(tag));
  }

  // Cache warming for frequently accessed data
  async warmCache(keys: string[]): Promise<void> {
    const promises = keys.map(async (key) => {
      const entry = this.memoryCache.get(key);
      if (entry && entry.expiresAt > Date.now()) {
        // Touch the entry to update its timestamp
        entry.timestamp = Date.now();
      }
    });

    await Promise.all(promises);
  }
}

export default CacheService;
export type { CacheEntry, CacheConfig };