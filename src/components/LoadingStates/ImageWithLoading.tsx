import React, { useState, useRef, useEffect } from 'react';
import { View, Image, Animated, StyleSheet, ImageSourcePropType } from 'react-native';
import { useTheme } from '../../theme';
import { AnimatedSkeleton } from './AnimatedSkeleton';

interface ImageWithLoadingProps {
  source: ImageSourcePropType;
  fallbackSource?: ImageSourcePropType;
  style?: any;
  width?: number;
  height?: number;
  borderRadius?: number;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: () => void;
}

export const ImageWithLoading: React.FC<ImageWithLoadingProps> = ({
  source,
  fallbackSource,
  style,
  width = 120,
  height = 180,
  borderRadius = 8,
  resizeMode = 'cover',
  onLoadStart,
  onLoadEnd,
  onError,
}) => {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentSource, setCurrentSource] = useState(source);
  const fadeAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setCurrentSource(source);
    setError(false);
    setLoading(true);
    fadeAnimation.setValue(0);
  }, [source]);

  const handleLoadStart = () => {
    setLoading(true);
    onLoadStart?.();
  };

  const handleLoadEnd = () => {
    setLoading(false);
    onLoadEnd?.();
    
    // Fade in animation
    Animated.timing(fadeAnimation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleError = () => {
    setError(true);
    setLoading(false);
    onError?.();
    
    // Try fallback source if available
    if (fallbackSource && currentSource !== fallbackSource) {
      setCurrentSource(fallbackSource);
      setError(false);
      setLoading(true);
    }
  };

  return (
    <View style={[{ width, height, borderRadius, overflow: 'hidden' }, style]}>
      {loading && (
        <View style={StyleSheet.absoluteFillObject}>
          <AnimatedSkeleton
            width="100%"
            height="100%"
            borderRadius={0}
          />
        </View>
      )}
      
      {error && !loading ? (
        <View style={[styles.errorContainer, { backgroundColor: colors.gray700 }]}>
          <View style={styles.errorIcon}>
            <View style={[styles.errorIconInner, { backgroundColor: colors.gray300 }]} />
          </View>
        </View>
      ) : (
        <Animated.View style={{ opacity: fadeAnimation }}>
          <Image
            source={currentSource}
            style={[{ width, height, borderRadius }, style]}
            resizeMode={resizeMode}
            onLoadStart={handleLoadStart}
            onLoadEnd={handleLoadEnd}
            onError={handleError}
          />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  errorIconInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});

export default ImageWithLoading;