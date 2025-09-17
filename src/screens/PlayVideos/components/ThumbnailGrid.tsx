import React, { useMemo } from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { ThumbnailData } from '../PlayVideos.types';
import { COLORS, SPACING } from '../PlayVideos.constants';

const styles = StyleSheet.create({
  thumbnailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
  },
  thumbnailContainer: {
    marginBottom: SPACING.sm,
  },
  thumbnail: {
    width: 58,
    height: 87,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});

interface ThumbnailGridProps {
  onThumbnailPress: (thumbnailId: number) => void;
}

export const ThumbnailGrid: React.FC<ThumbnailGridProps> = ({ onThumbnailPress }) => {
  const thumbnailData = useMemo(() =>
    Array.from({ length: 9 }, (_, i) => ({
      id: i + 1,
      uri: `https://via.placeholder.com/58x87/666666/ffffff?text=Thumb+${i + 1}`,
    })), []
  );

  return (
    <View style={styles.thumbnailGrid}>
      {thumbnailData.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.thumbnailContainer}
          onPress={() => onThumbnailPress(item.id)}
          accessibilityRole="button"
          accessibilityLabel={`Video thumbnail ${item.id}`}
        >
          <Image
            source={{ uri: item.uri }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};