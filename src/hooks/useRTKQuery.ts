import { useEffect, useMemo } from 'react';
import {
  useGetMoviesQuery,
  useGetCategoriesQuery,
  useGetCurrentUserQuery,
  useGetWatchHistoryQuery,
  useGetFavoritesQuery,
  useSearchContentQuery,
  useLazyGetMoviesQuery,
  useLazySearchContentQuery,
} from '../services/api';
import CacheService from '../services/CacheService';
import { trackCacheHit, trackCacheMiss } from '../utils/PerformanceMonitor';

// Enhanced hook for movies with caching integration
export const useMovies = (params?: any) => {
  const cacheService = CacheService.getInstance();
  const cacheKey = `movies_${JSON.stringify(params || {})}`;

  // Check cache first
  const cachedData = cacheService.get(cacheKey);
  const skip = cachedData ? true : false;

  const query = useGetMoviesQuery(params, { skip });

  useEffect(() => {
    if (query.data && !cachedData) {
      // Cache successful responses
      cacheService.set(cacheKey, query.data, 5 * 60 * 1000); // 5 minutes
    }
  }, [query.data, cachedData, cacheKey]);

  // Return cached data if available, otherwise query data
  const data = cachedData || query.data;

  if (cachedData) {
    trackCacheHit();
  } else if (query.data) {
    trackCacheMiss();
  }

  return {
    ...query,
    data,
    isFromCache: !!cachedData,
  };
};

// Enhanced hook for search with debouncing
export const useSearch = (query: string, debounceMs = 300) => {
  const [trigger, result] = useLazySearchContentQuery();

  useEffect(() => {
    if (!query.trim()) return;

    const timeoutId = setTimeout(() => {
      trigger(query);
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [query, debounceMs, trigger]);

  return result;
};

// Enhanced hook for user data with automatic refresh
export const useUser = () => {
  const cacheService = CacheService.getInstance();
  const cacheKey = 'current_user';

  const cachedUser = cacheService.get(cacheKey);
  const skip = cachedUser ? true : false;

  const query = useGetCurrentUserQuery(undefined, {
    skip,
    pollingInterval: 5 * 60 * 1000, // Poll every 5 minutes
  });

  useEffect(() => {
    if (query.data && !cachedUser) {
      cacheService.set(cacheKey, query.data, 10 * 60 * 1000); // 10 minutes
    }
  }, [query.data, cachedUser]);

  const data = cachedUser || query.data;

  return {
    ...query,
    data,
    isFromCache: !!cachedUser,
  };
};

// Enhanced hook for watch history with pagination
export const useWatchHistory = (page = 1, limit = 20) => {
  const cacheService = CacheService.getInstance();
  const cacheKey = `watch_history_${page}_${limit}`;

  const cachedData = cacheService.get(cacheKey);
  const skip = cachedData ? true : false;

  const query = useGetWatchHistoryQuery({ page, limit }, { skip });

  useEffect(() => {
    if (query.data && !cachedData) {
      cacheService.set(cacheKey, query.data, 2 * 60 * 1000); // 2 minutes
    }
  }, [query.data, cachedData, cacheKey]);

  const data = cachedData || query.data;

  return {
    ...query,
    data,
    isFromCache: !!cachedData,
    // Add pagination helpers
    hasNextPage: data?.hasNextPage || false,
    hasPrevPage: page > 1,
    nextPage: () => page + 1,
    prevPage: () => Math.max(1, page - 1),
  };
};

// Enhanced hook for favorites with optimistic updates
export const useFavorites = () => {
  const cacheService = CacheService.getInstance();
  const cacheKey = 'favorites';

  const cachedData = cacheService.get(cacheKey);
  const skip = cachedData ? true : false;

  const query = useGetFavoritesQuery(undefined, { skip });

  useEffect(() => {
    if (query.data && !cachedData) {
      cacheService.set(cacheKey, query.data, 5 * 60 * 1000); // 5 minutes
    }
  }, [query.data, cachedData]);

  const data = cachedData || query.data;

  return {
    ...query,
    data,
    isFromCache: !!cachedData,
  };
};

// Hook for categories with smart caching
export const useCategories = () => {
  const cacheService = CacheService.getInstance();
  const cacheKey = 'categories';

  const cachedData = cacheService.get(cacheKey);
  const skip = cachedData ? true : false;

  const query = useGetCategoriesQuery(undefined, { skip });

  useEffect(() => {
    if (query.data && !cachedData) {
      // Categories don't change often, cache for longer
      cacheService.set(cacheKey, query.data, 30 * 60 * 1000); // 30 minutes
    }
  }, [query.data, cachedData]);

  const data = cachedData || query.data;

  return {
    ...query,
    data,
    isFromCache: !!cachedData,
  };
};

// Custom hook for data prefetching
export const usePrefetch = () => {
  const [prefetchMovies] = useLazyGetMoviesQuery();
  const [prefetchSearch] = useLazySearchContentQuery();

  return useMemo(() => ({
    movies: (params?: any) => prefetchMovies(params, true),
    search: (query: string) => prefetchSearch(query, true),
  }), [prefetchMovies, prefetchSearch]);
};

// Hook for cache management
export const useCache = () => {
  const cacheService = CacheService.getInstance();

  return useMemo(() => ({
    get: (key: string) => cacheService.get(key),
    set: (key: string, data: any, ttl?: number) => cacheService.set(key, data, ttl),
    has: (key: string) => cacheService.has(key),
    delete: (key: string) => cacheService.delete(key),
    clear: () => cacheService.clear(),
    getStats: () => cacheService.getStats(),
  }), []);
};

// Hook for optimistic updates
export const useOptimisticUpdate = () => {
  const cacheService = CacheService.getInstance();

  const updateCache = (key: string, updater: (data: any) => any) => {
    const currentData = cacheService.get(key);
    if (currentData) {
      const updatedData = updater(currentData);
      cacheService.set(key, updatedData);
    }
  };

  const rollbackCache = (key: string, originalData: any) => {
    cacheService.set(key, originalData);
  };

  return { updateCache, rollbackCache };
};