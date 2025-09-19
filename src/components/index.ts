// Export all components for easier importing

// Core Components
export { default as SpredOriginalDesign } from './SpredOriginalDesign';
export { default as LiveRating, LiveRating as LiveRatingComponent } from './LiveRating/LiveRating';
export { default as ErrorBoundary } from './ErrorBoundary/ErrorBoundary';
export { default as LoadingSpinner } from './LoadingSpinner/LoadingSpinner';
export { default as AlertModal } from './AlertModal/AlertModal';
export { default as ShareModal } from './ShareModal/ShareModal';

// Category Components
export { CategorySelector } from './CategorySelector';
export { default as CategoryChip } from './CategoryChip';

// Content Components
export { default as FeaturedContentCard } from './FeaturedContentCard/FeaturedContentCard';
export { default as ContentRow } from './ContentRow/ContentRow';
export { default as HeroCarousel } from './HeroCarousel/HeroCarousel';
export { default as HeroSection } from './HeroSection/HeroSection';

// UI Components
export { default as CustomButton } from './CustomButton/CustomButton';
export { default as CustomText } from './CustomText/CustomText';
export { default as Icon } from './Icon/Icon';
export { default as LazyImage } from './OptimizedImage/OptimizedImage'; // Keep alias for backward compatibility
export { default as OptimizedImage } from './OptimizedImage/OptimizedImage';
export { default as Brand } from './Brand/Brand';

// Media Components
export { VideoPlayer } from './VideoPlayer/VideoPlayer';
export { default as MediaPreview } from './MediaPreview/MediaPreview';
export { default as VideoThumbnail } from './VideoThumbnail/VideoThumbnail';

// User Components
export { default as UserProfile } from './UserProfile/UserProfile';
export { default as SocialFeed } from './SocialFeed/SocialFeed';
export { default as Community } from './Community/Community';
export { default as Trending } from './Trending/Trending';

// Loading Components
export { SkeletonLoader, ContentRowSkeleton, HeroSectionSkeleton, HeroCarouselSkeleton } from './SkeletonLoader/SkeletonLoader';

// Specialized Components
export { default as Gamification } from './Gamification/Gamification';
export { default as TransactionHistory } from './TransactionHistory/TransactionHistory';