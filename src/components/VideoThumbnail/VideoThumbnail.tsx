import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Icon } from '../Icon/Icon';
import { ICONS } from '../../constants/icons';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

interface VideoThumbnailProps {
  source: { uri: string };
  duration?: string;
  quality?: string;
  onPress?: () => void;
  style?: any;
  showPlayButton?: boolean;
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  source,
  duration,
  quality,
  onPress,
  style,
  showPlayButton = true,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <OptimizedImage
        source={source}
        style={styles.thumbnail}
        placeholder={
          <View style={styles.placeholder}>
            <Icon name={ICONS.FILM} size={32} color="#666" />
          </View>
        }
      />
      
      {showPlayButton && (
        <View style={styles.playButton}>
          <Icon name={ICONS.PLAY} size={24} color="#fff" />
        </View>
      )}
      
      {duration && (
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{duration}</Text>
        </View>
      )}
      
      {quality && (
        <View style={styles.qualityBadge}>
          <Text style={styles.qualityText}>{quality}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  qualityBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#F45303',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  qualityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default VideoThumbnail;