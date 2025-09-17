import React, { useEffect } from 'react';
import { Animated, View, Text, StyleSheet, Platform } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, ANIMATION } from '../PlayVideos.constants';

const styles = StyleSheet.create({
  popupContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 280 : 300,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  popupContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  popupText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
});

interface AddedListPopupProps {
  show: boolean;
  onHide: () => void;
  animation: Animated.Value;
}

export const AddedListPopup: React.FC<AddedListPopupProps> = ({ show, onHide, animation }) => {
  useEffect(() => {
    if (show) {
      Animated.sequence([
        Animated.timing(animation, {
          toValue: 1,
          duration: ANIMATION.DURATION.NORMAL,
          useNativeDriver: true,
        }),
        Animated.delay(ANIMATION.DELAY.SHORT),
        Animated.timing(animation, {
          toValue: 0,
          duration: ANIMATION.DURATION.NORMAL,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onHide();
      });
    }
  }, [show, animation, onHide]);

  if (!show) return null;

  return (
    <Animated.View style={[
      styles.popupContainer,
      {
        opacity: animation,
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            }),
          },
        ],
      },
    ]}>
      <View style={styles.popupContent}>
        <Text style={styles.popupText}>ADDED TO THE LIST</Text>
      </View>
    </Animated.View>
  );
};