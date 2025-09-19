import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ShortsStackParamList } from '../@types/navigation';

// Import screens
import ShortsPlayer from '../screens/ShortsPlayer/ShortsPlayer';

const Stack = createStackNavigator<ShortsStackParamList>();

const ShortsStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="ShortsPlayer"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#000' }
      }}
    >
      <Stack.Screen name="ShortsPlayer" component={ShortsPlayer} />
    </Stack.Navigator>
  );
};

export default ShortsStackNavigator;