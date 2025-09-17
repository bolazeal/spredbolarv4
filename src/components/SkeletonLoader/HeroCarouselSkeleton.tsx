import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../../theme';
import { SkeletonLoader } from './SkeletonLoader';

const { width: screenWidth } = Dimensions.get('window');

interface HeroCarouselSkeletonProps {}

export const HeroCarouselSkeleton: React.FC<HeroCarouselSkeletonProps> = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.heroContainer}>
      <SkeletonLoader 
        width={screenWidth} 
        height={screenWidth * 0.4} 
        borderRadius={0}
        style={styles.heroBackground}
      />
      <View style={styles.heroContent}>
        <SkeletonLoader width={200} height={28} borderRadius={4} style={{ marginBottom: 8 }} />
        <SkeletonLoader width={300} height={16} borderRadius={4} style={{ marginBottom: 4 }} />
        <SkeletonLoader width={250} height={16} borderRadius={4} style={{ marginBottom: 24 }} />
        <View style={styles.heroButtons}>
          <SkeletonLoader width={140} height={44} borderRadius={6} />
          <SkeletonLoader width={100} height={44} borderRadius={6} style={{ marginLeft: 12 }} />
        </View>
      </View>
      <View style={styles.paginationSkeleton}>
        {[...Array(5)].map((_, index) => (
          <SkeletonLoader 
            key={index} 
            width={8} 
            height={8} 
            borderRadius={4} 
            style={{ marginLeft: index === 0 ? 0 : 8 }} 
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    height: screenWidth * 0.4,
    minHeight: 300,
    position: 'relative',
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroContent: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
  },
  heroButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paginationSkeleton: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});