import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import AppBar from '../../AppBar/AppBar';

const Library = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { allContent = [], categories = [] } = route.params || {};
  
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredContent = useMemo(() => {
    if (selectedFilter === 'all') return allContent;
    if (selectedFilter === 'original') {
      return allContent.filter((item: any) => 
        item.isOriginal || 
        item.producer?.toLowerCase().includes('spred') ||
        item.tags?.some((tag: string) => tag.toLowerCase().includes('original'))
      );
    }
    if (selectedFilter === 'movies') {
      return allContent.filter((item: any) => 
        item.contentTypeId === 'type1' || item.type === 'movie'
      );
    }
    if (selectedFilter === 'series') {
      return allContent.filter((item: any) => 
        item.contentTypeId === 'type2' || item.type === 'series'
      );
    }
    
    const category = categories.find((cat: any) => cat._ID === selectedFilter);
    if (category) {
      return allContent.filter((item: any) => item.categoryId === category._ID);
    }
    
    return allContent;
  }, [selectedFilter, allContent, categories]);

  const filters = [
    { id: 'all', label: 'All Content' },
    { id: 'original', label: 'Originals' },
    { id: 'movies', label: 'Movies' },
    { id: 'series', label: 'Series' },
    ...categories.map((cat: any) => ({ id: cat._ID, label: cat.name }))
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <AppBar 
        title="Library"
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
        onSearchPress={() => (navigation as any).navigate('Search', { 
          allContent,
          categories
        })}
      />

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterTab,
              selectedFilter === filter.id && styles.activeFilterTab
            ]}
            onPress={() => setSelectedFilter(filter.id)}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === filter.id && styles.activeFilterText
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        numColumns={2}
        data={filteredContent}
        keyExtractor={(item, index) => item._ID || `library-${index}`}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => (navigation as any).navigate('PlayDownloadedVideo', { movie: item })}
            style={styles.contentCard}
          >
            <View style={styles.thumbnail}>
              <Text style={styles.thumbnailIcon}>
                {selectedFilter === 'original' ? '🎬' : 
                 selectedFilter === 'movies' ? '🎬' :
                 selectedFilter === 'series' ? '📺' : '🎥'}
              </Text>
              <Text style={styles.thumbnailLabel}>
                {item.contentTypeId === 'type1' ? 'Movie' :
                 item.contentTypeId === 'type2' ? 'Series' :
                 item.isOriginal ? 'Original' : 'Video'}
              </Text>
            </View>
            <View style={styles.contentInfo}>
              <Text style={styles.contentTitle} numberOfLines={2}>
                {item.title || item.name}
              </Text>
              <Text style={styles.contentMeta}>
                {item.year || '2024'} • {item.duration || item.episodes || 'HD'}
              </Text>
              {item.isOriginal && (
                <Text style={styles.originalBadge}>SPRED ORIGINAL</Text>
              )}
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyTitle}>No Content Found</Text>
            <Text style={styles.emptyMessage}>
              No videos available in this category.
            </Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  filterContainer: {
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 12,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeFilterTab: {
    backgroundColor: '#FF6B35',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  contentCard: {
    flex: 1,
    margin: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  thumbnail: {
    height: 200,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  thumbnailLabel: {
    color: '#FF6B35',
    fontSize: 12,
    fontWeight: '600',
  },
  contentInfo: {
    padding: 12,
  },
  contentTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  contentMeta: {
    color: '#B0B0B0',
    fontSize: 12,
    marginBottom: 4,
  },
  originalBadge: {
    color: '#FF6B35',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptyMessage: {
    color: '#B0B0B0',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default Library;