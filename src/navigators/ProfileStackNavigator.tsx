import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ProfileStackParamList } from '../@types/navigation';

// Import screens
import Account from '../screens/Account/EnhancedAccount';
import Settings from '../screens/Settings/Settings';
import SpredProfile from '../screens/SpredProfile/SpredProfile';
import SpredWallet from '../screens/SpredWallet/SpredWallet';
import SpredShare from '../screens/SpredShare/SpredShare';
import Wallet from '../screens/Wallet/Wallet';
import Deposit from '../screens/Deposit/Deposit';
import Receive from '../screens/Receive/Receive';
import Subscription from '../screens/Subscription/Subscription';
import Notifications from '../screens/Notifications/Notifications';
import Help from '../screens/Help/Help';
import About from '../screens/About/About';
import Backup from '../screens/Backup/Backup';
import Admin from '../screens/Admin/Admin';
import Performance from '../screens/Performance/Performance';
import Analytics from '../screens/Analytics/Analytics';

const Stack = createStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: '#1a1a1a' }
      }}
      initialRouteName="Account"
    >
      <Stack.Screen name="Account" component={Account} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="SpredProfile" component={SpredProfile} />
      <Stack.Screen name="SpredWallet" component={SpredWallet} />
      <Stack.Screen name="SpredShare" component={SpredShare} />
      <Stack.Screen name="Wallet" component={Wallet} />
      <Stack.Screen name="Deposit" component={Deposit} />
      <Stack.Screen name="Receive" component={Receive} />
      <Stack.Screen name="Subscription" component={Subscription} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="Help" component={Help} />
      <Stack.Screen name="About" component={About} />
      <Stack.Screen name="Backup" component={Backup} />
      <Stack.Screen name="Admin" component={Admin} />
      <Stack.Screen name="Performance" component={Performance} />
      <Stack.Screen name="Analytics" component={Analytics} />
      </Stack.Navigator>
  );
};

export default ProfileStackNavigator;