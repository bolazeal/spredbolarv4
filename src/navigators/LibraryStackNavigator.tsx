import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { LibraryStackParamList } from '../@types/navigation';

// Import screens
import Download from '../screens/Download/Download';
import DownloadItems from '../screens/DownloadItems/DownloadItems';
import PlayDownloadedVideos from '../screens/PlayDownloadedVideos/PlayDownloadedVideos';
import Favorites from '../screens/Favorites/Favorites';
import Playlist from '../screens/Playlist/Playlist';
import WatchHistory from '../screens/WatchHistory/WatchHistory';
import EnhancedLibrary from '../screens/Library/EnhancedLibrary';

const Stack = createStackNavigator<LibraryStackParamList>();

const LibraryStackNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: '#1a1a1a' }
      }}
      initialRouteName="EnhancedLibrary"
    >
      <Stack.Screen name="EnhancedLibrary" component={EnhancedLibrary} />
      <Stack.Screen name="Download" component={EnhancedLibrary} />
      <Stack.Screen name="DownloadItems" component={DownloadItems} />
      <Stack.Screen name="PlayDownloadedVideo" component={PlayDownloadedVideos} />
      <Stack.Screen name="Favorites" component={Favorites} />
      <Stack.Screen name="Playlist" component={Playlist} />
      <Stack.Screen name="WatchHistory" component={WatchHistory} />
    </Stack.Navigator>
  );
};

export default LibraryStackNavigator;