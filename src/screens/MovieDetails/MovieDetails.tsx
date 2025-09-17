import React from 'react';
import { Text, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { HomeStackParamList } from '../../@types/navigation';
import { PlayVideos } from '../../screens';

type MovieDetailsProps = StackScreenProps<HomeStackParamList, 'MovieDetails'>;

const MovieDetails: React.FC<MovieDetailsProps> = ({ route, navigation }) => {
  const { movieId, movie } = route.params || {};

  // Transform movie data to match PlayVideos props
  const videoData = movie ? {
    thumbnail: movie.thumbnailUrl || movie.poster || movie.image || 'https://via.placeholder.com/413x205/333333/ffffff?text=Movie+Thumbnail',
    title: movie.title || movie.name || 'Untitled Movie',
    genre: movie.genre || 'Unknown',
    year: movie.year || movie.releaseYear || '2024',
    views: '72K views' as const,
    downloads: '8K Downloads' as const,
    shares: '11K Sharing' as const,
    description: movie.description || movie.overview || 'No description available',
    details: {
      language: movie.language || 'English',
      genre: movie.genre || 'Unknown',
      cast: 'Ramsey Nouah, Ayo Makun, Jim Iyke, Falz, Ireti Doyle, Damilola Adegbite, Ufuoma McDermott, Rosaline Meurer, Nancy Isime, Alex Asogwa and Linda Osifo' as const,
      director: movie.director || 'Moses Inwang',
    },
  } as const : undefined;

  const userData = movie ? {
    name: movie.uploader?.name || 'Ayo Johnson',
    subscribers: movie.uploader?.subscribers || '253,341 Subscribers',
    avatar: movie.uploader?.avatar || 'https://via.placeholder.com/50x50/666666/ffffff?text=AJ',
  } : undefined;

  return (
    <>
      {/* ZEALET TESTING - Confirming we're on the right screen */}
      <View style={{
        position: 'absolute',
        bottom: 100,
        left: 20,
        right: 20,
        zIndex: 9999
      }}>
        <Text style={{
          textAlign: 'center',
          backgroundColor: 'rgba(255, 0, 0, 0.9)',
          color: 'white',
          fontSize: 16,
          fontWeight: 'bold',
          padding: 8,
          borderRadius: 5,
          borderWidth: 2,
          borderColor: 'white',
        }}>
          🎬 ZEALET TESTING - Movie Details Screen
        </Text>
      </View>

      <PlayVideos
        onBackPress={() => navigation.goBack()}
        onSubscribePress={() => console.log('Subscribe pressed')}
        onTabPress={(tab) => console.log('Tab pressed:', tab)}
        onThumbnailPress={(id) => console.log('Thumbnail pressed:', id)}
        onPlayPress={() => navigation.navigate('PlayVideos' as any, { item: movie })}
        onAddToListPress={() => console.log('Add to list')}
        onSharePress={() => console.log('Share')}
        onViewDownloadsPress={() => console.log('View downloads')}
        onDownloadPress={() => console.log('Download')}
        onSpredPress={() => console.log('Spred')}
        videoData={videoData}
        userData={userData}
        isLoading={false}
        error={null}
      />
    </>
  );
};

export default MovieDetails;