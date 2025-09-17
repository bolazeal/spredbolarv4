import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  Platform,
  Share,
} from 'react-native';
import { useTheme } from '../../theme';
import { Icon } from '../Icon';
import { ICONS, IconName } from '../../constants/icons';
import { CustomText } from '../CustomText/CustomText';
import { useRoute, useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ShareModalProps {
  visible: boolean;
  onClose: () => void;
  movieData: {
    title: string;
    year?: string;
    genreId?: string;
    rating?: string;
    synopsis?: string;
    description?: string;
    videoKey?: string;
    key?: string;
    thumbnailUrl?: string;
  };
}

interface ShareOption {
  id: string;
  name: string;
  icon: IconName;
  color: string;
  action: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  visible,
  onClose,
  movieData,
}) => {
  const { colors } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();

  // Get movieData from route params when used as navigation screen
  const movieDataFromRoute = route.params?.movieData;
  const finalMovieData = movieDataFromRoute || movieData;

  const generateShareContent = (platform?: string) => {
    if (!finalMovieData) {
      return { message: 'Share this content', url: 'https://spred.cc' };
    }
    const { title, year, genreId, rating, synopsis, description, videoKey, key } = finalMovieData;
    const movieUrl = `https://spred.cc/movie/${videoKey || key || 'unknown'}`;

    let shareMessage = '';

    switch (platform) {
      case 'twitter':
        shareMessage = `🎬 Just discovered "${title}" on SPRED! ${year ? `(${year})` : ''} ${genreId ? `#${genreId}` : ''} ${rating ? `⭐${rating}` : ''}\n\n${movieUrl}`;
        break;
      case 'facebook':
        shareMessage = `Check out this amazing movie "${title}" on SPRED! ${synopsis || description || 'Watch this incredible film!'}\n\n${movieUrl}`;
        break;
      case 'whatsapp':
        shareMessage = `🎬 *${title}*\n${year ? `📅 Year: ${year}\n` : ''}${genreId ? `🎭 Genre: ${genreId}\n` : ''}${rating ? `⭐ Rating: ${rating}\n` : ''}\n${synopsis || description || 'Watch this incredible film!'}\n\n🔗 ${movieUrl}\n\n_Watch on SPRED_`;
        break;
      case 'copy':
        shareMessage = `${title} - ${synopsis || description || 'Watch this incredible film!'} ${movieUrl}`;
        break;
      default:
        shareMessage = `🎬 Check out "${title}" on SPRED!\n\n${year ? `📅 Year: ${year}\n` : ''}${genreId ? `🎭 Genre: ${genreId}\n` : ''}${rating ? `⭐ Rating: ${rating}\n` : ''}\n${synopsis || description || 'Watch this incredible film!'}\n\n🔗 ${movieUrl}`;
    }

    return { message: shareMessage, url: movieUrl };
  };

  const shareOptions: ShareOption[] = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: ICONS.CHAT,
      color: '#25D366',
      action: async () => {
        const { message } = generateShareContent('whatsapp');
        try {
          const result = await Share.share({
            message,
          });
          if (result.action === Share.sharedAction) {
            console.log('WhatsApp share successful');
          }
          (onClose || (() => navigation.goBack()))();
        } catch (error) {
          console.error('WhatsApp share failed:', error);
        }
      },
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: ICONS.SHARE,
      color: '#1877F2',
      action: async () => {
        const { message, url } = generateShareContent('facebook');
        try {
          const result = await Share.share({
            message,
            url,
          });
          if (result.action === Share.sharedAction) {
            console.log('Facebook share successful');
          }
          (onClose || (() => navigation.goBack()))();
        } catch (error) {
          console.error('Facebook share failed:', error);
        }
      },
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: ICONS.SHARE,
      color: '#1DA1F2',
      action: async () => {
        const { message } = generateShareContent('twitter');
        try {
          const result = await Share.share({
            message,
          });
          if (result.action === Share.sharedAction) {
            console.log('Twitter share successful');
          }
          (onClose || (() => navigation.goBack()))();
        } catch (error) {
          console.error('Twitter share failed:', error);
        }
      },
    },
    {
      id: 'copy',
      name: 'Copy Link',
      icon: ICONS.CONTENT_COPY,
      color: '#666666',
      action: async () => {
        const { message } = generateShareContent('copy');
        try {
          await Share.share({
            message,
          });
          (onClose || (() => navigation.goBack()))();
          // Could add a toast notification here for successful copy
          console.log('Link copied to clipboard');
        } catch (error) {
          console.error('Copy failed:', error);
        }
      },
    },
    {
      id: 'more',
      name: 'More',
      icon: ICONS.SHARE,
      color: '#FF6B35',
      action: async () => {
        const { message, url } = generateShareContent();
        try {
          const result = await Share.share({
            message,
            url,
          });
          if (result.action === Share.sharedAction) {
            console.log('Share successful');
          }
          (onClose || (() => navigation.goBack()))();
        } catch (error) {
          console.error('Share failed:', error);
        }
      },
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose || (() => navigation.goBack())}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Share Movie</Text>
            <TouchableOpacity onPress={onClose || (() => navigation.goBack())} style={styles.closeButton}>
              <Icon name={ICONS.CLOSE} size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Movie Info */}
          <View style={styles.movieInfo}>
            <Text style={[styles.movieTitle, { color: colors.text }]} numberOfLines={2}>
              {finalMovieData?.title || 'Unknown Title'}
            </Text>
            <Text style={[styles.movieMeta, { color: colors.textSecondary }]}>
              {finalMovieData?.year && `${finalMovieData.year} • `}
              {finalMovieData?.genreId && `${finalMovieData.genreId} • `}
              {finalMovieData?.rating && `⭐ ${finalMovieData.rating}`}
            </Text>
          </View>

          {/* Share Options */}
          <View style={styles.shareOptions}>
            {shareOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.shareOption, { borderColor: colors.gray300 }]}
                onPress={option.action}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: option.color }]}>
                  <Icon name={option.icon} size={20} color="#FFFFFF" />
                </View>
                <Text style={[styles.optionText, { color: colors.text }]}>
                  {option.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Share this movie with friends and family!
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    maxHeight: screenHeight * 0.7,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  movieInfo: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  movieMeta: {
    fontSize: 14,
  },
  shareOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  shareOption: {
    width: '30%',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    paddingTop: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default ShareModal;