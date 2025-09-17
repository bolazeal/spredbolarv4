import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { ModalStackParamList } from '../@types/navigation';

// Import modal screens and components
import QualitySelector from '../screens/QualitySelector/QualitySelector';
import UpdateDialog from '../components/UpdateDialog/UpdateDialog';
import Success from '../screens/Success/Success';

const Stack = createStackNavigator<ModalStackParamList>();

const ModalStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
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
        ...TransitionPresets.ModalPresentationIOS,
      }}
    >
      <Stack.Screen 
        name="QualitySelector" 
        component={QualitySelector}
        options={{
          cardStyleInterpolator: ({ current: { progress } }) => ({
            cardStyle: {
              transform: [
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                    extrapolate: 'clamp',
                  }),
                },
              ],
            },
          }),
        }}
      />
      
      <Stack.Screen 
        name="UpdateDialog" 
        component={UpdateDialog}
        options={{
          cardStyleInterpolator: ({ current: { progress } }) => ({
            cardStyle: {
              transform: [
                {
                  scale: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                    extrapolate: 'clamp',
                  }),
                },
              ],
              opacity: progress,
            },
          }),
        }}
      />
      
      <Stack.Screen 
        name="Success" 
        component={Success}
        options={{
          cardStyleInterpolator: ({ current: { progress } }) => ({
            cardStyle: {
              transform: [
                {
                  scale: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1],
                    extrapolate: 'clamp',
                  }),
                },
              ],
              opacity: progress,
            },
          }),
        }}
      />
    </Stack.Navigator>
  );
};

export default ModalStackNavigator;