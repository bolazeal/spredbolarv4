/**
 * Category Service
 *
 * Handles all category-related API operations including content fetching,
 * search, and statistics. Provides fallback to mock data for development.
 *
 * @author SPRED Development Team
 * @version 1.0.0
 */

import ApiService from './ApiService';

/**
 * Represents a content item within a category
 */
export interface CategoryItem {
  /** Unique identifier for the content item */
  id: string;
  /** Title of the content */
  title: string;
  /** Optional description */
  description?: string;
  /** Thumbnail image URL */
  thumbnailUrl?: string;
  /** Duration in minutes (e.g., "120m") */
  duration?: string;
  /** Number of views */
  views?: number;
  /** Rating out of 5 */
  rating?: number;
  /** Release date in ISO format */
  releaseDate?: string;
  /** Content genre */
  genre?: string;
  /** Uploader information */
  uploader?: {
    name: string;
    avatar?: string;
  };
}

/**
 * Response structure for category API calls
 */
export interface CategoryResponse {
  /** Whether the request was successful */
  success: boolean;
  /** Array of category items */
  data: CategoryItem[];
  /** Total number of items available */
  totalCount: number;
  /** Whether more items are available for pagination */
  hasMore: boolean;
  /** Error message if request failed */
  error?: string;
}

/**
 * Singleton service for managing category operations
 */
class CategoryService {
  private static instance: CategoryService;
  private apiService: typeof ApiService;

  private constructor() {
    this.apiService = ApiService;
  }

  /**
   * Get singleton instance of CategoryService
   * @returns CategoryService instance
   */
  public static getInstance(): CategoryService {
    if (!CategoryService.instance) {
      CategoryService.instance = new CategoryService();
    }
    return CategoryService.instance;
  }

  /**
   * Fetch content for a specific category
   * @param categoryId - The category identifier
   * @param page - Page number for pagination (default: 1)
   * @param limit - Number of items per page (default: 20)
   * @param sortBy - Sort criteria (default: 'popular')
   * @returns Promise<CategoryResponse>
   */
  async getCategoryContent(
    categoryId: string,
    page: number = 1,
    limit: number = 20,
    sortBy: string = 'popular'
  ): Promise<CategoryResponse> {
    try {
      const endpoint = `/categories/${categoryId}/content`;
      const params = {
        page,
        limit,
        sortBy,
      };

      // Reduce retries in development to fail faster
      const maxRetries = __DEV__ ? 1 : 3;

      const response = await this.apiService.getInstance().request(
        {
          method: 'GET',
          url: endpoint,
          params,
        },
        true, // Use authentication
        maxRetries
      );

      return {
        success: true,
        data: response.data || [],
        totalCount: response.totalCount || 0,
        hasMore: response.hasMore || false,
      };
    } catch (error: any) {
      // In development, log error but don't spam console
      if (__DEV__) {
        console.log(`📱 CategoryService: API unavailable for ${categoryId}, using mock data`);
      }

      // Return mock data for development/demo purposes
      return this.getMockCategoryData(categoryId, page, limit);
    }
  }

  /**
   * Search within a specific category
   * @param categoryId - The category identifier
   * @param query - Search query
   * @param page - Page number for pagination
   * @param limit - Number of items per page
   * @returns Promise<CategoryResponse>
   */
  async searchInCategory(
    categoryId: string,
    query: string,
    page: number = 1,
    limit: number = 20
  ): Promise<CategoryResponse> {
    try {
      const endpoint = `/categories/${categoryId}/search`;
      const params = {
        q: query,
        page,
        limit,
      };

      const response = await this.apiService.getInstance().request(
        {
          method: 'GET',
          url: endpoint,
          params,
        },
        true
      );

      return {
        success: true,
        data: response.data || [],
        totalCount: response.totalCount || 0,
        hasMore: response.hasMore || false,
      };
    } catch (error: any) {
      console.error('CategoryService - searchInCategory error:', error);

      // Return filtered mock data
      return this.getMockSearchData(categoryId, query, page, limit);
    }
  }

  /**
   * Get category statistics
   * @param categoryId - The category identifier
   * @returns Promise with category stats
   */
  async getCategoryStats(categoryId: string): Promise<{
    success: boolean;
    stats?: {
      totalItems: number;
      totalViews: number;
      averageRating: number;
      lastUpdated: string;
    };
    error?: string;
  }> {
    try {
      const endpoint = `/categories/${categoryId}/stats`;

      const response = await this.apiService.getInstance().request(
        {
          method: 'GET',
          url: endpoint,
        },
        false // No auth required for stats
      );

      return {
        success: true,
        stats: response,
      };
    } catch (error: any) {
      console.error('CategoryService - getCategoryStats error:', error);

      return {
        success: false,
        error: error.message || 'Failed to fetch category statistics',
      };
    }
  }

