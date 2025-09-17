import React from 'react';
import { View } from 'react-native';
import { SpredOriginalDesign } from '../components';
import { AuthStackScreenProps } from '../@types/navigation';

/**
 * Landing Screen
 * 
 * This screen implements the design from:
 * https://www.figma.com/design/Mf2xgaUb1W8Ka3buShbmSc/Spred-Original?node-id=2011-719
 * 
 * Uses the SpredOriginalDesign component generated through MCP integration.
 */

type Props = AuthStackScreenProps<'Landing'>;

const LandingScreen = ({ navigation }: Props) => {
  const handleGetStartedPress = () => {
    // Navigate to the registration flow
    navigation.navigate('Register');
  };

  const handleSignInPress = () => {
    // Navigate to the sign in screen
    navigation.navigate('SignIn');
  };

  return (
    <View style={{ flex: 1 }}>
      <SpredOriginalDesign 
        onGetStartedPress={handleGetStartedPress}
        onSignInPress={handleSignInPress}
      />
    </View>
  );
};

export default LandingScreen;