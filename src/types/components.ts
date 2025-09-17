import { ViewStyle, TextStyle } from 'react-native';
import { ShortVideo, UploadItem } from './index';

// Common component props
export interface BaseComponentProps {
  style?: ViewStyle;
  testID?: string;
}

export interface BaseTextProps {
  style?: TextStyle;
  testID?: string;
}

// Shorts screen component props
export interface ShortsListProps extends BaseComponentProps {
  videos: ShortVideo[];
  onVideoChange: (index: number) => void;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
}

export interface VideoInteractionProps {
  video: ShortVideo;
  onLike: (videoId: string, isLiked: boolean) => void;
  onShare: (video: ShortVideo) => void;
  onComment: (videoId: string) => void;
  onFollow: (creatorId: string, isFollowing: boolean) => void;
}

// Upload screen component props
export interface UploadQueueProps extends BaseComponentProps {
  uploads: UploadItem[];
  onCancelUpload: (uploadId: string) => void;
  onRetryUpload: (uploadId: string) => void;
  onRemoveUpload: (uploadId: string) => void;
}

export interface FileSelectionProps extends BaseComponentProps {
  onFilesSelected: (files: any[]) => void;
  maxFiles?: number;
  allowedTypes?: string[];
  disabled?: boolean;
}

// Error and loading state props
export interface ErrorStateProps extends BaseComponentProps {
  error: string;
  onRetry?: () => void;
  title?: string;
  description?: string;
}

export interface LoadingStateProps extends BaseComponentProps {
  isLoading: boolean;
  message?: string;
  showProgress?: boolean;
  progress?: number;
}