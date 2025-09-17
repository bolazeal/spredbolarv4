import {
  BaseQueryFn,
  FetchArgs,
  createApi,
  fetchBaseQuery,
  FetchBaseQueryError,
  retry,
} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import environmentService from '../config/environment';

// Simple mutex implementation without external dependency
class Mutex {
  private locked = false;
  private waiting: (() => void)[] = [];

  async acquire(): Promise<() => void> {
    return new Promise((resolve) => {
      if (!this.locked) {
        this.locked = true;
        resolve(() => this.release());
      } else {
        this.waiting.push(() => {
          this.locked = true;
          resolve(() => this.release());
        });
      }
    });
  }

  release(): void {
    this.locked = false;
    if (this.waiting.length > 0) {
      const next = this.waiting.shift();
      next?.();
    }
  }

  async waitForUnlock(): Promise<void> {
    if (!this.locked) return;
    return new Promise((resolve) => {
      this.waiting.push(resolve);
    });
  }

  isLocked(): boolean {
    return this.locked;
  }
}

// Create a mutex to prevent multiple refresh token requests
const mutex = new Mutex();

// Enhanced base query with authentication and error handling
const baseQuery = fetchBaseQuery({
  baseUrl: environmentService.apiConfig.baseUrl,
  prepareHeaders: async (headers, { getState }) => {
    // Add auth token if available
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }

    // Add required headers from environment
    const apiConfig = environmentService.apiConfig;
    headers.set('mobileAppByPassIVAndKey', apiConfig.headers.mobileAppByPassIVAndKey);
    headers.set('username', apiConfig.headers.username);
    headers.set('password', apiConfig.headers.password);
    headers.set('Content-Type', 'application/json');

    return headers;
  },
  timeout: 15000, // 15 second timeout
});

// Enhanced base query with retry logic and token refresh
const baseQueryWithRetry = retry(baseQuery, {
  maxRetries: 3,
});

const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Wait for any ongoing token refresh
  await mutex.waitForUnlock();

  let result = await baseQueryWithRetry(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Check if we're already trying to refresh
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        // Try to refresh the token
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        if (refreshToken) {
          const refreshResult = await baseQuery(
            {
              url: '/auth/refresh',
              method: 'POST',
              body: { refreshToken },
            },
            api,
            extraOptions
          );

          if (refreshResult.data) {
            // Store new tokens
            const data = refreshResult.data as { accessToken: string; refreshToken: string };
            await AsyncStorage.setItem('userToken', data.accessToken);
            await AsyncStorage.setItem('refreshToken', data.refreshToken);

            // Retry the original request
            result = await baseQueryWithRetry(args, api, extraOptions);
          } else {
            // Refresh failed, logout user
            await AsyncStorage.multiRemove(['userToken', 'refreshToken', 'userData']);
            // You might want to dispatch a logout action here
          }
        }
      } finally {
        release();
      }
    } else {
      // Wait for the ongoing refresh to complete
      await mutex.waitForUnlock();
      result = await baseQueryWithRetry(args, api, extraOptions);
    }
  }

  return result;
};

