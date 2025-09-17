import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
// import { SvgXml } from 'react-native-svg';

interface LogoProps {
  width?: number;
  height?: number;
  style?: any;
}

export const Logo: React.FC<LogoProps> = ({
  width = 120,
  height = 40,
  style,
}) => {
  return (
    <View style={[styles.container, { width, height }, style]}>
      <Text style={styles.logoText}>SPRED</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontFamily: 'Arial, sans-serif',
    fontSize: 24,
    fontWeight: '700',
    color: '#FF8C00',
  },
});

export default Logo;