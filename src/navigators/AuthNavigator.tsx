import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthStackParamList } from '../@types/navigation';

// Import auth screens
import {
  SignIn,
  Register,
  ForgotPassword,
  PhoneVerification,
  VerificationSuccessful,
  Success
} from '../screens';
import ResetPassword from '../screens/ResetPassword';
import ConfirmEmail from '../screens/ConfirmEmail';
import LandingScreen from '../screens/LandingScreen';

const Stack = createStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: '#353535' }
      }}
      initialRouteName="Landing"
    >
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="ConfirmEmail" component={ConfirmEmail} />
      <Stack.Screen name="PhoneVerification" component={PhoneVerification} />
      <Stack.Screen name="VerificationSuccessful" component={VerificationSuccessful} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;