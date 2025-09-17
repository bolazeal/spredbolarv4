import { useState, useCallback, useRef, useEffect } from 'react';
import { RetryUtils } from '../utils/retryUtils';
import { PerformanceUtils } from '../utils/performanceUtils';

interface LoadingStateOptions {
  initialLoading?: boolean;
  enableRetry?: boolean;
  maxRetries?: number;
  retryDelay?: number;
  timeout?: number;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
  onRetry?: (attempt: number) => void;
}

interface LoadingState {
  loading: boolean;
  error: string | null;
  data: any;
  retryCount: number;
  canRetry: boolean;
}

export const useLoadingState = <T = any>(options: LoadingStateOptions = {}) => {
  const {
    initialLoading = false,
    enableRetry = true,
    maxRetries = 3,
    retryDelay = 1000,
    timeout = 10000,
    onSuccess,
    onError,
    onRetry,
  } = options;

  const [state, setState] = useState<LoadingState>({
    loading: initialLoading,
    error: null,
    data: null,
    retryCount: 0,
    canRetry: enableRetry,
  });

  const timeoutRef = useRef<NodeJS.Timeout>();
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    if (!mountedRef.current) return;
    setState(prev => ({ ...prev, loading }));
  }, []);

  const setError = useCallback((error: string | null) => {
    if (!mountedRef.current) return;
    setState(prev => ({ 
      ...prev, 
      error, 
      loading: false,
      canRetry: enableRetry && prev.retryCount < maxRetries
    }));
    
    if (error && onError) {
      onError(error);
    }
  }, [enableRetry, maxRetries, onError]);

  const setData = useCallback((data: T) => {
    if (!mountedRef.current) return;
    setState(prev => ({ 
      ...prev, 
      data, 
      loading: false, 
      error: null,
      retryCount: 0,
      canRetry: enableRetry
    }));
    
    if (onSuccess) {
      onSuccess(data);
    }
  }, [enableRetry, onSuccess]);

  const executeWithLoading = useCallback(async <R>(
    operation: () => Promise<R>,
    operationName?: string
  ): Promise<R | null> => {
    if (!mountedRef.current) return null;

    setLoading(true);
    setError(null);

    const operationId = operationName || `operation_${Date.now()}`;
    
    try {
      // Set timeout
      if (timeout > 0) {
        timeoutRef.current = setTimeout(() => {
          if (mountedRef.current) {
            setError('Operation timed out');
          }
        }, timeout);
      }

      const result = await PerformanceUtils.measureAsync(
        operationId,
        operation
      );

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (mountedRef.current) {
        setData(result);
      }

      return result;
    } catch (error: any) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (mountedRef.current) {
        setError(error.message || 'An error occurred');
      }

      return null;
    }
  }, [timeout, setLoading, setError, setData]);

  const executeWithRetry = useCallback(async <R>(
    operation: () => Promise<R>,
    operationName?: string
  ): Promise<R | null> => {
    if (!mountedRef.current) return null;

    try {
      const result = await RetryUtils.withRetry(
        () => executeWithLoading(operation, operationName),
        {
          maxAttempts: maxRetries,
          delay: retryDelay,
          onRetry: (attempt, error) => {
            if (mountedRef.current) {
              setState(prev => ({ ...prev, retryCount: attempt }));
              onRetry?.(attempt);
            }
          },
        }
      );

      return result;
    } catch (error: any) {
      if (mountedRef.current) {
        setError(error.message || 'Operation failed after retries');
      }
      return null;
    }
  }, [executeWithLoading, maxRetries, retryDelay, onRetry]);

  const retry = useCallback(async (operation?: () => Promise<any>) => {
    if (!state.canRetry || !mountedRef.current) return;

    setState(prev => ({ 
      ...prev, 
      retryCount: prev.retryCount + 1,
      error: null,
      loading: true
    }));

    if (operation) {
      return executeWithLoading(operation, 'retry_operation');
    }
  }, [state.canRetry, executeWithLoading]);

  const reset = useCallback(() => {
    if (!mountedRef.current) return;
    setState({
      loading: false,
      error: null,
      data: null,
      retryCount: 0,
      canRetry: enableRetry,
    });
  }, [enableRetry]);

  return {
    ...state,
    setLoading,
    setError,
    setData,
    executeWithLoading,
    executeWithRetry,
    retry,
    reset,
    isRetrying: state.retryCount > 0 && state.loading,
  };
};

export default useLoadingState;