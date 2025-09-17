import React, { useMemo, useCallback } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  ListRenderItem,
  ViewStyle,
  FlatListProps,
} from 'react-native';
import { measureRender } from '../../utils/PerformanceMonitor';

interface VirtualizedListProps<T> extends Omit<FlatListProps<T>, 'renderItem'> {
  data: T[];
  renderItem: ListRenderItem<T>;
  itemHeight?: number;
  containerStyle?: ViewStyle;
  enablePerformanceMonitoring?: boolean;
  optimizationLevel?: 'low' | 'medium' | 'high';
}

function VirtualizedList<T extends { id: string | number }>({
  data,
  renderItem,
  itemHeight = 100,
  containerStyle,
  enablePerformanceMonitoring = __DEV__,
  optimizationLevel = 'medium',
  ...flatListProps
}: VirtualizedListProps<T>) {
  // Memoize optimized render item function
  const optimizedRenderItem = useMemo(() => {
    if (!enablePerformanceMonitoring) {
      return renderItem;
    }

    return measureRender(
      'VirtualizedListItem',
      renderItem,
      { itemHeight, optimizationLevel }
    );
  }, [renderItem, enablePerformanceMonitoring, itemHeight, optimizationLevel]);

  // Get viewability config based on optimization level
  const viewabilityConfig = useMemo(() => {
    const configs = {
      low: {
        minimumViewTime: 100,
        viewAreaCoveragePercentThreshold: 10,
        waitForInteraction: false,
      },
      medium: {
        minimumViewTime: 250,
        viewAreaCoveragePercentThreshold: 50,
        waitForInteraction: true,
      },
      high: {
        minimumViewTime: 500,
        viewAreaCoveragePercentThreshold: 75,
        waitForInteraction: true,
      },
    };

    return configs[optimizationLevel];
  }, [optimizationLevel]);

  // Memoize key extractor
  const keyExtractor = useCallback((item: T, index: number) => {
    return item.id?.toString() || `item-${index}`;
  }, []);

  // Get item layout for better performance
  const getItemLayout = useCallback((data: T[] | null, index: number) => ({
    length: itemHeight,
    offset: itemHeight * index,
    index,
  }), [itemHeight]);

  // Optimize FlatList props based on optimization level
  const optimizedProps = useMemo(() => {
    const baseProps = {
      ...flatListProps,
      data,
      renderItem: optimizedRenderItem,
      keyExtractor,
      getItemLayout,
      viewabilityConfig,
      maxToRenderPerBatch: optimizationLevel === 'high' ? 5 : optimizationLevel === 'medium' ? 10 : 15,
      windowSize: optimizationLevel === 'high' ? 5 : optimizationLevel === 'medium' ? 10 : 15,
      initialNumToRender: optimizationLevel === 'high' ? 3 : optimizationLevel === 'medium' ? 7 : 10,
      updateCellsBatchingPeriod: optimizationLevel === 'high' ? 100 : optimizationLevel === 'medium' ? 50 : 0,
      removeClippedSubviews: optimizationLevel !== 'low',
      legacyImplementation: optimizationLevel === 'low',
    };

    return baseProps;
  }, [
    flatListProps,
    data,
    optimizedRenderItem,
    keyExtractor,
    getItemLayout,
    viewabilityConfig,
    optimizationLevel,
  ]);

  return (
    <View style={[styles.container, containerStyle]}>
      <FlatList {...optimizedProps} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default VirtualizedList;
export type { VirtualizedListProps };