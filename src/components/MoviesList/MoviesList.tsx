import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Image,
} from 'react-native';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { useDebounce } from '../../hooks/useDebounce';
import { useTheme } from '../../theme';
import { mockMovieData } from '../../utils/mockData';

interface MoviesListProps {
  categoryId?: string;
  showSearch?: boolean;
  onMoviePress?: (movie: any) => void;
}

const MoviesList: React.FC<MoviesListProps> = ({
  categoryId,
  showSearch = true,
  onMoviePress,
}) => {
  const { colors, spacing } = useTheme();

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Use mock data for now
  const displayData = mockMovieData;
  const isLoading = false;
  const error = null;

  // Handle movie press
  const handleMoviePressWrapper = (movie: any) => {
    onMoviePress?.(movie);
  };

  const renderMovieItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.movieItem, { backgroundColor: colors.surface }]}
      onPress={() => handleMoviePressWrapper(item)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.thumbnailUrl || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image' }}
        style={styles.movieThumbnail}
        resizeMode="cover"
      />

      <View style={styles.movieInfo}>
        <Text style={[styles.movieTitle, { color: colors.onSurface }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.movieMeta, { color: colors.textSecondary }]}>
          {item.year} • {item.duration}
        </Text>
        <Text style={[styles.movieDescription, { color: colors.textMuted }]} numberOfLines={2}>
          {item.description}
        </Text>
      </View>

      <TouchableOpacity style={styles.moreButton}>
        <Icon name={ICONS.MORE_VERTICAL} size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSearchBar = () => {
    if (!showSearch) return null;

    return (
      <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
        <Icon name={ICONS.SEARCH} size={20} color={colors.textSecondary} />
        <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>
          Search movies...
        </Text>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name={ICONS.FILM} size={64} color={colors.textMuted} />
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        {debouncedSearchQuery ? 'No movies found' : 'No movies available'}
      </Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        {debouncedSearchQuery
          ? 'Try adjusting your search terms'
          : 'Check back later for new content'
        }
      </Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Icon name={ICONS.ALERT} size={64} color={colors.error} />
      <Text style={[styles.errorTitle, { color: colors.text }]}>
        Something went wrong
      </Text>
      <Text style={[styles.errorSubtitle, { color: colors.textSecondary }]}>
        Failed to load movies
      </Text>
      <TouchableOpacity
        style={[styles.retryButton, { backgroundColor: colors.primary500 }]}
        onPress={handleRefresh}
      >
        <Text style={[styles.retryText, { color: colors.onPrimary }]}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  if (error && !displayData.length) {
    return renderErrorState();
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {renderSearchBar()}

      <FlatList
        data={displayData}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item._ID || item.id?.toString() || Math.random().toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!isLoading ? renderEmptyState() : null}
        ListFooterComponent={
          isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary500} />
              <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                Loading movies...
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  listContainer: {
    padding: 8,
  },
  movieItem: {
    flex: 1,
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  movieThumbnail: {
    width: '100%',
    height: 150,
  },
  movieInfo: {
    padding: 12,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  movieMeta: {
    fontSize: 12,
    marginBottom: 4,
  },
  movieDescription: {
    fontSize: 12,
    lineHeight: 16,
  },
  moreButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    marginTop: 8,
  },
});

export default MoviesList;