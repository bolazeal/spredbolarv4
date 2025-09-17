import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface LiveRatingProps {
  initialRating: number;
  movieId: string;
  onUpdate?: (newRating: number) => void;
  isLive?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const LiveRating: React.FC<LiveRatingProps> = ({ 
  initialRating, 
  movieId, 
  onUpdate,
  isLive = false,
  size = 'medium'
}) => {
  const [rating, setRating] = useState(initialRating);
  const [isUpdating, setIsUpdating] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const previousRating = useRef(initialRating).current;

  // Size configurations
  const sizeConfig = {
    small: { iconSize: 12, textSize: 12, liveTextSize: 8 },
    medium: { iconSize: 16, textSize: 16, liveTextSize: 10 },
    large: { iconSize: 20, textSize: 20, liveTextSize: 12 }
  };

  const config = sizeConfig[size];

  // Handle rating updates with animation
  useEffect(() => {
    if (rating !== previousRating) {
      // Pulse animation when rating changes
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 200,
          useNativeDriver: true
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true
        })
      ]).start();
    }
  }, [rating, previousRating, pulseAnim]);

  // Simulate live updates from server
  useEffect(() => {
    if (!isLive) return;

    // In a real implementation, you would connect to a WebSocket or set up polling
    // For demonstration purposes, we'll simulate updates
    const simulateLiveUpdates = () => {
      // This would typically come from a WebSocket message or API response
      const change = (Math.random() - 0.5) * 0.2; // Small random change
      const newRating = Math.max(0, Math.min(5, rating + change));
      const roundedRating = Math.round(newRating * 10) / 10; // Round to 1 decimal place
      
      if (roundedRating !== rating) {
        setRating(roundedRating);
        if (onUpdate) {
          onUpdate(roundedRating);
        }
      }
    };

    const interval = setInterval(simulateLiveUpdates, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, [isLive, rating, onUpdate]);

  // Handle manual rating updates
  const handleRatingUpdate = (newRating: number) => {
    if (isUpdating) return;
    
    setIsUpdating(true);
    setRating(newRating);
    
    // Simulate API call
    setTimeout(() => {
      if (onUpdate) {
        onUpdate(newRating);
      }
      setIsUpdating(false);
    }, 500);
  };

  // Format rating display
  const formatRating = (value: number) => {
    return value.toFixed(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <Icon name={ICONS.STAR} size={config.iconSize} color="#FFD700" />
        </Animated.View>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <CustomText style={[styles.ratingText, { fontSize: config.textSize }]} fontWeight="600">
            {formatRating(rating)}
          </CustomText>
        </Animated.View>
        {isLive && (
          <View style={styles.liveIndicator}>
            <CustomText style={[styles.liveText, { fontSize: config.liveTextSize }]}>LIVE</CustomText>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
  },
  liveIndicator: {
    backgroundColor: '#FF0000',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginLeft: 8,
  },
  liveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default LiveRating;