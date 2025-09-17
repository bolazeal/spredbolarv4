// PlayVideos Screen Types
import type { TABS } from './PlayVideos.constants';

export interface VideoData {
  thumbnail: string;
  title: string;
  genre: string;
  year: string;
  views: string;
  downloads: string;
  shares: string;
  description: string;
  details: {
    language: string;
    genre: string;
    cast: string;
    director: string;
  };
}

export interface UserData {
  name: string;
  subscribers: string;
  avatar: string;
}

export interface MovieItem {
  id?: string;
  title?: string;
  thumbnailUrl?: string;
  genre?: string;
  year?: string;
  description?: string;
  details?: any;
  videoKey?: string;
  trailerKey?: string;
  duration?: string;
  category?: string;
  type?: string;
  rating?: number;
}

export interface FavoriteItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  addedAt: number;
  genre: string;
  rating?: number;
  duration: string;
  category: 'movies' | 'series' | 'documentaries' | 'all';
  type: string;
}

export interface PlayVideosProps {
  onBackPress?: () => void;
  onSubscribePress?: () => void;
  onTabPress?: (tab: typeof TABS[number]) => void;
  onThumbnailPress?: (thumbnailId: number) => void;
  onPlayPress?: () => void;
  onAddToListPress?: () => void;
  onSharePress?: () => void;
  onViewDownloadsPress?: () => void;
  onDownloadPress?: () => void;
  onSpredPress?: () => void;
  videoData?: VideoData;
  userData?: UserData;
  isLoading?: boolean;
  error?: string | null;
  route?: any;
}

export interface ThumbnailData {
  id: number;
  uri: string;
}

export interface TabContentProps {
  activeTab: typeof TABS[number];
  videoData: VideoData;
}

export interface ActionButtonProps {
  icon: string;
  text: string;
  onPress: () => void;
  isAdded?: boolean;
  accessibilityLabel?: string;
}

export interface ProfileSectionProps {
  userData: UserData;
  onSubscribePress: () => void;
}