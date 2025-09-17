import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { downloadFigmaImage } from '../utils/figmaUtils';

interface ImageCache {
  [key: string]: string; // nodeId -> imageUrl
}

export const useFigmaImages = () => {
  const [imageCache, setImageCache] = useState<ImageCache>({});
  const [loading, setLoading] = useState<boolean>(false);

  // Load cached images from AsyncStorage on mount
  useEffect(() => {
    const loadCachedImages = async () => {
      try {
        const cached = await AsyncStorage.getItem('figmaImageCache');
        if (cached) {
          setImageCache(JSON.parse(cached));
        }
      } catch (error) {
        console.error('Error loading cached Figma images:', error);
      }
    };

    loadCachedImages();
  }, []);

  // Save image cache to AsyncStorage whenever it changes
  useEffect(() => {
    const saveCachedImages = async () => {
      try {
        await AsyncStorage.setItem('figmaImageCache', JSON.stringify(imageCache));
      } catch (error) {
        console.error('Error saving Figma image cache:', error);
      }
    };

    saveCachedImages();
  }, [imageCache]);

  const getImageUrl = async (fileId: string, nodeId: string): Promise<string | null> => {
    const cacheKey = `${fileId}-${nodeId}`;
    
    // Check if image is already cached
    if (imageCache[cacheKey]) {
      return imageCache[cacheKey];
    }

    setLoading(true);
    
    try {
      const imageUrl = await downloadFigmaImage(fileId, nodeId);
      
      if (imageUrl) {
        // Update cache with new image
        setImageCache(prev => ({
          ...prev,
          [cacheKey]: imageUrl,
        }));
        
        return imageUrl;
      }
      
      return null;
    } catch (error) {
      console.error('Error getting Figma image:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearCache = async () => {
    try {
      await AsyncStorage.removeItem('figmaImageCache');
      setImageCache({});
    } catch (error) {
      console.error('Error clearing Figma image cache:', error);
    }
  };

  return {
    getImageUrl,
    clearCache,
    loading,
    cachedImagesCount: Object.keys(imageCache).length,
  };
};