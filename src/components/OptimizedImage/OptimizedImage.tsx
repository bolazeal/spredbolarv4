import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  ImageStyle,
  Dimensions,
} from 'react-native';
import CacheService from '../../services/CacheService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OptimizedImageProps {
  source: { uri: string } | number;
  style?: ImageStyle;
  containerStyle?: ViewStyle;
  placeholder?: React.ReactNode;
  errorPlaceholder?: React.ReactNode;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  quality?: 'low' | 'medium' | 'high';
  enableCache?: boolean;
  lazyLoad?: boolean;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: (error: any) => void;
  onLoad?: (event: any) => void;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  source,
  style,
  containerStyle,
  placeholder,
  errorPlaceholder,
  resizeMode = 'cover',
  quality = 'medium',
  enableCache = true,
  lazyLoad = true,
  onLoadStart,
  onLoadEnd,
  onError,
  onLoad,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(!lazyLoad);
  const cacheService = CacheService.getInstance();
  const imageRef = useRef<Image>(null);

  // Quality settings
  const qualitySettings = {
    low: { width: SCREEN_WIDTH * 0.5, quality: 0.6 },
    medium: { width: SCREEN_WIDTH * 0.8, quality: 0.8 },
    high: { width: SCREEN_WIDTH, quality: 1.0 },
  };

  const currentQuality = qualitySettings[quality];

  useEffect(() => {
    if (typeof source === 'number') {
      // Local image
      setImageUri(null);
      setLoading(false);
    } else if (source.uri) {
      loadImage(source.uri);
    }
  }, [source, quality]);

  const loadImage = async (uri: string) => {
    try {
      setLoading(true);
      setError(false);
      onLoadStart?.();

      // Check cache first
      if (enableCache) {
        const cachedImage = cacheService.getImage(uri);
        if (cachedImage) {
          setImageUri(cachedImage);
          setLoading(false);
          onLoadEnd?.();
          return;
        }
      }

      // Optimize image URL if it's a remote image
      const optimizedUri = optimizeImageUrl(uri, currentQuality);

      // Preload image
      await Image.prefetch(optimizedUri);

      setImageUri(optimizedUri);

      // Cache the optimized URI
      if (enableCache) {
        await cacheService.setImage(uri, optimizedUri, 30 * 60 * 1000); // 30 minutes
      }

      setLoading(false);
      onLoadEnd?.();
    } catch (err) {
      console.error('Image loading error:', err);
      setError(true);
      setLoading(false);
      onError?.(err);
      onLoadEnd?.();
    }
  };

  const optimizeImageUrl = (uri: string, quality: any): string => {
    // Add quality parameters for supported image services
    if (uri.includes('unsplash.com')) {
      return `${uri}&w=${Math.round(quality.width)}&q=${Math.round(quality.quality * 100)}`;
    }

    if (uri.includes('cloudinary.com')) {
      return uri.replace('/upload/', `/upload/w_${Math.round(quality.width)},q_${Math.round(quality.quality * 100)}/`);
    }

    // For other services, return original URI
    return uri;
  };

  const handleLoad = (event: any) => {
    onLoad?.(event);
  };

  const handleError = (err: any) => {
    setError(true);
    setLoading(false);
    onError?.(err);
  };

  const renderContent = () => {
    if (error) {
      return errorPlaceholder || (
        <View style={[styles.placeholder, style]}>
          <Image
            source={require('../../../assets/placeholder-image.png')}
            style={style}
            resizeMode={resizeMode}
          />
        </View>
      );
    }

    if (loading) {
      return placeholder || (
        <View style={[styles.placeholder, style]}>
          <ActivityIndicator size="small" color="#F45303" />
        </View>
      );
    }

    const imageSource = typeof source === 'number'
      ? source
      : { uri: imageUri || source.uri };

    return (
      <Image
        ref={imageRef}
        source={imageSource}
        style={style}
        resizeMode={resizeMode}
        onLoad={handleLoad}
        onError={handleError}
        progressiveRenderingEnabled={true}
        fadeDuration={300}
      />
    );
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
});

export default OptimizedImage;
export type { OptimizedImageProps };