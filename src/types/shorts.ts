export interface ShortVideo {
  id: string;
  url: string;
  thumbnail: string;
  title: string;
  creator: string;
  likes: number;
  views: number;
  duration: number;
  createdAt: string;
  isLiked?: boolean;
  isFollowing?: boolean;
}

export interface ShortsScreenState {
  videos: ShortVideo[];
  currentVideoIndex: number;
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
}

export interface VideoPlayerProps {
  video: ShortVideo;
  isActive: boolean;
  onVideoEnd: () => void;
  onVideoError: (error: string) => void;
}

export interface InteractionControlsProps {
  video: ShortVideo;
  onLike: (videoId: string) => void;
  onShare: (video: ShortVideo) => void;
  onComment: (videoId: string) => void;
  onFollow: (creatorId: string) => void;
}