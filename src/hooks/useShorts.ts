import { useState, useEffect, useCallback } from 'react';
import { ShortVideo, ShortsScreenState } from '../types';

// Mock data for demonstration
const mockVideos: ShortVideo[] = [
  {
    id: '1',
    url: 'https://example.com/video1.mp4',
    thumbnail: 'https://example.com/thumb1.jpg',
    title: 'Amazing sunset timelapse',
    creator: 'naturelover',
    likes: 1250,
    views: 15600,
    duration: 30,
    createdAt: '2024-01-15T10:00:00Z',
    isLiked: false,
    isFollowing: false,
  },
  {
    id: '2',
    url: 'https://example.com/video2.mp4',
    thumbnail: 'https://example.com/thumb2.jpg',
    title: 'Quick cooking hack you need to try!',
    creator: 'foodhacks',
    likes: 3400,
    views: 45200,
    duration: 25,
    createdAt: '2024-01-14T15:30:00Z',
    isLiked: true,
    isFollowing: true,
  },
  {
    id: '3',
    url: 'https://example.com/video3.mp4',
    thumbnail: 'https://example.com/thumb3.jpg',
    title: 'Cute puppy learning tricks',
    creator: 'puppylove',
    likes: 8900,
    views: 120000,
    duration: 35,
    createdAt: '2024-01-13T09:15:00Z',
    isLiked: false,
    isFollowing: false,
  },
  {
    id: '4',
    url: 'https://example.com/video4.mp4',
    thumbnail: 'https://example.com/thumb4.jpg',
    title: 'Street art in 60 seconds',
    creator: 'urbanartist',
    likes: 2100,
    views: 28500,
    duration: 60,
    createdAt: '2024-01-12T18:45:00Z',
    isLiked: false,
    isFollowing: false,
  },
  {
    id: '5',
    url: 'https://example.com/video5.mp4',
    thumbnail: 'https://example.com/thumb5.jpg',
    title: 'Dance moves that will blow your mind',
    creator: 'dancequeen',
    likes: 15600,
    views: 234000,
    duration: 45,
    createdAt: '2024-01-11T14:20:00Z',
    isLiked: true,
    isFollowing: false,
  },
];

export const useShorts = () => {
  const [state, setState] = useState<ShortsScreenState>({
    videos: [],
    currentVideoIndex: 0,
    isLoading: true,
    error: null,
    hasMore: true,
  });

  // Load initial videos
  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setState(prev => ({
        ...prev,
        videos: mockVideos,
        isLoading: false,
        hasMore: false, // No more videos in this demo
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Failed to load videos',
      }));
    }
  }, []);

  const loadMoreVideos = useCallback(async () => {
    if (!state.hasMore || state.isLoading) return;

    try {
      setState(prev => ({ ...prev, isLoading: true }));
      
      // Simulate loading more videos
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would fetch more videos here
      setState(prev => ({
        ...prev,
        isLoading: false,
        hasMore: false, // No more videos to load in this demo
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Failed to load more videos',
      }));
    }
  }, [state.hasMore, state.isLoading]);

  const setCurrentVideoIndex = useCallback((index: number) => {
    setState(prev => ({ ...prev, currentVideoIndex: index }));
  }, []);

  const likeVideo = useCallback((videoId: string) => {
    setState(prev => ({
      ...prev,
      videos: prev.videos.map(video =>
        video.id === videoId
          ? {
              ...video,
              isLiked: !video.isLiked,
              likes: video.isLiked ? video.likes - 1 : video.likes + 1,
            }
          : video
      ),
    }));
  }, []);

  const followCreator = useCallback((creatorId: string) => {
    setState(prev => ({
      ...prev,
      videos: prev.videos.map(video =>
        video.creator === creatorId
          ? { ...video, isFollowing: !video.isFollowing }
          : video
      ),
    }));
  }, []);

  const shareVideo = useCallback((video: ShortVideo) => {
    // Share functionality is handled in the component
    console.log('Sharing video:', video.title);
  }, []);

  const commentOnVideo = useCallback((videoId: string) => {
    // In a real app, this would open a comment modal or navigate to comments
    console.log('Opening comments for video:', videoId);
  }, []);

  const retry = useCallback(() => {
    loadVideos();
  }, [loadVideos]);

  return {
    ...state,
    loadMoreVideos,
    setCurrentVideoIndex,
    likeVideo,
    followCreator,
    shareVideo,
    commentOnVideo,
    retry,
  };
};