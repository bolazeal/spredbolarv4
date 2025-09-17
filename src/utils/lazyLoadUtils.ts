import { useState, useEffect, useRef, useCallback } from 'react';
import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface LazyLoadOptions {
  threshold?: number;
  rootMargin?: number;
  enabled?: boolean;
}

interface ViewportInfo {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class LazyLoadUtils {
  /**
   * Check if an element is in viewport
   */
  static isInViewport(
    elementPosition: ViewportInfo,
    scrollPosition: { x: number; y: number },
    threshold: number = 0.1
  ): boolean {
    const viewportWidth = screenWidth;
    const viewportHeight = screenHeight;
    
    const elementTop = elementPosition.y - scrollPosition.y;
    const elementBottom = elementTop + elementPosition.height;
    const elementLeft = elementPosition.x - scrollPosition.x;
    const elementRight = elementLeft + elementPosition.width;
    
    const visibleHeight = Math.max(0, 
      Math.min(elementBottom, viewportHeight) - Math.max(elementTop, 0)
    );
    const visibleWidth = Math.max(0,
      Math.min(elementRight, viewportWidth) - Math.max(elementLeft, 0)
    );
    
    const visibleArea = visibleHeight * visibleWidth;
    const totalArea = elementPosition.height * elementPosition.width;
    
    return (visibleArea / totalArea) >= threshold;
  }

  /**
   * Debounce function for scroll events
   */
  static debounce<T extends (...args: any[]) => void>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;
    
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }

  /**
   * Throttle function for scroll events
   */
  static throttle<T extends (...args: any[]) => void>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let lastCall = 0;
    
    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        func(...args);
      }
    };
  }
}

/**
 * Hook for lazy loading images
 */
export const useLazyLoad = (options: LazyLoadOptions = {}) => {
  const { threshold = 0.1, enabled = true } = options;
  const [isVisible, setIsVisible] = useState(!enabled);
  const [hasLoaded, setHasLoaded] = useState(false);
  const elementRef = useRef<any>(null);

  const checkVisibility = useCallback(() => {
    if (!enabled || !elementRef.current || hasLoaded) return;

    elementRef.current.measure((x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
      const elementPosition = { x: pageX, y: pageY, width, height };
      const scrollPosition = { x: 0, y: 0 }; // This would need to be tracked from parent ScrollView
      
      if (LazyLoadUtils.isInViewport(elementPosition, scrollPosition, threshold)) {
        setIsVisible(true);
        setHasLoaded(true);
      }
    });
  }, [enabled, hasLoaded, threshold]);

  useEffect(() => {
    if (!enabled) {
      setIsVisible(true);
      return;
    }

    const debouncedCheck = LazyLoadUtils.debounce(checkVisibility, 100);
    
    // Initial check
    setTimeout(checkVisibility, 100);
    
    return () => {
      // Cleanup if needed
    };
  }, [checkVisibility, enabled]);

  return {
    isVisible,
    hasLoaded,
    elementRef,
    checkVisibility,
  };
};

/**
 * Hook for managing scroll-based lazy loading
 */
export const useScrollLazyLoad = (items: any[], options: LazyLoadOptions = {}) => {
  const { threshold = 0.1, enabled = true } = options;
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const [loadedItems, setLoadedItems] = useState<Set<number>>(new Set());
  const scrollViewRef = useRef<any>(null);

  const checkItemVisibility = useCallback((index: number, itemRef: any) => {
    if (!enabled || !itemRef || loadedItems.has(index)) return;

    itemRef.measure((x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
      // This is a simplified version - in practice, you'd need scroll position from parent
      const isVisible = pageY >= 0 && pageY <= screenHeight;
      
      if (isVisible) {
        setVisibleItems(prev => new Set([...prev, index]));
        setLoadedItems(prev => new Set([...prev, index]));
      }
    });
  }, [enabled, loadedItems, threshold]);

  const isItemVisible = useCallback((index: number) => {
    return !enabled || visibleItems.has(index);
  }, [enabled, visibleItems]);

  const isItemLoaded = useCallback((index: number) => {
    return !enabled || loadedItems.has(index);
  }, [enabled, loadedItems]);

  return {
    isItemVisible,
    isItemLoaded,
    checkItemVisibility,
    scrollViewRef,
  };
};

/**
 * Image preloader utility
 */
export class ImagePreloader {
  private static cache = new Map<string, boolean>();
  private static loading = new Set<string>();

  static async preloadImage(uri: string): Promise<boolean> {
    if (this.cache.has(uri)) {
      return this.cache.get(uri)!;
    }

    if (this.loading.has(uri)) {
      // Wait for existing load to complete
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (!this.loading.has(uri)) {
            clearInterval(checkInterval);
            resolve(this.cache.get(uri) || false);
          }
        }, 50);
      });
    }

    this.loading.add(uri);

    try {
      // In React Native, we can use Image.prefetch
      const { Image } = require('react-native');
      await Image.prefetch(uri);
      
      this.cache.set(uri, true);
      this.loading.delete(uri);
      return true;
    } catch (error) {
      this.cache.set(uri, false);
      this.loading.delete(uri);
      return false;
    }
  }

  static async preloadImages(uris: string[]): Promise<boolean[]> {
    return Promise.all(uris.map(uri => this.preloadImage(uri)));
  }

  static clearCache(): void {
    this.cache.clear();
    this.loading.clear();
  }

  static getCacheSize(): number {
    return this.cache.size;
  }
}

export default LazyLoadUtils;