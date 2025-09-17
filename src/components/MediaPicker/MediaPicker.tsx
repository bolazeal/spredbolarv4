import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { UploadFile } from '../../types';

const { width: screenWidth } = Dimensions.get('window');

interface MediaPickerProps {
  onFilesSelected: (files: UploadFile[]) => void;
  maxFiles?: number;
  allowedTypes?: string[];
  style?: any;
}

export const MediaPicker: React.FC<MediaPickerProps> = ({
  onFilesSelected,
  maxFiles = 5,
  allowedTypes = ['video/*', 'image/*'],
  style,
}) => {
  const { colors } = useTheme();
  const [isDragging, setIsDragging] = useState(false);
  const [dragCount, setDragCount] = useState(0);
  
  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const borderAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setIsDragging(true);
        setDragCount(prev => prev + 1);
        
        // Animate on drag start
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1.05,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(borderAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start();
      },
      onPanResponderRelease: () => {
        setIsDragging(false);
        
        // Animate on drag end
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(borderAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start();
      },
    })
  ).current;

  const handlePress = () => {
    // Simulate file selection for demo
    // In a real app, this would open the device's file picker
    const mockFiles: UploadFile[] = [
      {
        uri: 'file://mock-video-1.mp4',
        type: 'video/mp4',
        name: 'Amazing Video.mp4',
        size: 25 * 1024 * 1024, // 25MB
      },
      {
        uri: 'file://mock-image-1.jpg',
        type: 'image/jpeg',
        name: 'Beautiful Photo.jpg',
        size: 2 * 1024 * 1024, // 2MB
      },
    ];

    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onFilesSelected(mockFiles);
  };

  const getFileTypeIcon = () => {
    if (allowedTypes.some(type => type.includes('video'))) {
      return ICONS.VIDEO;
    }
    if (allowedTypes.some(type => type.includes('image'))) {
      return ICONS.IMAGE;
    }
    return ICONS.FILE;
  };

  const getFileTypeText = () => {
    const types = [];
    if (allowedTypes.some(type => type.includes('video'))) types.push('videos');
    if (allowedTypes.some(type => type.includes('image'))) types.push('images');
    if (types.length === 0) types.push('files');
    
    return types.join(' & ');
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
          borderColor: borderAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [colors.textSecondary, colors.primary500],
          }),
          shadowColor: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['transparent', colors.primary500],
          }),
          shadowOpacity: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 0.3],
          }),
          shadowRadius: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 20],
          }),
        },
        style,
      ]}
      {...panResponder.panHandlers}
    >
      <TouchableOpacity
        style={[
          styles.uploadArea,
          {
            backgroundColor: isDragging ? colors.primary500 + '20' : colors.cardBackground,
            borderColor: isDragging ? colors.primary500 : colors.textSecondary + '40',
          },
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View style={styles.iconContainer}>
          <Icon 
            name={getFileTypeIcon()} 
            size={48} 
            color={isDragging ? colors.primary500 : colors.textSecondary} 
          />
        </View>
        
        <CustomText style={[styles.title, { color: colors.text }]} fontSize={18} fontWeight="600">
          {isDragging ? 'Drop files here' : 'Select Files'}
        </CustomText>
        
        <CustomText style={[styles.subtitle, { color: colors.textSecondary }]} fontSize={14}>
          {isDragging 
            ? 'Release to upload' 
            : `Choose ${getFileTypeText()} to upload (max ${maxFiles})`
          }
        </CustomText>
        
        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Icon name={ICONS.CHECK} size={14} color={colors.success} />
            <CustomText style={[styles.featureText, { color: colors.textSecondary }]} fontSize={12}>
              Drag & drop support
            </CustomText>
          </View>
          <View style={styles.feature}>
            <Icon name={ICONS.CHECK} size={14} color={colors.success} />
            <CustomText style={[styles.featureText, { color: colors.textSecondary }]} fontSize={12}>
              Multiple file types
            </CustomText>
          </View>
          <View style={styles.feature}>
            <Icon name={ICONS.CHECK} size={14} color={colors.success} />
            <CustomText style={[styles.featureText, { color: colors.textSecondary }]} fontSize={12}>
              Secure upload
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
      
      {/* Drag indicator */}
      {isDragging && (
        <View style={styles.dragIndicator}>
          <CustomText style={[styles.dragText, { color: colors.primary500 }]} fontSize={12} fontWeight="600">
            {dragCount} file{dragCount !== 1 ? 's' : ''} ready to upload
          </CustomText>
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  uploadArea: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    borderWidth: 2,
    borderRadius: 16,
  },
  iconContainer: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  featuresContainer: {
    gap: 8,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    opacity: 0.8,
  },
  dragIndicator: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dragText: {
    fontWeight: '600',
  },
});