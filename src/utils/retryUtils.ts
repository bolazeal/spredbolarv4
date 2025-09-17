interface RetryOptions {
  maxAttempts?: number;
  delay?: number;
  backoffMultiplier?: number;
  maxDelay?: number;
  onRetry?: (attempt: number, error: any) => void;
}

export class RetryUtils {
  /**
   * Retry a function with exponential backoff
   */
  static async withRetry<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    const {
      maxAttempts = 3,
      delay = 1000,
      backoffMultiplier = 2,
      maxDelay = 10000,
      onRetry,
    } = options;

    let lastError: any;
    let currentDelay = delay;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (attempt === maxAttempts) {
          throw error;
        }

        onRetry?.(attempt, error);

        // Wait before retrying
        await this.sleep(Math.min(currentDelay, maxDelay));
        currentDelay *= backoffMultiplier;
      }
    }

    throw lastError;
  }

  /**
   * Retry with specific conditions
   */
  static async withConditionalRetry<T>(
    fn: () => Promise<T>,
    shouldRetry: (error: any, attempt: number) => boolean,
    options: RetryOptions = {}
  ): Promise<T> {
    const {
      maxAttempts = 3,
      delay = 1000,
      backoffMultiplier = 2,
      maxDelay = 10000,
      onRetry,
    } = options;

    let lastError: any;
    let currentDelay = delay;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (attempt === maxAttempts || !shouldRetry(error, attempt)) {
          throw error;
        }

        onRetry?.(attempt, error);

        // Wait before retrying
        await this.sleep(Math.min(currentDelay, maxDelay));
        currentDelay *= backoffMultiplier;
      }
    }

    throw lastError;
  }

  /**
   * Retry network requests specifically
   */
  static async retryNetworkRequest<T>(
    requestFn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    return this.withConditionalRetry(
      requestFn,
      (error, attempt) => {
        // Retry on network errors, timeouts, and 5xx server errors
        if (error?.code === 'NETWORK_ERROR' || 
            error?.code === 'TIMEOUT' ||
            error?.response?.status >= 500) {
          return true;
        }
        
        // Don't retry on 4xx client errors (except 408 timeout)
        if (error?.response?.status >= 400 && 
            error?.response?.status < 500 && 
            error?.response?.status !== 408) {
          return false;
        }
        
        return true;
      },
      {
        maxAttempts: 3,
        delay: 1000,
        ...options,
      }
    );
  }

  /**
   * Create a retry wrapper for API calls
   */
  static createRetryWrapper<T extends any[], R>(
    fn: (...args: T) => Promise<R>,
    options: RetryOptions = {}
  ) {
    return async (...args: T): Promise<R> => {
      return this.withRetry(() => fn(...args), options);
    };
  }

  /**
   * Sleep utility
   */
  private static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Check if error is retryable
   */
  static isRetryableError(error: any): boolean {
    // Network errors
    if (error?.code === 'NETWORK_ERROR' || 
        error?.code === 'TIMEOUT' ||
        error?.message?.includes('Network Error') ||
        error?.message?.includes('timeout')) {
      return true;
    }

    // Server errors (5xx)
    if (error?.response?.status >= 500) {
      return true;
    }

    // Rate limiting (429)
    if (error?.response?.status === 429) {
      return true;
    }

    return false;
  }

  /**
   * Get retry delay based on attempt number
   */
  static getRetryDelay(attempt: number, baseDelay: number = 1000): number {
    return Math.min(baseDelay * Math.pow(2, attempt - 1), 10000);
  }
}

export default RetryUtils;