import { useState, useCallback } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MovieItem } from '../PlayVideos.types';
import { ICONS } from '../../../constants/icons';

export const useVideoManagement = () => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute<any>();
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);

  
  const movieItem = route.params?.item;

  const handleBackPress = useCallback(() => {
    if (isVideoFullscreen) {
      setIsVideoFullscreen(false);
    } else {
      navigation.goBack();
    }
  }, [navigation, isVideoFullscreen]);

  const handleSubscribePress = useCallback(() => {
    console.log('Subscribe');
    navigation.navigate('Account');
  }, [navigation]);

  const handleSharePress = useCallback(() => {
    console.log('Share');
    if (movieItem) {
      navigation.navigate('ShareModal', {
        movieData: {
          title: movieItem.title || 'Unknown Title',
          year: movieItem.year,
          genreId: movieItem.genre,
          description: movieItem.description,
          videoKey: movieItem.videoKey || movieItem.trailerKey,
          key: movieItem.id,
          thumbnailUrl: movieItem.thumbnailUrl,
        }
      });
    } else {
      // Fallback for demo
      navigation.navigate('ShareModal', {
        movieData: {
          title: 'Demo Video',
          description: 'SPRED Demo Video',
        }
      });
    }
  }, [navigation, movieItem]);

  const handleViewDownloadsPress = useCallback(() => {
    console.log('View downloads');
    navigation.navigate('LibraryStack', { screen: 'EnhancedLibrary' });
  }, [navigation]);

  const handleDownloadPress = useCallback(() => {
    console.log('Download');
    const videoUrl = movieItem?.videoKey || movieItem?.trailerKey || 'dummy-video-key';
    navigation.navigate('DownloadItems', { url: videoUrl });
  }, [navigation, movieItem]);

  const handleSpredPress = useCallback(() => {
    console.log('Spred');
    navigation.navigate('Spred', { videoId: 'demo-video' });
  }, [navigation]);

  const handleThumbnailPress = useCallback((thumbnailId: number) => {
    console.log(`Thumbnail ${thumbnailId} pressed`);
    navigation.navigate('Homepage', { screen: 'Category', params: { id: `related-${thumbnailId}` } });
  }, [navigation]);

  const handleFullscreenChange = useCallback((isFullscreen: boolean) => {
    setIsVideoFullscreen(isFullscreen);
  }, []);

  return {
    movieItem,
    isVideoFullscreen,
    handleBackPress,
    handleSubscribePress,
    handleSharePress,
    handleViewDownloadsPress,
    handleDownloadPress,
    handleSpredPress,
    handleThumbnailPress,
    handleFullscreenChange,
  };
};