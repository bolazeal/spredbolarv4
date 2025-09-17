import { StackNavigationProp } from '@react-navigation/stack';

export type HomeStackParamList = {
  Homepage: undefined;
  HomepageReal: undefined;
  FeaturedContentDemo: undefined;
  DesignSystemDemo: undefined;
  MovieDetails: { item: any };
  PlayVideos: { item: any };
  FullscreenVideoPlayer: {
  videoUrl: string;
  title: string;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
};
  Search: undefined;
  LivePlayer: undefined;
  NewRelease: undefined;
  SpredOptions: undefined;
  Spred: undefined;
  ReceiveContent: undefined;
  DownloadItems: { url: string };
  Download: undefined;
  Library: undefined;
  EnhancedLibrary: undefined;
  CategoryScreen: undefined;
  EnhancedCategoryScreen: undefined;
  PlayDownloadedVideos: {
    movie: {
      id: string;
      name: string;
      thumbnail?: string;
      size?: number;
      duration: string;
      path: string;
      downloadDate: string;
    };
  };
  ShareModal: {
    movieData: {
      title: string;
      year?: string;
      genreId?: string;
      rating?: string;
      synopsis?: string;
      description?: string;
      videoKey?: string;
      key?: string;
      thumbnailUrl?: string;
    };
  };
};

export type LibraryStackParamList = {
  EnhancedLibrary: undefined;
  Download: undefined;
  DownloadItems: { url: string };
  PlayDownloadedVideo: undefined;
  Favorites: undefined;
  Playlist: undefined;
  WatchHistory: undefined;
};

export type ProfileStackParamList = {
  Account: undefined;
  Settings: undefined;
  SpredProfile: undefined;
  SpredWallet: undefined;
  SpredShare: undefined;
  Wallet: undefined;
  Deposit: undefined;
  Receive: undefined;
  Subscription: undefined;
  Notifications: undefined;
  Help: undefined;
  About: undefined;
  Backup: undefined;
  Admin: undefined;
  Performance: undefined;
  Analytics: undefined;
};

export type ShortsStackParamList = {
  Shorts: undefined;
  ShortsPlayer: { videoId: string };
};

export type MainTabParamList = {
  HomeStack: undefined;
  ShortsStack: undefined;
  UploadStack: undefined;
  LibraryStack: undefined;
  ProfileStack: undefined;
};

export type HomeStackNavigationProp = StackNavigationProp<HomeStackParamList>;
export type LibraryStackNavigationProp = StackNavigationProp<LibraryStackParamList>;
export type ProfileStackNavigationProp = StackNavigationProp<ProfileStackParamList>;
export type ShortsStackNavigationProp = StackNavigationProp<ShortsStackParamList>;