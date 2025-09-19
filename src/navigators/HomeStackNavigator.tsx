import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeStackParamList } from '../../@types/navigation';

// Import screens
import { Homepage } from '../screens/Homepage/Homepage';
import Search from '../screens/Search/Search';
import LivePlayer from '../screens/LivePlayer/LivePlayer';
import EnhancedLivePlayer from '../screens/LivePlayer/EnhancedLivePlayer';
import LiveStreamingPage from '../screens/LivePlayer/LiveStreamingPage';
import NewRelease from '../screens/NewRelease/NewRelease';
import PlayDownloadedVideos from '../screens/PlayDownloadedVideos/PlayDownloadedVideos';
import DownloadItems from '../screens/DownloadItems/DownloadItems';
import Download from '../screens/Download/Download';
import EnhancedLibrary from '../screens/Library/EnhancedLibrary';
import Spred from '../screens/Spred/Spred';
import SpredOptions from '../screens/SpredOptions/SpredOptions';
import Receive from '../screens/Receive/Receive';
import MovieDetails from '../screens/MovieDetails/MovieDetails';
import PlayVideos from '../screens/PlayVideos';
import CategoryScreen from '../screens/Category/CategoryScreen';
import EnhancedCategoryScreen from '../screens/Category/EnhancedCategoryScreen';
import SimpleCategoryScreen from '../screens/Category/SimpleCategoryScreen';
import EnhancedLiveCategoryScreen from '../screens/Category/EnhancedLiveCategoryScreen';
import SimpleDesignSystemDemo from '../screens/DesignSystemDemo/SimpleDesignSystemDemo';
import FeaturedContentDemo from '../screens/FeaturedContentDemo/FeaturedContentDemo';
import { FullscreenVideoPlayer } from '../screens/FullscreenVideoPlayer/FullscreenVideoPlayer';
import { ShareModal } from '../components/ShareModal/ShareModal';

const Stack = createStackNavigator<HomeStackParamList>();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: '#1a1a1a' }
      }}
      initialRouteName="Homepage"
    >
      <Stack.Screen name="Homepage" component={Homepage} />
      <Stack.Screen name="FeaturedContentDemo" component={FeaturedContentDemo} />
      <Stack.Screen name="DesignSystemDemo" component={SimpleDesignSystemDemo} />
        <Stack.Screen name="MovieDetails" component={MovieDetails} />
      <Stack.Screen name="PlayVideos" component={PlayVideos} />
      <Stack.Screen
        name="FullscreenVideoPlayer"
        component={FullscreenVideoPlayer}
        options={{
          headerShown: false,
          cardStyle: { backgroundColor: 'transparent' },
          presentation: 'modal',
        }}
      />
      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="LivePlayer" component={LivePlayer} />
      <Stack.Screen name="EnhancedLivePlayer" component={EnhancedLivePlayer} />
      <Stack.Screen name="LiveStreamingPage" component={LiveStreamingPage} />
      <Stack.Screen name="NewRelease" component={NewRelease} />
      <Stack.Screen name="SpredOptions" component={SpredOptions} />
      <Stack.Screen name="Spred" component={Spred} />
      <Stack.Screen name="ReceiveContent" component={Receive} />
      <Stack.Screen name="DownloadItems" component={DownloadItems} />
      <Stack.Screen name="Download" component={Download} />
            <Stack.Screen name="EnhancedLibrary" component={EnhancedLibrary} />
        <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
      <Stack.Screen name="EnhancedCategoryScreen" component={EnhancedCategoryScreen} />
      <Stack.Screen name="SimpleCategoryScreen" component={SimpleCategoryScreen} />
      <Stack.Screen name="EnhancedLiveCategoryScreen" component={EnhancedLiveCategoryScreen} />
        <Stack.Screen
        name="PlayDownloadedVideos"
        component={PlayDownloadedVideos}
        options={{
          headerShown: true,
          title: 'Play Video',
          headerStyle: {
            backgroundColor: '#1a1a1a',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
      <Stack.Screen
        name="ShareModal"
        component={ShareModal}
        options={{
          headerShown: false,
          presentation: 'modal',
          cardStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;