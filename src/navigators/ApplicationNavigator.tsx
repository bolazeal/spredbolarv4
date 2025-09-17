import React from 'react';
import { View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { useTheme } from '../theme';
import Startup from '../screens/Startup/Startup';

import { ApplicationStackParamList } from '../@types/navigation';

const Stack = createStackNavigator<ApplicationStackParamList>();

const ApplicationNavigator = () => {
  const { colors } = useTheme();
  const navigationRef = useNavigationContainerRef<ApplicationStackParamList>();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Startup" component={Startup} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

export default ApplicationNavigator;
