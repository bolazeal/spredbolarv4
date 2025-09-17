import { useState, useEffect, useCallback } from 'react';
import ApiService from '../services/ApiService';
import { useNetwork } from './useNetwork';

interface DataSyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

export function useDataSync<T>(
  fetchFunction: () => Promise<T>,
  dependencies: any[] = [],
  options: {
    refreshInterval?: number;
    retryOnError?: boolean;
    cacheEnabled?: boolean;
  } = {}
) {
  const { refreshInterval = 30000, retryOnError = true, cacheEnabled = true } = options;
  const { isConnected } = useNetwork();
  
  const [state, setState] = useState<DataSyncState<T>>({
    data: null,
    loading: false,
    error: null,
    lastUpdated: null,
  });

  const fetchData = useCallback(async (force: boolean = false) => {
    if (!isConnected && !force) {
      setState(prev => ({ ...prev, error: 'No internet connection' }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const data = await fetchFunction();
      setState({
        data,
        loading: false,
        error: null,
        lastUpdated: new Date(),
      });
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to fetch data',
      }));

      if (retryOnError) {
        setTimeout(() => fetchData(true), 5000);
      }
    }
  }, [fetchFunction, isConnected, retryOnError]);

  const refresh = useCallback(() => {
    if (cacheEnabled) {
      ApiService.getInstance().clearExpiredCache();
    }
    fetchData(true);
  }, [fetchData, cacheEnabled]);

  useEffect(() => {
    fetchData();
  }, [...dependencies, fetchData]);

  useEffect(() => {
    if (refreshInterval > 0 && isConnected) {
      const interval = setInterval(() => {
        fetchData();
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [fetchData, refreshInterval, isConnected]);

  return {
    ...state,
    refresh,
    isStale: state.lastUpdated ? Date.now() - state.lastUpdated.getTime() > refreshInterval : true,
  };
}