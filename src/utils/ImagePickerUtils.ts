import { Alert } from 'react-native';

// Try to import ImagePicker with fallback
let ImagePicker: any;
let imagePickerCache: { available: boolean | null; warned: boolean } = { available: null, warned: false };

try {
  ImagePicker = require('react-native-image-picker');
} catch (error) {
  console.warn('Failed to import react-native-image-picker:', error);
  // Create mock functions
  ImagePicker = {
    launchImageLibrary: null,
    launchCamera: null,
  };
}

const { launchImageLibrary, launchCamera } = ImagePicker || {};

/**
 * Safely checks if ImagePicker native module is available
 */
export const isImagePickerAvailable = (): boolean => {
  // Return cached result if available
  if (imagePickerCache.available !== null) {
    return imagePickerCache.available;
  }

  const isAvailable = !!(launchImageLibrary && launchCamera && typeof launchImageLibrary === 'function' && typeof launchCamera === 'function');
  imagePickerCache.available = isAvailable;

  // Only show warning once per session in development
  if (!isAvailable && __DEV__ && !imagePickerCache.warned) {
    console.warn('📷 ImagePicker module not available, using mock fallback');
    imagePickerCache.warned = true;
  }

  return isAvailable;
};

// Type definitions
export interface ImagePickerResponse {
  didCancel?: boolean;
  errorMessage?: string;
  assets?: Array<{
    uri?: string;
    type?: string;
    fileName?: string;
    fileSize?: number;
  }>;
}

export interface OptionsCommon {
  mediaType?: 'photo' | 'video' | 'mixed';
  includeBase64?: boolean;
  maxHeight?: number;
  maxWidth?: number;
  quality?: number;
  videoQuality?: 'low' | 'medium' | 'high';
  durationLimit?: number;
  storageOptions?: {
    skipBackup?: boolean;
    path?: string;
  };
}

/**
 * Safely launches image library with proper error handling
 */
export const safeLaunchImageLibrary = (
  options: OptionsCommon,
  callback: (response: ImagePickerResponse) => void
): void => {
  if (!isImagePickerAvailable()) {
    Alert.alert(
      'Feature Unavailable',
      'Image library access is not available. This might be due to missing native dependencies or permissions.',
      [
        { text: 'OK', onPress: () => console.log('ImagePicker not available') }
      ]
    );
    return;
  }

  try {
    // Double-check that launchImageLibrary is not null before calling
    if (launchImageLibrary && typeof launchImageLibrary === 'function') {
      launchImageLibrary(options, callback);
    } else {
      throw new Error('launchImageLibrary is null or not a function');
    }
  } catch (error) {
    console.error('Error launching image library:', error);
    Alert.alert(
      'Error',
      'Failed to open media library. Please check app permissions and try again.',
      [
        { text: 'OK', onPress: () => console.log('ImagePicker launch failed') }
      ]
    );
  }
};

/**
 * Safely launches camera with proper error handling
 */
export const safeLaunchCamera = (
  options: OptionsCommon,
  callback: (response: ImagePickerResponse) => void
): void => {
  if (!isImagePickerAvailable()) {
    Alert.alert(
      'Feature Unavailable',
      'Camera access is not available. This might be due to missing native dependencies or permissions.',
      [
        { text: 'OK', onPress: () => console.log('Camera not available') }
      ]
    );
    return;
  }

  try {
    // Double-check that launchCamera is not null before calling
    if (launchCamera && typeof launchCamera === 'function') {
      launchCamera(options, callback);
    } else {
      throw new Error('launchCamera is null or not a function');
    }
  } catch (error) {
    console.error('Error launching camera:', error);
    Alert.alert(
      'Error',
      'Failed to open camera. Please check app permissions and try again.',
      [
        { text: 'OK', onPress: () => console.log('Camera launch failed') }
      ]
    );
  }
};

/**
 * Common image picker options for media selection
 */
export const DEFAULT_MEDIA_OPTIONS: OptionsCommon = {
  mediaType: 'mixed' as MediaType,
  includeBase64: false,
  maxHeight: 2000,
  maxWidth: 2000,
  quality: 0.8,
};

/**
 * Common image picker options for avatar selection
 */
export const DEFAULT_AVATAR_OPTIONS: OptionsCommon = {
  mediaType: 'photo' as MediaType,
  includeBase64: false,
  maxHeight: 500,
  maxWidth: 500,
  quality: 0.8,
};