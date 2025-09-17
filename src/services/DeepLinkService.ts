import { Linking, Alert } from 'react-native';
import { NavigationContainerRef, CommonActions } from '@react-navigation/native';
import { ApplicationStackParamList } from '../@types/navigation';
import environmentService from '../config/environment';

interface DeepLinkData {
  type: 'video' | 'playlist' | 'user' | 'live' | 'category' | 'share';
  id: string;
  params?: Record<string, any>;
}

interface ShareableContent {
  type: 'video' | 'playlist' | 'user' | 'live' | 'category';
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  metadata?: Record<string, any>;
}

class DeepLinkService {
  private static instance: DeepLinkService;
  private navigationRef: NavigationContainerRef<ApplicationStackParamList> | null = null;
  private pendingLink: string | null = null;

  // URL Schemes
  private readonly URL_SCHEMES = {
    CUSTOM: 'spred://',
    HTTPS: 'https://spred.cc/',
    HTTP: 'http://spred.cc/',
  };

  static getInstance(): DeepLinkService {
    if (!DeepLinkService.instance) {
      DeepLinkService.instance = new DeepLinkService();
    }
    return DeepLinkService.instance;
  }

  constructor() {
    this.initializeDeepLinking();
  }

  private initializeDeepLinking() {
    // Listen for incoming links when app is already open
    Linking.addEventListener('url', this.handleIncomingLink);

    // Check for initial link when app is launched
    this.getInitialLink();
  }

  setNavigationRef(ref: NavigationContainerRef<ApplicationStackParamList>) {
    this.navigationRef = ref;
    
    // Process any pending link
    if (this.pendingLink) {
      this.handleDeepLink(this.pendingLink);
      this.pendingLink = null;
    }
  }

  private handleIncomingLink = (event: { url: string }) => {
    if (environmentService.appConfig.debugMode) {
      console.log('🔗 Incoming deep link:', event.url);
    }
    this.handleDeepLink(event.url);
  };

