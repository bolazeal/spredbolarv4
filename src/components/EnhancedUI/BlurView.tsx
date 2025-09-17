import React from 'react';
import { View, StyleSheet } from 'react-native';

interface BlurViewProps {
  children: React.ReactNode;
  intensity?: number;
  style?: any;
}

export const BlurView: React.FC<BlurViewProps> = ({
  children,
  intensity = 0.8,
  style,
}) => {
  return (
    <View style={[styles.container, { backgroundColor: `rgba(0, 0, 0, ${intensity})` }, style]}>
      <View style={styles.backdrop} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
  },
});