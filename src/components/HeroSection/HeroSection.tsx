import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ContentItem {
  _ID: string;
  name: string;
  title: string;
  thumbnailUrl: string;
  backgroundImageUrl?: string;
  description?: string;
  duration?: string;
}

interface HeroSectionProps {
  featuredContent: ContentItem;
  onWatchNow: (content: ContentItem) => void;
  onAddToList?: (content: ContentItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredContent,
  onWatchNow,
  onAddToList,
}) => {
  const { colors } = useTheme();

  const backgroundImage = featuredContent.backgroundImageUrl || featuredContent.thumbnailUrl;

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
        uri: backgroundImage || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
      }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Gradient Overlay */}
        <View style={styles.gradientOverlay}>
          <View style={styles.contentContainer}>
            {/* Content Title */}
            <View style={styles.titleContainer}>
              <CustomText
                style={[styles.title, { color: colors.text }]}
                fontWeight="bold"
                numberOfLines={2}
              >
                {featuredContent.title || featuredContent.name}
              </CustomText>
              
              {featuredContent.description && (
                <CustomText
                  style={[styles.description, { color: colors.textSecondary }]}
                  numberOfLines={3}
                >
                  {featuredContent.description}
                </CustomText>
              )}
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              {/* Watch Now Button */}
              <TouchableOpacity
                style={[styles.watchButton, { backgroundColor: colors.primary500 }]}
                onPress={() => onWatchNow(featuredContent)}
                activeOpacity={0.8}
              >
                <Icon 
                  name={ICONS.PLAY} 
                  size={20} 
                  color={colors.text} 
                  style={styles.playIcon}
                />
                <CustomText
                  style={[styles.watchButtonText, { color: colors.text }]}
                  fontWeight="bold"
                >
                  WATCH NOW
                </CustomText>
              </TouchableOpacity>

              {/* Add to List Button */}
              {onAddToList && (
                <TouchableOpacity
                  style={[styles.addButton, { borderColor: colors.text }]}
                  onPress={() => onAddToList(featuredContent)}
                  activeOpacity={0.8}
                >
                  <Icon 
                    name={ICONS.PLUS} 
                    size={18} 
                    color={colors.text} 
                    style={styles.addIcon}
                  />
                  <CustomText
                    style={[styles.addButtonText, { color: colors.text }]}
                    fontWeight="medium"
                  >
                    My List
                  </CustomText>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: screenHeight * 0.4, // 40% of screen height
    minHeight: 300,
    width: screenWidth,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  titleContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    minWidth: 140,
    justifyContent: 'center',
  },
  playIcon: {
    marginRight: 8,
  },
  watchButtonText: {
    fontSize: 14,
    letterSpacing: 0.5,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  addIcon: {
    marginRight: 6,
  },
  addButtonText: {
    fontSize: 14,
  },
});