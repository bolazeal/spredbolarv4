# RTK Query Integration - Advanced State Management

## Overview

This document outlines the comprehensive RTK Query integration for advanced state management in the Spred Mobile App. RTK Query provides powerful data fetching, caching, and synchronization capabilities that work seamlessly with the existing caching infrastructure.

## Architecture

### Core Components

#### 1. API Slice (`src/services/api.ts`)
The central RTK Query API slice that defines all endpoints and configuration.

```typescript
export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Movies', 'Categories', 'User', 'Playlist', ...],
  endpoints: (builder) => ({
    // Endpoint definitions
  }),
});
```

#### 2. Enhanced Hooks (`src/hooks/useRTKQuery.ts`)
Custom hooks that extend RTK Query with caching integration and performance monitoring.

```typescript
export const useMovies = (params) => {
  // Enhanced with cache integration
  const cacheService = CacheService.getInstance();
  // ... RTK Query logic with caching
};
```

#### 3. Store Integration (`src/store/index.ts`)
Redux store configured with RTK Query middleware and persistence.

```typescript
const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    // other reducers
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
```

## Key Features

### 🔐 Authentication & Token Management

#### Automatic Token Refresh
```typescript
const baseQueryWithAuth: BaseQueryFn = async (args, api, extraOptions) => {
  // Check for 401 errors and refresh tokens automatically
  if (result.error?.status === 401) {
    // Token refresh logic with mutex to prevent race conditions
  }
  return result;
};
```

#### Request Interceptors
- Automatic token attachment to requests
- Environment-specific headers
- Request timeout configuration (15 seconds)

### 📦 Advanced Caching

#### Multi-Level Caching Strategy
1. **RTK Query Cache**: In-memory cache with invalidation
2. **Custom Cache Service**: Persistent caching with TTL
3. **Tag-Based Invalidation**: Granular cache control

#### Cache Integration
```typescript
const useMovies = (params) => {
  const cacheKey = `movies_${JSON.stringify(params)}`;
  const cachedData = cacheService.get(cacheKey);

  const query = useGetMoviesQuery(params, { skip: !!cachedData });

  // Cache successful responses
  useEffect(() => {
    if (query.data && !cachedData) {
      cacheService.set(cacheKey, query.data, 5 * 60 * 1000);
    }
  }, [query.data, cachedData]);

  return {
    ...query,
    data: cachedData || query.data,
    isFromCache: !!cachedData,
  };
};
```

### 🔄 Data Synchronization

#### Tag-Based Cache Invalidation
```typescript
endpoints: (builder) => ({
  getMovies: builder.query({
    query: (params) => ({ url: '/movies', params }),
    providesTags: (result) =>
      result ? [
        ...result.data.map(({ id }) => ({ type: 'Movies', id })),
        { type: 'Movies', id: 'LIST' },
      ] : [{ type: 'Movies', id: 'LIST' }],
  }),

  addMovie: builder.mutation({
    query: (movie) => ({ url: '/movies', method: 'POST', body: movie }),
    invalidatesTags: [{ type: 'Movies', id: 'LIST' }],
  }),
}),
```

#### Optimistic Updates
```typescript
const useOptimisticUpdate = () => {
  const cacheService = CacheService.getInstance();

  const updateCache = (key, updater) => {
    const currentData = cacheService.get(key);
    if (currentData) {
      const updatedData = updater(currentData);
      cacheService.set(key, updatedData);
    }
  };

  return { updateCache, rollbackCache };
};
```

### 🎯 Performance Optimizations

#### Request Deduplication
RTK Query automatically deduplicates identical requests, preventing unnecessary API calls.

#### Background Refetching
```typescript
const query = useGetMoviesQuery(params, {
  pollingInterval: 5 * 60 * 1000, // Poll every 5 minutes
});
```

#### Prefetching
```typescript
const prefetch = usePrefetch();
const handleMoviePress = (movie) => {
  // Prefetch related data
  prefetch.movies({ categoryId: movie.categoryId });
  onMoviePress(movie);
};
```

### 📊 Monitoring & Analytics

#### Performance Tracking
```typescript
import { trackNetworkRequest, trackNetworkResponse } from '../utils/PerformanceMonitor';

const baseQueryWithRetry = retry(baseQuery, {
  maxRetries: 3,
});

// Track all network requests
const result = await baseQueryWithRetry(args, api, extraOptions);
trackNetworkResponse(url, method, result.meta?.response?.status);
```

#### Cache Performance
```typescript
const { data, isFromCache } = useMovies(params);

if (isFromCache) {
  trackCacheHit();
} else {
  trackCacheMiss();
}
```

## API Endpoints

### Movies Management
```typescript
const {
  useGetMoviesQuery,
  useGetMovieByIdQuery,
  useLazyGetMoviesQuery,
} = api;
```

### User Management
```typescript
const {
  useGetCurrentUserQuery,
  useUpdateUserProfileMutation,
} = api;
```

### Content Management
```typescript
const {
  useGetCategoriesQuery,
  useGetWatchHistoryQuery,
  useGetFavoritesQuery,
  useSearchContentQuery,
} = api;
```

### Social Features
```typescript
const {
  useGetUserPlaylistsQuery,
  useCreatePlaylistMutation,
  useGetNotificationsQuery,
  useSubscribeMutation,
} = api;
```

## Usage Examples

