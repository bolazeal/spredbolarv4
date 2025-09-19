import { ICONS } from './icons';

export { ICONS };

export interface NavigationItem {
  name: string;
  component: any;
  icon: string;
  label: string;
  stackName: string;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    name: 'HomeStack',
    component: null, // Will be imported in the navigator
    icon: ICONS.HOME,
    label: 'HOME',
    stackName: 'HomeStackNavigator',
  },
  {
    name: 'ShortsStack',
    component: null, // Will be imported in the navigator
    icon: ICONS.SHORTS,
    label: 'SHORTS',
    stackName: 'ShortsStackNavigator',
  },
  {
    name: 'UploadStack',
    component: null, // Will be imported in the navigator
    icon: ICONS.PLUS,
    label: 'UPLOAD',
    stackName: 'UploadStackNavigator',
  },
  {
    name: 'LibraryStack',
    component: null, // Will be imported in the navigator
    icon: ICONS.VIDEO_LIBRARY,
    label: 'LIBRARY',
    stackName: 'LibraryStackNavigator',
  },
  {
    name: 'ProfileStack',
    component: null, // Will be imported in the navigator
    icon: ICONS.USER,
    label: 'ME',
    stackName: 'ProfileStackNavigator',
  },
];

export const NAVIGATION_CONFIG = {
  activeTintColor: '#FFFFFF',
  inactiveTintColor: '#F45303',
  backgroundColors: {
    gradientTop: '#333333',
    gradientBottom: '#000000',
    gradientOpacity: 0.7,
  },
  tabBarStyle: {
    height: 70,
    paddingTop: 8,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabBarLabelStyle: {
    fontSize: 10,
    fontWeight: '600' as const,
    marginTop: 4,
  },
};