import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Button } from 'react-native-paper';
import { Colors, Spacing } from '../../theme/Variables';
import { useTheme } from '../../theme/ThemeContext';

interface ContentCardProps {
  title: string;
  genre?: string;
  imageUrl?: string | number;
  onPress?: () => void;
  onWatchPress?: () => void;
  width?: number;
  height?: number;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  title,
  genre,
  imageUrl,
  onPress,
  onWatchPress,
  width = 190,
  height = 210,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, { width }]}>
      <Card style={[styles.card, { backgroundColor: colors.surface }]}>
        <Card.Content style={styles.content}>
          {/* Image Placeholder */}
          <View style={[styles.imageContainer, { height: height * 0.6 }]}>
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
          </View>

          {/* Content Info */}
          <View style={styles.infoContainer}>
            <Text
              style={[styles.title, { color: colors.text }]}
              numberOfLines={2}
            >
              {title}
            </Text>
            {genre && (
              <Text style={[styles.genre, { color: colors.textSecondary }]}>
                {genre}
              </Text>
            )}
          </View>

          {/* Watch Button */}
          <Button
            mode="contained"
            onPress={onWatchPress}
            style={[styles.watchButton, { backgroundColor: Colors.primary500 }]}
            labelStyle={styles.watchButtonLabel}
            compact
          >
            Watch Now
          </Button>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.xs,
  },
  card: {
    borderRadius: 8,
    elevation: 2,
  },
  content: {
    padding: Spacing.sm,
  },
  imageContainer: {
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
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
    fontSize: 12,
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: Spacing.sm,
    minHeight: 40,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  genre: {
    fontSize: 12,
    fontWeight: '500',
  },
  watchButton: {
    borderRadius: 4,
    elevation: 0,
  },
  watchButtonLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});