### Basic Data Fetching
```typescript
const MoviesScreen = () => {
  const { data, isLoading, error } = useGetMoviesQuery({
    categoryId: 'action',
    limit: 20,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <FlatList
      data={data?.data}
      renderItem={({ item }) => <MovieItem movie={item} />}
    />
  );
};
```

### Advanced Caching with Custom Hooks
```typescript
const MoviesScreen = () => {
  const {
    data,
    isLoading,
    error,
    isFromCache,
    refetch
  } = useMovies({ categoryId: 'action' });

  return (
    <View>
      {isFromCache && <CacheIndicator />}
      <MoviesList
        movies={data}
        onRefresh={refetch}
        isLoading={isLoading}
      />
    </View>
  );
};
```

### Optimistic Updates
```typescript
const AddToFavoritesButton = ({ movieId }) => {
  const [addToFavorites] = useAddToFavoritesMutation();
  const { updateCache } = useOptimisticUpdate();

  const handleAddToFavorites = async () => {
    // Optimistic update
    updateCache('favorites', (favorites) => [...favorites, movieId]);

    try {
      await addToFavorites(movieId);
    } catch (error) {
      // Rollback on error
      updateCache('favorites', (favorites) =>
        favorites.filter(id => id !== movieId)
      );
    }
  };

  return (
    <TouchableOpacity onPress={handleAddToFavorites}>
      <Icon name="favorite" />
    </TouchableOpacity>
  );
};
```

### Search with Debouncing
```typescript
const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { data, isLoading } = useSearch(searchQuery, 300);

  return (
    <View>
      <TextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search movies..."
      />
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <SearchResults results={data} />
      )}
    </View>
  );
};
```

## Error Handling

### Global Error Handling
```typescript
const baseQueryWithAuth: BaseQueryFn = async (args, api, extraOptions) => {
  const result = await baseQueryWithRetry(args, api, extraOptions);

  if (result.error) {
    // Handle different error types
    switch (result.error.status) {
      case 401:
        // Token expired - handled by refresh logic
        break;
      case 403:
        // Permission denied
        api.dispatch(showError('Access denied'));
        break;
      case 500:
        // Server error
        api.dispatch(showError('Server error'));
        break;
      default:
        // Network or other errors
        api.dispatch(showError('Network error'));
    }
  }

  return result;
};
```

### Component-Level Error Handling
```typescript
const { data, error, refetch } = useGetMoviesQuery(params);

useEffect(() => {
  if (error) {
    console.error('Movies query error:', error);
    // Show error UI or retry logic
  }
}, [error]);
```

## Testing

### Testing RTK Query Hooks
```typescript
import { renderHook, waitFor } from '@testing-library/react-native';
import { api } from '../services/api';

describe('useGetMoviesQuery', () => {
  it('should fetch movies successfully', async () => {
    const { result } = renderHook(() => api.useGetMoviesQuery({}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toBeDefined();
  });
});
```

### Mocking API Responses
```typescript
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/movies', (req, res, ctx) => {
    return res(ctx.json({ data: mockMovies }));
  }),
);
```

## Best Practices

### 1. Tag Management
- Use descriptive tag names
- Include both specific IDs and LIST tags
- Invalidate related data when mutations occur

### 2. Cache Strategy
- Cache frequently accessed data
- Use appropriate TTL values
- Implement cache warming for critical data

### 3. Error Handling
- Handle network errors gracefully
- Implement retry logic for transient failures
- Provide user feedback for errors

### 4. Performance
- Use lazy queries for conditional fetching
- Implement prefetching for better UX
- Monitor cache hit rates and adjust strategies

### 5. Type Safety
- Define proper TypeScript interfaces
- Use generated hooks for type safety
- Validate API responses

## Migration Guide

### From Custom API Service
```typescript
// Before
const { data, loading } = useApi('/movies');

// After
const { data, isLoading } = useGetMoviesQuery();
```

### From Redux State
```typescript
// Before
const movies = useSelector(state => state.movies.list);

// After
const { data: movies } = useGetMoviesQuery();
```

## Monitoring & Debugging

### Redux DevTools
RTK Query integrates with Redux DevTools for debugging:
- View query states
- Monitor cache invalidation
- Track mutations

### Performance Monitoring
```typescript
// Track query performance
const { data, isLoading } = useGetMoviesQuery(params, {
  onQueryStarted: () => {
    startPerformanceMetric('movies_query');
  },
  onQueryCompleted: () => {
    endPerformanceMetric('movies_query');
  },
});
```

## Future Enhancements

### Offline Support
- Implement offline queue for mutations
- Cache responses for offline viewing
- Sync when connection restored

### Advanced Caching
- Implement cache compression
- Add cache size limits
- Implement cache warming strategies

### Real-time Updates
- WebSocket integration for real-time data
- Optimistic updates for better UX
- Conflict resolution for concurrent edits

## Conclusion

RTK Query integration provides a robust, scalable solution for state management in the Spred Mobile App. The combination of RTK Query's powerful features with custom caching and performance monitoring creates an enterprise-grade data management system that improves user experience and developer productivity.

Key benefits achieved:
- ✅ Automatic caching and invalidation
- ✅ Optimistic updates and error handling
- ✅ Performance monitoring and analytics
- ✅ Type-safe API interactions
- ✅ Seamless integration with existing architecture
- ✅ Scalable and maintainable codebase