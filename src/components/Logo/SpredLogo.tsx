import React from 'react';
import { Image, View } from 'react-native';

interface SpredLogoProps {
  width?: number;
  height?: number;
  style?: any;
}

const SpredLogo: React.FC<SpredLogoProps> = ({ width = 24, height = 28, style }) => {
  return (
    <View style={[{ width, height }, style]}>
      <Image
        source={require('../../../assets/logo.png')}
        style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
      />
    </View>
  );
};

export default SpredLogo;