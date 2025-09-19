import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { mockMovieData } from '../../utils/mockData';
import { useDebounce } from '../../hooks/useDebounce';
import CacheService from '../../services/CacheService';
import AnalyticsService from '../../services/AnalyticsService';
import OptimizedImage from '../../components/OptimizedImage/OptimizedImage';

const { width: screenWidth } = Dimensions.get('window');

interface ContentItem {
  _ID: string;
  name: string;
  title: string;
  thumbnailUrl: string;
  backgroundImageUrl?: string;
  description?: string;
  duration?: string;
  categoryId?: string;
  contentTypeId?: string;
}

interface SearchProps {
  allContent?: ContentItem[];
  categories?: any[];
  onContentSelect?: (item: ContentItem) => void;
}

const Search: React.FC<SearchProps> = ({
  allContent = mockMovieData,
  categories = [],
  onContentSelect,
}) => {
  const navigation = useNavigation();

  // Theme colors
  const colors = {
    background: '#343333',
    cardBackground: '#111',
    text: '#FFFFFF',
    textSecondary: '#999',
    border: '#333',
    primary: '#F45303'
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ContentItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory, setSearchHistory] = useState<ContentItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'name' | 'rating'>('relevance');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);
  const [searchFocus, setSearchFocus] = useState(true);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Popular/Trending content for when search is empty
  const [trendingContent, setTrendingContent] = useState<ContentItem[]>([]);
  
  const filterOptions = [
    { id: 'all', label: 'All', icon: ICONS.GRID },
    { id: 'action', label: 'Action', icon: ICONS.PLAY },
    { id: 'comedy', label: 'Comedy', icon: ICONS.MOOD },
    { id: 'drama', label: 'Drama', icon: ICONS.HEART },
    { id: 'horror', label: 'Horror', icon: ICONS.WARNING },
    { id: 'sci-fi', label: 'Sci-Fi', icon: ICONS.ROCKET_LAUNCH },
    { id: 'romance', label: 'Romance', icon: ICONS.FAVORITE },
    { id: 'thriller', label: 'Thriller', icon: ICONS.WARNING },
    { id: 'documentary', label: 'Documentary', icon: ICONS.INFO },
  ];

  const sortOptions = [
    { id: 'relevance', label: 'Most Relevant', icon: ICONS.TRENDING_UP },
    { id: 'date', label: 'Newest', icon: ICONS.CALENDAR_TODAY },
    { id: 'name', label: 'Name', icon: ICONS.SORT },
    { id: 'rating', label: 'Highest Rated', icon: ICONS.STAR },
  ];

  const searchSuggestions = [
    'Action Movies', 'Comedy Shows', 'Horror Films', 'Sci-Fi Series',
    'Marvel Movies', 'DC Comics', 'Anime', 'Documentaries',
    'Thriller Movies', 'Romance Films', 'Adventure Series',
    'African Movies', 'Nollywood Films', 'Spred Originals', 'Live TV'
  ];

  useEffect(() => {
    // Initialize trending content (could be from API)
    if (allContent.length > 0) {
      setTrendingContent(allContent.slice(0, 10));
    }
  }, [allContent]);

  const calculateRelevanceScore = (item: ContentItem, query: string): number => {
    const searchTerm = query.toLowerCase();
    const title = (item.title || item.name || '').toLowerCase();
    const description = (item.description || '').toLowerCase();
    const categoryId = (item.categoryId || '').toLowerCase();
    const contentTypeId = (item.contentTypeId || '').toLowerCase();

    let score = 0;

    // Exact title match gets highest score
    if (title === searchTerm) score += 100;

    // Title starts with search term
    if (title.startsWith(searchTerm)) score += 80;

    // Title contains search term
    if (title.includes(searchTerm)) score += 60;

    // Category or content type matches
    if (categoryId.includes(searchTerm) || contentTypeId.includes(searchTerm)) score += 40;

    // Description contains search term
    if (description.includes(searchTerm)) score += 20;

    // Multiple word matches in title
    const queryWords = searchTerm.split(' ').filter(word => word.length > 0);
    const titleWords = title.split(' ');
    const matches = queryWords.filter(word => titleWords.some(titleWord => titleWord.includes(word)));
    score += matches.length * 10;

    // Boost by popularity (if available)
    const views = (item as any).views || 0;
    const downloads = (item as any).downloads || 0;
    score += Math.log10(views + downloads + 1) * 2;

    return score;
  };

  const performSearch = useCallback(async (query: string, filter: string = selectedFilter) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);

    const cacheKey = `search_${query}_${filter}_${sortBy}`;
    const cached = await CacheService.getInstance().get(cacheKey);

    if (cached) {
      setSearchResults(cached);
      setIsSearching(false);
      return;
    }

    setTimeout(async () => {
      let results = allContent.filter(item => {
        const searchTerm = query.toLowerCase();
        const title = (item.title || item.name || '').toLowerCase();
        const description = (item.description || '').toLowerCase();
        const categoryId = (item.categoryId || '').toLowerCase();
        const contentTypeId = (item.contentTypeId || '').toLowerCase();

        return title.includes(searchTerm) ||
               description.includes(searchTerm) ||
               categoryId.includes(searchTerm) ||
               contentTypeId.includes(searchTerm);
      });

      // Apply genre filter
      if (filter !== 'all') {
        results = results.filter(item => {
          const genre = (item as any).genreId?.toLowerCase() || '';
          const description = (item.description || '').toLowerCase();

          switch (filter) {
            case 'action':
              return genre.includes('action') || description.includes('action');
            case 'comedy':
              return genre.includes('comedy') || description.includes('comedy');
            case 'drama':
              return genre.includes('drama') || description.includes('drama');
            case 'horror':
              return genre.includes('horror') || description.includes('horror');
            case 'sci-fi':
              return genre.includes('sci-fi') || genre.includes('science') || description.includes('sci-fi');
            case 'romance':
              return genre.includes('romance') || description.includes('romance');
            case 'thriller':
              return genre.includes('thriller') || description.includes('thriller');
            case 'documentary':
              return genre.includes('documentary') || description.includes('documentary');
            default:
              return true;
          }
        });
      }

      // Calculate relevance scores and sort
      results = results.map(item => ({
        ...item,
        relevanceScore: calculateRelevanceScore(item, query)
      }));

      // Apply sorting
      results.sort((a, b) => {
        switch (sortBy) {
          case 'date':
            return ((b as any).addedAt || 0) - ((a as any).addedAt || 0);
          case 'name':
            return (a.title || a.name || '').localeCompare(b.title || b.name || '');
          case 'rating':
            return ((b as any).rating || 0) - ((a as any).rating || 0);
          case 'relevance':
          default:
            return (b.relevanceScore || 0) - (a.relevanceScore || 0);
        }
      });

      await CacheService.getInstance().set(cacheKey, results, 300000);
      AnalyticsService.getInstance().trackSearch(query, results.length);

      setSearchResults(results);
      setIsSearching(false);
    }, 300);
  }, [allContent, selectedFilter, sortBy]);

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };
  
  useEffect(() => {
    if (debouncedSearchQuery.trim()) {
      performSearch(debouncedSearchQuery);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearchQuery, performSearch]);
  
  const handleFilterChange = (filterId: string) => {
    setSelectedFilter(filterId);
    setShowFilters(false);
    if (searchQuery.trim()) {
      performSearch(searchQuery, filterId);
    }
  };

  const handleSortChange = (sortId: string) => {
    setSortBy(sortId as any);
    setShowSortMenu(false);
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      // Add to recent searches
      const updatedRecent = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
      setRecentSearches(updatedRecent);
    }
  };

  const startVoiceSearch = () => {
    setVoiceSearchActive(true);
    // Simulate voice search - in real app, this would use speech recognition
    setTimeout(() => {
      setVoiceSearchActive(false);
      setSearchQuery('action movies');
      performSearch('action movies');
    }, 2000);
  };

  const clearSearchHistory = () => {
    setRecentSearches([]);
    setSearchHistory([]);
  };

  const getSearchType = (item: ContentItem): string => {
    if ((item as any).isLive) return 'Live';
    if ((item as any).duration && (item as any).duration.includes('episode')) return 'Series';
    return 'Movie';
  };

  const handleContentPress = (item: ContentItem) => {
    if (onContentSelect) {
      onContentSelect(item);
    } else {
      (navigation as any).navigate('PlayVideos', { item });
    }
    
    // Add to search history
    setSearchHistory(prev => [item, ...prev.filter(h => h._ID !== item._ID)].slice(0, 10));
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const renderSearchItem = ({ item }: { item: ContentItem }) => (
    <TouchableOpacity
      style={styles.searchItem}
      onPress={() => handleContentPress(item)}
      activeOpacity={0.8}
    >
      <OptimizedImage
        source={{
                        uri: item.thumbnailUrl || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                      }}
        style={[styles.searchItemImage, { backgroundColor: colors.cardBackground }]}
      />
      <View style={styles.searchItemInfo}>
        <View style={styles.searchItemHeader}>
          <CustomText
            style={[styles.searchItemTitle, { color: colors.text }]}
            fontWeight="medium"
            numberOfLines={2}
          >
            {item.title || item.name}
          </CustomText>
          <View style={styles.searchItemMeta}>
            {(item as any).rating && (
              <View style={styles.ratingContainer}>
                <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                <CustomText style={[styles.ratingText, { color: colors.textSecondary }]} fontSize={12}>
                  {(item as any).rating}
                </CustomText>
              </View>
            )}
            <CustomText style={[styles.searchItemType, { color: colors.textSecondary }]} fontSize={11}>
              {getSearchType(item)}
            </CustomText>
          </View>
        </View>
        {item.description && (
          <CustomText
            style={[styles.searchItemDescription, { color: colors.textSecondary }]}
            numberOfLines={2}
            fontSize={12}
          >
            {item.description}
          </CustomText>
        )}
        <View style={styles.searchItemStats}>
          {(item as any).duration && (
            <CustomText style={[styles.searchItemDuration, { color: colors.textSecondary }]} fontSize={11}>
              {(item as any).duration}
            </CustomText>
          )}
          {(item as any).year && (
            <CustomText style={[styles.searchItemYear, { color: colors.textSecondary }]} fontSize={11}>
              {(item as any).year}
            </CustomText>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderRecentSearch = (search: string, index: number) => (
    <TouchableOpacity
      key={index}
      style={[styles.recentSearchItem, { backgroundColor: colors.cardBackground }]}
      onPress={() => handleSearchChange(search)}
      activeOpacity={0.7}
    >
      <Icon name={ICONS.CLOCK} size={16} color={colors.textSecondary} />
      <CustomText
        style={[styles.recentSearchText, { color: colors.text }]}
        numberOfLines={1}
      >
        {search}
      </CustomText>
    </TouchableOpacity>
  );

  const renderTrendingItem = ({ item }: { item: ContentItem }) => (
    <TouchableOpacity
      style={styles.trendingItem}
      onPress={() => handleContentPress(item)}
      activeOpacity={0.8}
    >
      <OptimizedImage
        source={{
                        uri: item.thumbnailUrl || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                      }}
        style={[styles.trendingImage, { backgroundColor: colors.cardBackground }]}
      />
      <CustomText
        style={[styles.trendingTitle, { color: colors.text }]}
        fontSize={12}
        numberOfLines={2}
      >
        {item.title || item.name}
      </CustomText>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      
      {/* Search Header */}
      <View style={[styles.searchHeader, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name={ICONS.ARROW_LEFT} size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={[styles.searchInputContainer, { backgroundColor: colors.cardBackground }]}>
          <Icon name={ICONS.SEARCH} size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search movies, series, originals..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={handleSearchChange}
            onSubmitEditing={handleSearchSubmit}
            autoFocus={searchFocus}
          />
          {voiceSearchActive ? (
            <View style={styles.voiceSearchIndicator}>
              <Icon name={ICONS.MIC} size={16} color="#FF6B35" />
              <CustomText style={styles.voiceSearchText} fontSize={12} color="#FF6B35">Listening...</CustomText>
            </View>
          ) : (
            searchQuery.length > 0 && (
              <TouchableOpacity onPress={clearSearch} activeOpacity={0.7}>
                <Icon name={ICONS.X} size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            )
          )}
        </View>

        <TouchableOpacity
          style={[styles.voiceButton, voiceSearchActive && styles.voiceButtonActive]}
          onPress={startVoiceSearch}
          activeOpacity={0.7}
        >
          <Icon name={ICONS.MIC} size={20} color={voiceSearchActive ? "#FFFFFF" : colors.text} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.cardBackground }]}
          onPress={() => setShowFilters(!showFilters)}
          activeOpacity={0.7}
        >
          <Icon name={ICONS.FILTER} size={20} color={colors.text} />
        </TouchableOpacity>
      </View>
      
      {/* Filter Options */}
      {showFilters && (
        <View style={[styles.filtersContainer, { backgroundColor: colors.cardBackground }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersList}>
            {filterOptions.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: selectedFilter === filter.id ? '#FF6B35' : 'transparent',
                    borderColor: selectedFilter === filter.id ? '#FF6B35' : colors.border,
                  }
                ]}
                onPress={() => handleFilterChange(filter.id)}
                activeOpacity={0.7}
              >
                <Icon 
                  name={filter.icon} 
                  size={16} 
                  color={selectedFilter === filter.id ? '#FFFFFF' : colors.text} 
                />
                <CustomText
                  style={{
                    color: selectedFilter === filter.id ? '#FFFFFF' : colors.text,
                    fontSize: 14,
                    fontWeight: selectedFilter === filter.id ? 'bold' : 'normal',
                  }}
                >
                  {filter.label}
                </CustomText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Sort Menu */}
      {searchQuery.length > 0 && showSortMenu && (
        <View style={[styles.sortMenuContainer, { backgroundColor: colors.cardBackground }]}>
          <CustomText style={[styles.sortMenuTitle, { color: colors.text }]} fontSize={14} fontWeight="600">
            Sort Results
          </CustomText>
          <View style={styles.sortOptionsList}>
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.sortOptionItem,
                  sortBy === option.id && { backgroundColor: colors.primary }
                ]}
                onPress={() => handleSortChange(option.id)}
                activeOpacity={0.7}
              >
                <Icon
                  name={option.icon}
                  size={16}
                  color={sortBy === option.id ? "#FFFFFF" : colors.text}
                />
                <CustomText
                  style={[
                    styles.sortOptionText,
                    { color: sortBy === option.id ? "#FFFFFF" : colors.text }
                  ]}
                  fontSize={14}
                >
                  {option.label}
                </CustomText>
                {sortBy === option.id && (
                  <Icon name={ICONS.CHECK} size={16} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Search Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {searchQuery.length === 0 ? (
          <View>
            {/* Search Suggestions */}
            <View style={styles.section}>
              <CustomText
                style={[styles.sectionTitle, { color: colors.text }]}
                fontWeight="600"
                fontSize={16}
              >
                Popular Searches
              </CustomText>
              <View style={styles.suggestionsContainer}>
                {searchSuggestions.slice(0, 6).map((suggestion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[styles.suggestionChip, { backgroundColor: colors.cardBackground }]}
                    onPress={() => handleSearchChange(suggestion)}
                    activeOpacity={0.7}
                  >
                    <Icon name={ICONS.SEARCH} size={14} color={colors.textSecondary} />
                    <CustomText
                      style={[styles.suggestionText, { color: colors.text }]}
                      fontSize={14}
                    >
                      {suggestion}
                    </CustomText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <CustomText
                  style={[styles.sectionTitle, { color: colors.text }]}
                  fontWeight="600"
                  fontSize={16}
                >
                  Recent Searches
                </CustomText>
                <View style={styles.recentSearchesContainer}>
                  {recentSearches.map((search, index) => renderRecentSearch(search, index))}
                </View>
              </View>
            )}

            {/* Trending Content */}
            <View style={styles.section}>
              <CustomText
                style={[styles.sectionTitle, { color: colors.text }]}
                fontWeight="bold"
                fontSize={16}
              >
                Trending Now
              </CustomText>
              <FlatList
                data={trendingContent}
                renderItem={renderTrendingItem}
                keyExtractor={(item) => item._ID}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.trendingList}
                ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
              />
            </View>
          </View>
        ) : (
          <View style={styles.searchResultsContainer}>
            {isSearching ? (
              <View style={styles.loadingContainer}>
                <CustomText style={{ color: colors.textSecondary, textAlign: 'center' }}>
                  Searching...
                </CustomText>
              </View>
            ) : searchResults.length > 0 ? (
              <View>
                {/* Results Header */}
                <View style={styles.resultsHeader}>
                  <CustomText style={[styles.resultsCount, { color: colors.textSecondary }]} fontSize={14}>
                    {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                  </CustomText>
                  <TouchableOpacity
                    style={styles.sortButton}
                    onPress={() => setShowSortMenu(!showSortMenu)}
                  >
                    <Icon name={sortBy === 'relevance' ? ICONS.TRENDING_UP : sortBy === 'date' ? ICONS.CALENDAR_TODAY : sortBy === 'name' ? ICONS.SORT : ICONS.STAR} size={14} color={colors.textSecondary} />
                    <CustomText style={[styles.sortButtonText, { color: colors.textSecondary }]} fontSize={12}>
                      {sortBy === 'relevance' ? 'Relevance' : sortBy === 'date' ? 'Newest' : sortBy === 'name' ? 'Name' : 'Rating'}
                    </CustomText>
                    <Icon name={showSortMenu ? ICONS.KEYBOARD_ARROW_UP : ICONS.KEYBOARD_ARROW_DOWN} size={14} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={searchResults}
                  renderItem={renderSearchItem}
                  keyExtractor={(item) => item._ID}
                  showsVerticalScrollIndicator={false}
                  ItemSeparatorComponent={() => <View style={styles.searchItemSeparator} />}
                />
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Icon name={ICONS.SEARCH} size={48} color={colors.textSecondary} />
                <CustomText style={[styles.emptyTitle, { color: colors.text }]} fontSize={18} fontWeight="600">
                  No Results Found
                </CustomText>
                <CustomText style={[styles.emptyMessage, { color: colors.textSecondary }]} fontSize={14}>
                  No content found for "{searchQuery}". Try different keywords or filters.
                </CustomText>
                <View style={styles.emptyStateSuggestions}>
                  {searchSuggestions.slice(0, 3).map((suggestion, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[styles.suggestionChip, { backgroundColor: colors.cardBackground }]}
                      onPress={() => handleSearchChange(suggestion)}
                      activeOpacity={0.7}
                    >
                      <CustomText style={[styles.suggestionText, { color: colors.text }]} fontSize={12}>
                        {suggestion}
                      </CustomText>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  backButton: {
    padding: 4,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'System',
  },
  voiceButton: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#2a2a2a',
  },
  voiceButtonActive: {
    backgroundColor: '#FF6B35',
  },
  voiceSearchIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  voiceSearchText: {
    fontSize: 10,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  recentSearchesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recentSearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  recentSearchText: {
    fontSize: 14,
  },
  trendingList: {
    paddingHorizontal: 0,
  },
  trendingItem: {
    width: 120,
  },
  trendingImage: {
    width: 120,
    height: 180,
    borderRadius: 8,
    marginBottom: 8,
  },
  trendingTitle: {
    textAlign: 'center',
    lineHeight: 16,
  },
  searchResultsContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    gap: 12,
  },
  searchItemImage: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },
  searchItemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  searchItemTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  searchItemDescription: {
    lineHeight: 16,
  },
  searchItemSeparator: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 8,
  },
  loadingContainer: {
    paddingTop: 20,
  },
  filterButton: {
    padding: 12,
    borderRadius: 12,
  },
  filtersContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  filtersList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 6,
  },
  suggestionText: {
    fontSize: 14,
  },
  resultsCount: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    textAlign: 'center',
    lineHeight: 20,
  },
  sortMenuContainer: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  sortMenuTitle: {
    marginBottom: 12,
  },
  sortOptionsList: {
    gap: 8,
  },
  sortOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 12,
  },
  sortOptionText: {
    flex: 1,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    gap: 4,
  },
  sortButtonText: {
    fontSize: 12,
  },
  searchItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  searchItemMeta: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 10,
  },
  searchItemType: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 10,
    marginTop: 2,
  },
  searchItemStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  searchItemDuration: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  searchItemYear: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  emptyStateSuggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
    justifyContent: 'center',
  },
});

export default Search;