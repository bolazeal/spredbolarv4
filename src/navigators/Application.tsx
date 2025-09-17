import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import Startup from '../screens/Startup/Startup';
import { useTheme } from '../theme';
import { useAuth } from '../contexts/AuthContext';
import AuthNavigator from './AuthNavigator';
import BottomTab from './BottomTab';
import ModalStackNavigator from './ModalStackNavigator';
import ModalService from '../services/ModalService';
import DeepLinkService from '../services/DeepLinkService';
import NavigationService from '../services/NavigationService';
import DesignSystemDemoNavigation from '../screens/DesignSystemDemo/DesignSystemDemoNavigation';

import { ApplicationStackParamList } from '../@types/navigation';

const Stack = createStackNavigator<ApplicationStackParamList>();

// Default fallback colors
const DEFAULT_COLORS = {
  background: '#343333',
  primary: '#F45303',
  text: '#FFFFFF',
  card: '#2a2a2a'
};

// @refresh reset
const ApplicationNavigator = () => {
  const theme = useTheme();
  const colors = theme?.colors || DEFAULT_COLORS;
  const { isAuthenticated, isLoading, setNavigationRef } = useAuth();
  const navigationRef = useNavigationContainerRef<ApplicationStackParamList>();

  // Set navigation ref for services and auth context
  React.useEffect(() => {
    if (navigationRef.current) {
      ModalService.getInstance().setNavigationRef(navigationRef.current);
      DeepLinkService.getInstance().setNavigationRef(navigationRef.current);
      NavigationService.setNavigationRef(navigationRef.current);
    }
    // Set navigation ref for auth context
    setNavigationRef(navigationRef);
  }, [navigationRef, setNavigationRef]);

  // Log authentication state for debugging
  useEffect(() => {
    console.log('🔧 ApplicationNavigator auth state - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated);
  }, [isLoading, isAuthenticated]);

  // Show loading screen while checking authentication
  if (isLoading) {
    console.log('🔧 Showing loading screen');
    return (
      <View style={{
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <ActivityIndicator size="large" color={colors.primary || '#F45303'} />
      </View>
    );
  }

  console.log('🔧 Rendering navigator - isAuthenticated:', isAuthenticated);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <NavigationContainer ref={navigationRef}>
        <StatusBar barStyle='light-content' backgroundColor={colors.background} translucent={false} />
        <Stack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName={isAuthenticated ? "Main" : "Auth"}
        >
          <Stack.Screen name="Startup" component={Startup} />
          <Stack.Screen name="Main" component={BottomTab} />
          <Stack.Screen name="Auth" component={AuthNavigator} />
          <Stack.Screen name="DesignSystemDemo" component={DesignSystemDemoNavigation} />

          {/* Modal Stack - Always available for overlays */}
          <Stack.Group screenOptions={{ presentation: 'modal' }}>
            <Stack.Screen
              name="ModalStack"
              component={ModalStackNavigator}
              options={{
                headerShown: false,
                cardStyle: { backgroundColor: 'transparent' },
                cardOverlayEnabled: true,
                cardStyleInterpolator: ({ current: { progress } }) => ({
                  cardStyle: {
                    opacity: progress.interpolate({
                      inputRange: [0, 0.5, 0.9, 1],
                      outputRange: [0, 0.25, 0.7, 1],
                    }),
                  },
                  overlayStyle: {
                    opacity: progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 0.5],
                      extrapolate: 'clamp',
                    }),
                  },
                }),
              }}
            />
          </Stack.Group>
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

export default ApplicationNavigator;