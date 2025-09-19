import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { UploadFile } from '../../types';

const { width: screenWidth } = Dimensions.get('window');

interface MediaPreviewProps {
  file: UploadFile;
  onRemove: () => void;
  style?: any;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  file,
  onRemove,
  style,
}) => {
  const { colors } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  
  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const removeButtonAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    setIsHovered(true);
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(removeButtonAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    setIsHovered(false);
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(removeButtonAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleRemove = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onRemove();
    });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileTypeIcon = () => {
    // Return appropriate icon based on file type, with fallback to default icon
    if (!file || !file.type) {
      return ICONS.FILE;
    }
    
    if (file.type.startsWith('video/')) {
      return ICONS.VIDEO;
    }
    if (file.type.startsWith('image/')) {
      return ICONS.IMAGE;
    }
    return ICONS.FILE;
  };

  const getFileTypeColor = () => {
    // Return appropriate color based on file type, with fallback to default color
    if (!file || !file.type) {
      return colors.textSecondary;
    }
    
    if (file.type.startsWith('video/')) {
      return colors.secondary500;
    }
    if (file.type.startsWith('image/')) {
      return colors.success;
    }
    return colors.textSecondary;
  };

  const isVideo = file.type.startsWith('video/');
  const isImage = file.type.startsWith('image/');

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
        style,
      ]}
    >
      <TouchableOpacity
        style={[
          styles.previewContainer,
          {
            backgroundColor: colors.cardBackground,
            borderColor: isHovered ? colors.primary500 : colors.textSecondary + '20',
          },
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        {/* Media Preview */}
        <View style={styles.mediaContainer}>
          {isImage ? (
            <Image
              source={{ uri: file.uri || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image' }}
              style={styles.imagePreview}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.videoPreview, { backgroundColor: colors.backgroundLight }]}>
              <Icon name={ICONS.PLAY} size={32} color={colors.textSecondary} />
            </View>
          )}
          
          {/* File Type Badge */}
          <View style={[styles.fileTypeBadge, { backgroundColor: getFileTypeColor() }]}>
            <Icon name={getFileTypeIcon()} size={12} color={colors.white} />
          </View>
        </View>

        {/* File Info */}
        <View style={styles.fileInfo}>
          <CustomText 
            style={[styles.fileName, { color: colors.text }]} 
            fontSize={12} 
            fontWeight="500"
            numberOfLines={2}
          >
            {file.name}
          </CustomText>
          
          <View style={styles.fileDetails}>
            <CustomText 
              style={[styles.fileSize, { color: colors.textSecondary }]} 
              fontSize={10}
            >
              {formatFileSize(file.size)}
            </CustomText>
            
            <CustomText 
              style={[styles.fileType, { color: colors.textSecondary }]} 
              fontSize={10}
            >
              {file.type.split('/')[1]?.toUpperCase()}
            </CustomText>
          </View>
        </View>

        {/* Remove Button */}
        <Animated.View
          style={[
            styles.removeButton,
            {
              opacity: removeButtonAnim,
              transform: [{
                scale: removeButtonAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              }],
            },
          ]}
        >
          <TouchableOpacity
            style={[styles.removeButtonInner, { backgroundColor: colors.error }]}
            onPress={handleRemove}
            activeOpacity={0.8}
          >
            <Icon name={ICONS.X} size={14} color={colors.white} />
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 120,
    height: 160,
  },
  previewContainer: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 2,
    overflow: 'hidden',
    position: 'relative',
  },
  mediaContainer: {
    flex: 1,
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  videoPreview: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileTypeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    borderRadius: 8,
  },
  fileInfo: {
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  fileName: {
    marginBottom: 4,
    lineHeight: 14,
  },
  fileDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fileSize: {
    opacity: 0.8,
  },
  fileType: {
    opacity: 0.8,
    fontWeight: '500',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  removeButtonInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});