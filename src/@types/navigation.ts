import { StackScreenProps } from '@react-navigation/stack';

export type HomeStackParamList = {
  Homepage: undefined;
  MovieDetails: { item: any };
  FullscreenVideoPlayer: { videoUrl: string };
  EnhancedLivePlayer: { stream: any };
  LiveStreamingPage: { stream: any };
  DownloadItems: { url: string };
  SimpleCategoryScreen: { category: string };
  EnhancedLiveCategoryScreen: { category: string };
  ShareModal: { videoId: string };
  HomepageReal: undefined;
  Search: undefined;
  Download: undefined;
  EnhancedLibrary: undefined;
  UploadStack: undefined;
  FeaturedContentDemo: undefined;
  DesignSystemDemo: undefined;
  PlayVideos: { item: any };
  LivePlayer: undefined;
  NewRelease: undefined;
  SpredOptions: undefined;
  Spred: undefined;
  ReceiveContent: undefined;
  CategoryScreen: { categoryId: string, title: string, data: any[] };
  EnhancedCategoryScreen: { categoryId: string };
  PlayDownloadedVideos: { movie: any };
};

export type AuthStackParamList = {
  SignIn: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  ResetPassword: { email: string };
  ConfirmEmail: { email: string };
  VerificationSuccessful: undefined;
  Success: undefined;
  Landing: undefined;
  PhoneVerification: undefined;
};

export type ModalStackParamList = {
  QualitySelector: undefined;
  UpdateDialog: { updateInfo: any };
  Success: undefined;
};

export type UploadStackParamList = {
  CreatorDashboard: undefined;
  Upload: undefined;
  Analytics: undefined;
};

export type LibraryStackParamList = {
  DownloadItems: { url: string };
  Favorites: undefined;
  WatchHistory: undefined;
  Download: undefined;
  EnhancedLibrary: undefined;
  PlayDownloadedVideo: { movie: any };
  Playlist: undefined;
};

export type ShortsStackParamList = {
  ShortsPlayer: undefined;
};

export type ProfileStackParamList = {
  SpredShare: { url: string };
  Account: undefined;
  SpredWallet: undefined;
  Settings: undefined;
  Help: undefined;
  About: undefined;
  Notifications: undefined;
  SpredProfile: undefined;
  Wallet: undefined;
  Deposit: undefined;
  Receive: undefined;
  Subscription: undefined;
  Backup: undefined;
  Admin: undefined;
  Performance: undefined;
  Analytics: undefined;
  };

export type MainTabParamList = {
  Home: undefined;
  ShortsTab: undefined;
  Upload: undefined;
  Library: undefined;
  Profile: undefined;
};

// Add navigation props for the main tab navigator
export type MainTabNavigationProp<T extends keyof MainTabParamList> = any;

export type ApplicationStackParamList = {
  Startup: undefined;
  Main: undefined;
  Auth: undefined;
  DesignSystemDemo: undefined;
  ModalStack: undefined;
} & HomeStackParamList & AuthStackParamList & ModalStackParamList & UploadStackParamList & LibraryStackParamList & ShortsStackParamList & ProfileStackParamList & MainTabParamList;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = StackScreenProps<
  AuthStackParamList,
  T
>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> = StackScreenProps<
  HomeStackParamList,
  T
>;

export type ModalStackScreenProps<T extends keyof ModalStackParamList> = StackScreenProps<
  ModalStackParamList,
  T
>;

export type UploadStackScreenProps<T extends keyof UploadStackParamList> = StackScreenProps<
  UploadStackParamList,
  T
>;

export type LibraryStackScreenProps<T extends keyof LibraryStackParamList> = StackScreenProps<
  LibraryStackParamList,
  T
>;

export type ShortsStackScreenProps<T extends keyof ShortsStackParamList> = StackScreenProps<
  ShortsStackParamList,
  T
>;

export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> = StackScreenProps<
  ProfileStackParamList,
  T
>;
