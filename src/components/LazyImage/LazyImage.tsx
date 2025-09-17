import React, { useState, useEffect } from 'react';
import { View, Image, ActivityIndicator, StyleSheet } from 'react-native';
import CacheService from '../../services/CacheService';

interface LazyImageProps {
  source: { uri: string };
  style?: any;
  placeholder?: React.ReactNode;
}

const LazyImage: React.FC<LazyImageProps> = ({ source, style, placeholder }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cachedUri, setCachedUri] = useState<string | null>(null);

  useEffect(() => {
    loadImage();
  }, [source.uri]);

  const loadImage = async () => {
    try {
      const cached = await CacheService.getInstance().get(`image_${source.uri}`);
      if (cached) {
        setCachedUri(cached);
        setLoading(false);
        return;
      }

      await CacheService.getInstance().set(`image_${source.uri}`, source.uri, 86400000);
      setCachedUri(source.uri);
      setLoading(false);
    } catch (err) {
      setError(true);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, style]}>
        {placeholder || <ActivityIndicator size="small" color="#F45303" />}
      </View>
    );
  }

  if (error || !cachedUri) {
    return (
      <View style={[styles.container, styles.errorContainer, style]}>
        <View style={styles.errorPlaceholder} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: cachedUri }}
      style={style}
      onError={() => setError(true)}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  errorContainer: {
    backgroundColor: '#444',
  },
  errorPlaceholder: {
    width: 20,
    height: 20,
    backgroundColor: '#666',
    borderRadius: 2,
  },
});

export default LazyImage;