import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { AnimatedSkeleton } from './AnimatedSkeleton';
import { useTheme } from '../../theme';

const { width: screenWidth } = Dimensions.get('window');

interface ContentLoadingStateProps {
  type?: 'hero' | 'contentRow' | 'grid' | 'list';
  itemCount?: number;
  showTitle?: boolean;
}

export const ContentLoadingState: React.FC<ContentLoadingStateProps> = ({
  type = 'contentRow',
  itemCount = 5,
  showTitle = true,
}) => {
  const { colors } = useTheme();

  const renderHeroSkeleton = () => (
    <View style={styles.heroContainer}>
      <AnimatedSkeleton 
        width={screenWidth} 
        height={screenWidth * 0.4} 
        borderRadius={0}
      />
      <View style={styles.heroOverlay}>
        <AnimatedSkeleton width={200} height={28} borderRadius={4} style={{ marginBottom: 8 }} />
        <AnimatedSkeleton width={300} height={16} borderRadius={4} style={{ marginBottom: 4 }} />
        <AnimatedSkeleton width={250} height={16} borderRadius={4} style={{ marginBottom: 24 }} />
        <View style={styles.heroButtons}>
          <AnimatedSkeleton width={140} height={44} borderRadius={6} />
          <AnimatedSkeleton width={100} height={44} borderRadius={6} style={{ marginLeft: 12 }} />
        </View>
      </View>
    </View>
  );

  const renderContentRowSkeleton = () => (
    <View style={styles.sectionContainer}>
      {showTitle && (
        <View style={styles.titleContainer}>
          <AnimatedSkeleton width={150} height={20} borderRadius={4} />
          <AnimatedSkeleton width={60} height={16} borderRadius={4} />
        </View>
      )}
      <View style={styles.horizontalList}>
        {[...Array(itemCount)].map((_, index) => (
          <View key={index} style={styles.contentItem}>
            <AnimatedSkeleton width={120} height={180} borderRadius={8} />
            <View style={styles.itemDetails}>
              <AnimatedSkeleton width={100} height={12} borderRadius={2} style={{ marginTop: 8 }} />
              <AnimatedSkeleton width={80} height={10} borderRadius={2} style={{ marginTop: 4 }} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderGridSkeleton = () => (
    <View style={styles.gridContainer}>
      {showTitle && (
        <View style={styles.titleContainer}>
          <AnimatedSkeleton width={150} height={20} borderRadius={4} />
        </View>
      )}
      <View style={styles.gridList}>
        {[...Array(itemCount)].map((_, index) => (
          <View key={index} style={styles.gridItem}>
            <AnimatedSkeleton width="100%" height={160} borderRadius={8} />
            <AnimatedSkeleton width="80%" height={12} borderRadius={2} style={{ marginTop: 8 }} />
            <AnimatedSkeleton width="60%" height={10} borderRadius={2} style={{ marginTop: 4 }} />
          </View>
        ))}
      </View>
    </View>
  );

  const renderListSkeleton = () => (
    <View style={styles.listContainer}>
      {[...Array(itemCount)].map((_, index) => (
        <View key={index} style={styles.listItem}>
          <AnimatedSkeleton width={80} height={120} borderRadius={8} />
          <View style={styles.listItemContent}>
            <AnimatedSkeleton width="70%" height={16} borderRadius={4} />
            <AnimatedSkeleton width="50%" height={12} borderRadius={2} style={{ marginTop: 8 }} />
            <AnimatedSkeleton width="40%" height={12} borderRadius={2} style={{ marginTop: 4 }} />
            <AnimatedSkeleton width="60%" height={10} borderRadius={2} style={{ marginTop: 8 }} />
          </View>
        </View>
      ))}
    </View>
  );

  switch (type) {
    case 'hero':
      return renderHeroSkeleton();
    case 'grid':
      return renderGridSkeleton();
    case 'list':
      return renderListSkeleton();
    case 'contentRow':
    default:
      return renderContentRowSkeleton();
  }
};

const styles = StyleSheet.create({
  heroContainer: {
    height: screenWidth * 0.4,
    minHeight: 300,
    position: 'relative',
    marginBottom: 24,
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
  },
  heroButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionContainer: {
    marginBottom: 32,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  horizontalList: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  contentItem: {
    width: 120,
    marginRight: 12,
  },
  itemDetails: {
    alignItems: 'flex-start',
  },
  gridContainer: {
    paddingHorizontal: 16,
  },
  gridList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  listItemContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'flex-start',
  },
});

export default ContentLoadingState;