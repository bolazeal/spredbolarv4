import { BackHandler, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import React, { useCallback, useLayoutEffect } from 'react';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../@types/navigation';
import { useFocusEffect, getFocusedRouteNameFromRoute, useNavigation, useRoute } from '@react-navigation/native';

import { Icon } from '../components/Icon/Icon';
import { NAVIGATION_ITEMS, NAVIGATION_CONFIG, ICONS } from '../constants/navigation';
import { IconName } from '../constants/icons';

// Import stack navigators
import HomeStackNavigator from './HomeStackNavigator';
import ProfileStackNavigator from './ProfileStackNavigator';
import LibraryStackNavigator from './LibraryStackNavigator';
import UploadStackNavigator from './UploadStackNavigator';
import ShortsStackNavigator from './ShortsStackNavigator';

import { useTheme } from '../theme';

// Create tab navigator outside component to prevent recreation
const Tabs = createBottomTabNavigator<MainTabParamList>();

// Custom Tab Bar Component
const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const { colors } = useTheme();
  
  const currentRoute = state.routes[state.index];
  const parentRouteName = currentRoute.name; // e.g., 'Home', 'Shorts'
  const childRouteName = getFocusedRouteNameFromRoute(currentRoute);
  
  // Define parent stacks that should ALWAYS hide the tab bar for an immersive experience.
  const immersiveStacks = ['Shorts', 'Upload', 'Library', 'Profile'];

  // Define child screens within other stacks that should hide the tab bar.
  const screensWithoutTabBar = [
    'PlayVideos',
    'MovieDetails',
    'VideoPlayback',
    'FullscreenVideoPlayer',
  ];

  // Hide the tab bar if the current stack is immersive OR if a specific child screen is active.
  if (immersiveStacks.includes(parentRouteName) || (childRouteName && screensWithoutTabBar.includes(childRouteName))) {
    return null;
  }

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          // Use the label from NAVIGATION_ITEMS constant for correct naming
          const navItem = NAVIGATION_ITEMS.find(item => item.name === route.name);
          const label = navItem?.label || options.tabBarLabel || options.title || route.name;

          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          // Get icon for each tab from NAVIGATION_ITEMS constant with fallback
          const iconName = navItem?.icon || ICONS.HOME;

          // Ensure we never pass undefined to Icon component
          if (!iconName) {
            console.warn(`Icon name is undefined for route: ${route.name}, using fallback icon`);
          }

          const iconColor = isFocused ? NAVIGATION_CONFIG.activeTintColor : NAVIGATION_CONFIG.inactiveTintColor;

          // Double-check we have a valid icon name before passing to Icon component
          const finalIconName = (iconName as IconName) || ICONS.HOME;

          return (
            <View key={route.key} style={styles.tabItem}>
              <TouchableOpacity onPress={onPress} onLongPress={onLongPress}>
                <Icon
                  name={finalIconName}
                  size={24}
                  color={iconColor}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={onPress} onLongPress={onLongPress}>
                <Text 
                  style={[
                    styles.tabLabel, 
                    { 
                      color: iconColor,
                      fontSize: NAVIGATION_CONFIG.tabBarLabelStyle.fontSize,
                      fontWeight: NAVIGATION_CONFIG.tabBarLabelStyle.fontWeight,
                      marginTop: NAVIGATION_CONFIG.tabBarLabelStyle.marginTop,
                    }
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            </View>
          );
      })}
    </View>
  );
};

const BottomTab = () => {
  const navigation = useNavigation();
  const route = useRoute();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        const parentState = navigation.getState();
        if (!parentState) return false;

        const currentTabRoute = parentState.routes[parentState.index];

        // If the current tab is a stack and has more than one screen, let the default back action happen.
        if (currentTabRoute.state && currentTabRoute.state.routes.length > 1) {
          return false; // Let the default back action (pop screen) happen
        }

        // If on any tab other than Home's root, navigate to Home.
        if (currentTabRoute.name !== 'Home') {
          navigation.navigate('Home' as never);
          return true; // We've handled the back press
        }

        // If we are on the Home tab's initial screen, let the default action (exit app) happen.
        return false;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [navigation]),
  );

  return (
    <Tabs.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="HomeStack"
        component={HomeStackNavigator}
      />
      <Tabs.Screen
        name="ShortsStack"
        component={ShortsStackNavigator}
      />
      <Tabs.Screen
        name="UploadStack"
        component={UploadStackNavigator}
      />
      <Tabs.Screen
        name="LibraryStack"
        component={LibraryStackNavigator}
      />
      <Tabs.Screen
        name="ProfileStack"
        component={ProfileStackNavigator}
      />
    </Tabs.Navigator>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: '#1a1a1a', // Solid background color
    borderTopWidth: 1,
    borderTopColor: '#333333',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
});