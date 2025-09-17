import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../../theme';

// Force recompilation to recognize HeroCarouselSkeleton export
const { width: screenWidth } = Dimensions.get('window');

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: any;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  width = '100%',
  height = 16,
  borderRadius = 4,
  style,
}) => {
  const { colors } = useTheme();
  
  return (
    <View 
      style={[
        {
          backgroundColor: colors.gray300, // Using gray300 for skeleton effect
          width,
          height,
          borderRadius,
        },
        style
      ]} 
    />
  );
};

interface ContentRowSkeletonProps {
  title?: string;
}

export const ContentRowSkeleton: React.FC<ContentRowSkeletonProps> = ({ title }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {title && (
        <View style={styles.titleContainer}>
          <SkeletonLoader width={120} height={20} borderRadius={4} />
        </View>
      )}
      
      <View style={styles.listContainer}>
        {[...Array(5)].map((_, index) => (
          <View key={index} style={styles.skeletonItem}>
            <SkeletonLoader width="100%" height={180} borderRadius={8} />
            <View style={styles.titleSkeleton}>
              <SkeletonLoader width={100} height={12} borderRadius={2} />
              <SkeletonLoader width={80} height={12} borderRadius={2} style={{ marginTop: 4 }} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

interface HeroSectionSkeletonProps {}

export const HeroSectionSkeleton: React.FC<HeroSectionSkeletonProps> = () => {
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
    </View>
  );
};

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
  container: {
    marginBottom: 32,
  },
  titleContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  listContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  skeletonItem: {
    width: 120,
    marginRight: 12,
  },
  titleSkeleton: {
    marginTop: 8,
    alignItems: 'center',
  },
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