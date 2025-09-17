import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { UploadStackParamList } from '../@types/navigation';

// Import screens
import Upload from '../screens/Upload/Upload';
import CreatorDashboard from '../screens/CreatorDashboard/CreatorDashboard';
import Analytics from '../screens/Analytics/Analytics';

const Stack = createStackNavigator<UploadStackParamList>();

const UploadStackNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: '#1a1a1a' }
      }}
      initialRouteName="Upload"
    >
      <Stack.Screen name="Upload" component={Upload} />
      <Stack.Screen name="CreatorDashboard" component={CreatorDashboard} />
      <Stack.Screen name="Analytics" component={Analytics} />
    </Stack.Navigator>
  );
};

export default UploadStackNavigator;