// Create the main API slice
export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: [
    'Movies',
    'Categories',
    'ContentTypes',
    'User',
    'Playlist',
    'WatchHistory',
    'Favorites',
    'Subscriptions',
    'Notifications',
  ],
  endpoints: (builder) => ({
    // Movies endpoints
    getMovies: builder.query({
      query: (params = {}) => ({
        url: '/movies',
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }: { id: string }) => ({ type: 'Movies' as const, id })),
              { type: 'Movies', id: 'LIST' },
            ]
          : [{ type: 'Movies', id: 'LIST' }],
    }),

    getMovieById: builder.query({
      query: (id) => `/movies/${id}`,
      providesTags: (result, error, id) => [{ type: 'Movies', id }],
    }),

    // Categories endpoints
    getCategories: builder.query({
      query: () => '/categories',
      providesTags: [{ type: 'Categories', id: 'LIST' }],
    }),

    getCategoryById: builder.query({
      query: (id) => `/categories/${id}`,
      providesTags: (result, error, id) => [{ type: 'Categories', id }],
    }),

    // Content Types endpoints
    getContentTypes: builder.query({
      query: () => '/content-types',
      providesTags: [{ type: 'ContentTypes', id: 'LIST' }],
    }),

    // User endpoints
    getCurrentUser: builder.query({
      query: () => '/user/profile',
      providesTags: ['User'],
    }),

    updateUserProfile: builder.mutation({
      query: (userData) => ({
        url: '/user/profile',
        method: 'PUT',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),

    // Playlist endpoints
    getUserPlaylists: builder.query({
      query: () => '/playlists',
      providesTags: ['Playlist'],
    }),

    getPlaylistById: builder.query({
      query: (id) => `/playlists/${id}`,
      providesTags: (result, error, id) => [{ type: 'Playlist', id }],
    }),

    createPlaylist: builder.mutation({
      query: (playlist) => ({
        url: '/playlists',
        method: 'POST',
        body: playlist,
      }),
      invalidatesTags: ['Playlist'],
    }),

    updatePlaylist: builder.mutation({
      query: ({ id, ...playlist }) => ({
        url: `/playlists/${id}`,
        method: 'PUT',
        body: playlist,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Playlist', id },
        'Playlist',
      ],
    }),

    deletePlaylist: builder.mutation({
      query: (id) => ({
        url: `/playlists/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Playlist'],
    }),

    // Watch History endpoints
    getWatchHistory: builder.query({
      query: (params = {}) => ({
        url: '/watch-history',
        params,
      }),
      providesTags: ['WatchHistory'],
    }),

    addToWatchHistory: builder.mutation({
      query: (videoData) => ({
        url: '/watch-history',
        method: 'POST',
        body: videoData,
      }),
      invalidatesTags: ['WatchHistory'],
    }),

    // Favorites endpoints
    getFavorites: builder.query({
      query: () => '/favorites',
      providesTags: ['Favorites'],
    }),

    addToFavorites: builder.mutation({
      query: (videoId) => ({
        url: '/favorites',
        method: 'POST',
        body: { videoId },
      }),
      invalidatesTags: ['Favorites'],
    }),

    removeFromFavorites: builder.mutation({
      query: (videoId) => ({
        url: '/favorites',
        method: 'DELETE',
        body: { videoId },
      }),
      invalidatesTags: ['Favorites'],
    }),

    // Search endpoints
    searchContent: builder.query({
      query: (query) => ({
        url: '/search',
        params: { q: query },
      }),
      providesTags: (result, error, query) => [
        { type: 'Movies', id: `search-${query}` },
      ],
    }),

    // Notifications endpoints
    getNotifications: builder.query({
      query: (params = {}) => ({
        url: '/notifications',
        params,
      }),
      providesTags: ['Notifications'],
    }),

    markNotificationAsRead: builder.mutation({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: 'PUT',
      }),
      invalidatesTags: ['Notifications'],
    }),

    // Subscription endpoints
    getSubscriptions: builder.query({
      query: () => '/subscriptions',
      providesTags: ['Subscriptions'],
    }),

    subscribe: builder.mutation({
      query: (subscriptionData) => ({
        url: '/subscriptions',
        method: 'POST',
        body: subscriptionData,
      }),
      invalidatesTags: ['Subscriptions'],
    }),

    unsubscribe: builder.mutation({
      query: (subscriptionId) => ({
        url: `/subscriptions/${subscriptionId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Subscriptions'],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetMoviesQuery,
  useGetMovieByIdQuery,
  useGetCategoriesQuery,
  useGetCategoryByIdQuery,
  useGetContentTypesQuery,
  useGetCurrentUserQuery,
  useUpdateUserProfileMutation,
  useGetUserPlaylistsQuery,
  useGetPlaylistByIdQuery,
  useCreatePlaylistMutation,
  useUpdatePlaylistMutation,
  useDeletePlaylistMutation,
  useGetWatchHistoryQuery,
  useAddToWatchHistoryMutation,
  useGetFavoritesQuery,
  useAddToFavoritesMutation,
  useRemoveFromFavoritesMutation,
  useSearchContentQuery,
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useGetSubscriptionsQuery,
  useSubscribeMutation,
  useUnsubscribeMutation,
  useLazyGetMoviesQuery,
  useLazyGetCategoriesQuery,
  useLazySearchContentQuery,
} = api;

// Export the API instance for store configuration
export default api;