  private async getInitialLink() {
    try {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        if (environmentService.appConfig.debugMode) {
          console.log('🔗 Initial deep link:', initialUrl);
        }
        this.handleDeepLink(initialUrl);
      }
    } catch (error) {
      console.error('Error getting initial link:', error);
    }
  }

  private handleDeepLink(url: string) {
    try {
      const linkData = this.parseDeepLink(url);
      if (!linkData) {
        console.warn('Invalid deep link format:', url);
        return;
      }

      if (!this.navigationRef) {
        // Store link for later processing
        this.pendingLink = url;
        return;
      }

      this.navigateToContent(linkData);
    } catch (error) {
      console.error('Error handling deep link:', error);
      Alert.alert('Link Error', 'Unable to open the shared content.');
    }
  }

  private parseDeepLink(url: string): DeepLinkData | null {
    try {
      let cleanUrl = url;

      // Remove scheme prefix
      for (const scheme of Object.values(this.URL_SCHEMES)) {
        if (url.startsWith(scheme)) {
          cleanUrl = url.replace(scheme, '');
          break;
        }
      }

      // Parse URL path and parameters
      const [path, queryString] = cleanUrl.split('?');
      const pathParts = path.split('/').filter(part => part.length > 0);

      if (pathParts.length < 2) {
        return null;
      }

      const [type, id] = pathParts;
      const params: Record<string, any> = {};

      // Parse query parameters
      if (queryString) {
        const urlParams = new URLSearchParams(queryString);
        urlParams.forEach((value, key) => {
          params[key] = value;
        });
      }

      return {
        type: type as DeepLinkData['type'],
        id,
        params,
      };
    } catch (error) {
      console.error('Error parsing deep link:', error);
      return null;
    }
  }

  private navigateToContent(linkData: DeepLinkData) {
    if (!this.navigationRef) {
      console.warn('Navigation ref not available for deep link');
      return;
    }

    try {
      switch (linkData.type) {
        case 'video':
          this.navigateToVideo(linkData.id, linkData.params);
          break;
        case 'playlist':
          this.navigateToPlaylist(linkData.id, linkData.params);
          break;
        case 'user':
          this.navigateToUser(linkData.id, linkData.params);
          break;
        case 'live':
          this.navigateToLiveStream(linkData.id, linkData.params);
          break;
        case 'category':
          this.navigateToCategory(linkData.id, linkData.params);
          break;
        case 'share':
          this.handleShareLink(linkData.id, linkData.params);
          break;
        default:
          console.warn('Unknown deep link type:', linkData.type);
      }
    } catch (error) {
      console.error('Error navigating to deep link content:', error);
      Alert.alert('Navigation Error', 'Unable to navigate to the shared content.');
    }
  }

  private navigateToVideo(videoId: string, params?: Record<string, any>) {
    this.navigationRef?.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'HomeStack',
          params: {
            screen: 'PlayVideos',
            params: {
              item: { id: videoId, ...params },
              fromDeepLink: true,
            },
          },
        },
      })
    );
  }

  private navigateToPlaylist(playlistId: string, params?: Record<string, any>) {
    this.navigationRef?.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'LibraryStack',
          params: {
            screen: 'Playlist',
            params: {
              playlistId,
              fromDeepLink: true,
              ...params,
            },
          },
        },
      })
    );
  }

  private navigateToUser(userId: string, params?: Record<string, any>) {
    this.navigationRef?.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'ProfileStack',
          params: {
            screen: 'SpredProfile',
            params: {
              userId,
              fromDeepLink: true,
              ...params,
            },
          },
        },
      })
    );
  }

  private navigateToLiveStream(streamId: string, params?: Record<string, any>) {
    this.navigationRef?.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'HomeStack',
          params: {
            screen: 'LivePlayer',
            params: {
              streamId,
              fromDeepLink: true,
              ...params,
            },
          },
        },
      })
    );
  }

  private navigateToCategory(categoryId: string, params?: Record<string, any>) {
    this.navigationRef?.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'HomeStack',
          params: {
            screen: 'CategoryScreen',
            params: {
              categoryId,
              categoryName: params?.name || 'Category',
              fromDeepLink: true,
              ...params,
            },
          },
        },
      })
    );
  }

  private handleShareLink(shareId: string, params?: Record<string, any>) {
    // Handle special share links (e.g., referral links, promotional content)
    console.log('Handling share link:', shareId, params);
    
    // Navigate to appropriate screen based on share type
    if (params?.type === 'referral') {
      // Handle referral links
      this.navigationRef?.dispatch(
        CommonActions.navigate({
          name: 'Main',
          params: {
            screen: 'ProfileStack',
            params: {
              screen: 'Account',
              params: {
                referralCode: shareId,
                fromDeepLink: true,
              },
            },
          },
        })
      );
    }
  }

  // Generate shareable URLs
  generateShareUrl(content: ShareableContent): string {
    const baseUrl = environmentService.appConfig.isProduction 
      ? 'https://spred.cc' 
      : 'https://dev.spred.cc';

    const params = new URLSearchParams();
    
    if (content.title) params.append('title', content.title);
    if (content.description) params.append('description', content.description);
    if (content.thumbnail) params.append('thumbnail', content.thumbnail);
    
    // Add metadata
    if (content.metadata) {
      Object.entries(content.metadata).forEach(([key, value]) => {
        params.append(key, String(value));
      });
    }

    const queryString = params.toString();
    return `${baseUrl}/${content.type}/${content.id}${queryString ? `?${queryString}` : ''}`;
  }

  // Generate custom scheme URL for app-to-app sharing
  generateCustomSchemeUrl(content: ShareableContent): string {
    const params = new URLSearchParams();
    
    if (content.title) params.append('title', content.title);
    if (content.description) params.append('description', content.description);
    
    const queryString = params.toString();
    return `${this.URL_SCHEMES.CUSTOM}${content.type}/${content.id}${queryString ? `?${queryString}` : ''}`;
  }

  // Share content with native sharing
  async shareContent(content: ShareableContent): Promise<boolean> {
    try {
      const { Share } = await import('react-native');
      const shareUrl = this.generateShareUrl(content);
      
      const shareOptions = {
        title: content.title,
        message: content.description 
          ? `${content.title}\n\n${content.description}\n\n${shareUrl}`
          : `${content.title}\n\n${shareUrl}`,
        url: shareUrl,
      };

      const result = await Share.share(shareOptions);
      
      if (environmentService.appConfig.debugMode) {
        console.log('Share result:', result);
      }

      return result.action === Share.sharedAction;
    } catch (error) {
      console.error('Error sharing content:', error);
      Alert.alert('Share Error', 'Unable to share content at this time.');
      return false;
    }
  }

  // Test deep link functionality
  async testDeepLink(type: string, id: string, params?: Record<string, any>) {
    const testUrl = `${this.URL_SCHEMES.CUSTOM}${type}/${id}${
      params ? `?${new URLSearchParams(params).toString()}` : ''
    }`;

    if (environmentService.appConfig.debugMode) {
      console.log('🧪 Testing deep link:', testUrl);
    }

    this.handleDeepLink(testUrl);
  }

  // Test custom URL (public method for testing)
  async testCustomUrl(url: string) {
    if (environmentService.appConfig.debugMode) {
      console.log('🧪 Testing custom URL:', url);
    }

    this.handleDeepLink(url);
  }

  // Check if URL can be handled
  canHandleUrl(url: string): boolean {
    return Object.values(this.URL_SCHEMES).some(scheme => url.startsWith(scheme));
  }

  // Cleanup
  destroy() {
    Linking.removeAllListeners('url');
  }
}

export default DeepLinkService;
export type { DeepLinkData, ShareableContent };