  /**
   * Get all available categories with their metadata
   * @returns Promise with categories list and metadata
   */
  async getAllCategories(): Promise<{
    success: boolean;
    categories?: Array<{
      id: string;
      name: string;
      displayName: string;
      icon: string;
      color: string;
      description?: string;
      itemCount: number;
    }>;
    error?: string;
  }> {
    try {
      const endpoint = '/categories';
      const response = await this.apiService.getInstance().request(
        { method: 'GET', url: endpoint },
        false // No caching for category list
      );

      return {
        success: true,
        categories: response || [],
      };
    } catch (error: any) {
      // Return static category list for development
      return {
        success: true,
        categories: [
          { id: 'ORIGINAL', name: 'ORIGINAL', displayName: 'Original Content', icon: 'star', color: '#F45303', description: 'Exclusive original content', itemCount: 150 },
          { id: 'MOVIES', name: 'MOVIES', displayName: 'Movies', icon: 'play-circle-filled', color: '#2196F3', description: 'Feature films and cinematic experiences', itemCount: 500 },
          { id: 'SERIES', name: 'SERIES', displayName: 'TV Series', icon: 'live-tv', color: '#9C27B0', description: 'Binge-worthy series and shows', itemCount: 200 },
          { id: 'SKIT', name: 'SKIT', displayName: 'Comedy Skits', icon: 'video-library', color: '#FF9800', description: 'Hilarious comedy skits and shorts', itemCount: 300 },
          { id: 'DRAMA', name: 'DRAMA', displayName: 'Drama', icon: 'movie', color: '#E91E63', description: 'Emotional stories and dramatic content', itemCount: 180 },
          { id: 'DOCUMENTARY', name: 'DOCUMENTARY', displayName: 'Documentaries', icon: 'article', color: '#4CAF50', description: 'Educational and informative documentaries', itemCount: 120 },
          { id: 'SERMON', name: 'SERMON', displayName: 'Sermons', icon: 'article', color: '#795548', description: 'Spiritual messages and teachings', itemCount: 90 },
          { id: 'COMEDY', name: 'COMEDY', displayName: 'Comedy', icon: 'mood', color: '#FF5722', description: 'Laugh-out-loud comedy content', itemCount: 250 },
          { id: 'ACTION', name: 'ACTION', displayName: 'Action', icon: 'speed', color: '#F44336', description: 'High-octane action and adventure', itemCount: 320 },
          { id: 'ROMANCE', name: 'ROMANCE', displayName: 'Romance', icon: 'favorite', color: '#E91E63', description: 'Love stories and romantic content', itemCount: 160 },
          { id: 'HORROR', name: 'HORROR', displayName: 'Horror', icon: 'warning', color: '#9C27B0', description: 'Thrilling horror and suspense', itemCount: 140 },
          { id: 'ANIMATION', name: 'ANIMATION', displayName: 'Animation', icon: 'video-library', color: '#3F51B5', description: 'Animated content for all ages', itemCount: 200 },
        ],
      };
    }
  }

  /**
   * Generate mock data for development when API is unavailable
   * @param categoryId - Category identifier
   * @param page - Current page number
   * @param limit - Items per page
   * @returns Mock category response
   */
  private getMockCategoryData(categoryId: string, page: number, limit: number): CategoryResponse {
    const startIndex = (page - 1) * limit;
    const mockItems: CategoryItem[] = [];

    for (let i = 0; i < limit; i++) {
      const index = startIndex + i;
      mockItems.push({
        id: `${categoryId.toLowerCase()}_${index + 1}`,
        title: `${categoryId} Content ${index + 1}`,
        description: `Sample ${categoryId.toLowerCase()} content for development testing.`,
        thumbnailUrl: `https://via.placeholder.com/300x200/333333/ffffff?text=${categoryId}+${index + 1}`,
        duration: `${Math.floor(Math.random() * 120) + 10}m`,
        views: Math.floor(Math.random() * 100000),
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        releaseDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        genre: categoryId,
        uploader: {
          name: `Creator ${index + 1}`,
          avatar: `https://via.placeholder.com/50x50/666666/ffffff?text=C${index + 1}`,
        },
      });
    }

    return {
      success: true,
      data: mockItems,
      totalCount: 1000,
      hasMore: startIndex + limit < 1000,
    };
  }

  /**
   * Mock search data generator
   */
  private getMockSearchData(categoryId: string, query: string, page: number, limit: number): CategoryResponse {
    const mockData = this.getMockCategoryData(categoryId, page, limit);

    // Filter items that contain the search query
    const filteredData = mockData.data.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description?.toLowerCase().includes(query.toLowerCase())
    );

    return {
      ...mockData,
      data: filteredData,
      totalCount: filteredData.length,
      hasMore: false,
    };
  }
}

export default CategoryService;