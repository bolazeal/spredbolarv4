import React, { useRef, useEffect } from 'react';
import { View, Animated, TouchableOpacity, StyleSheet } from 'react-native';

interface AnimatedCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: any;
  animationType?: 'scale' | 'fade' | 'slideUp';
  delay?: number;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  onPress,
  onLongPress,
  style,
  animationType = 'scale',
  delay = 0,
}) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.timing(animValue, {
      toValue: 1,
      duration: 600,
      delay,
      useNativeDriver: true,
    });
    animation.start();
  }, [animValue, delay]);

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getAnimatedStyle = () => {
    switch (animationType) {
      case 'fade':
        return { opacity: animValue };
      case 'slideUp':
        return {
          opacity: animValue,
          transform: [{
            translateY: animValue.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0],
            }),
          }],
        };
      default:
        return {
          opacity: animValue,
          transform: [
            { scale: scaleValue },
            {
              scale: animValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0.8, 1],
              }),
            },
          ],
        };
    }
  };

  const Component = (onPress || onLongPress) ? TouchableOpacity : View;

  return (
    <Component
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={(onPress || onLongPress) ? handlePressIn : undefined}
      onPressOut={(onPress || onLongPress) ? handlePressOut : undefined}
      activeOpacity={0.9}
    >
      <Animated.View style={[styles.card, getAnimatedStyle(), style]}>
        {children}
      </Animated.View>
    </Component>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});