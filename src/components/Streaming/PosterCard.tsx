import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors, Spacing } from '../../theme/Variables';
import { useTheme } from '../../theme/ThemeContext';

interface PosterCardProps {
  title: string;
  imageUrl: any;
  onPress?: () => void;
  width?: number;
  height?: number;
  isLive?: boolean;
}

export const PosterCard: React.FC<PosterCardProps> = ({
  title,
  imageUrl,
  onPress,
  width = 110,
  height = 165,
  isLive = false,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, { width }]}>
      <View style={[styles.cardContainer, { height }]}>
        {/* Poster Image */}
        <View style={[styles.imageContainer, { height }]}>
          {imageUrl ? (
            <Image
              source={imageUrl ? (typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl) : require('../../../assets/logo.png')}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.placeholder, { backgroundColor: colors.gray700 }]}>
              <Text style={[styles.placeholderText, { color: colors.textMuted }]}>
                No Image
              </Text>
            </View>
          )}

          {/* Title Overlay at Bottom */}
          <View style={styles.titleOverlay}>
            <Text
              style={[styles.title, { color: '#fff' }]}
              numberOfLines={2}
            >
              {title}
            </Text>
            {isLive && (
              <View style={styles.liveIndicator}>
                <Text style={styles.liveIndicatorText}>LIVE</Text>
              </View>
            )}
                      </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 4,
  },
  cardContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1A1A1A',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  imageContainer: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 10,
    textAlign: 'center',
  },
  titleOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  title: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 13,
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  liveIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#D32F2F',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveIndicatorText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
  },
});