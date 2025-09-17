import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  Dimensions,
  PanResponder,
  ActionSheetIOS,
  Platform,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface MediaOption {
  id: string;
  name: string;
  icon: string;
}

interface MessageOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onMediaSelect: (type: 'image' | 'video' | 'audio' | 'document') => void;
  onVoiceRecord: () => void;
  onGifSelect: () => void;
}

export const MessageOptionsModal: React.FC<MessageOptionsModalProps> = ({
  visible,
  onClose,
  onMediaSelect,
  onVoiceRecord,
  onGifSelect,
}) => {
  const { colors } = useTheme();
  const slideAnim = useRef(new Animated.Value(Dimensions.get('window').height)).current;

  const mediaOptions: MediaOption[] = [
    { id: 'photo', name: 'Photo', icon: ICONS.IMAGE },
    { id: 'video', name: 'Video', icon: ICONS.VIDEO },
    { id: 'audio', name: 'Audio', icon: ICONS.MUSIC },
    { id: 'document', name: 'Document', icon: ICONS.FILE },
    { id: 'gif', name: 'GIF', icon: ICONS.FILM },
    { id: 'voice', name: 'Voice', icon: ICONS.MIC },
  ];

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          slideAnim.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 100) {
          onClose();
        } else {
          Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: Dimensions.get('window').height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleOptionPress = (option: MediaOption) => {
    switch (option.id) {
      case 'photo':
        onMediaSelect('image');
        break;
      case 'video':
        onMediaSelect('video');
        break;
      case 'audio':
        onMediaSelect('audio');
        break;
      case 'document':
        onMediaSelect('document');
        break;
      case 'gif':
        onGifSelect();
        break;
      case 'voice':
        onVoiceRecord();
        break;
    }
  };

  if (Platform.OS === 'ios') {
    const showActionSheet = () => {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', ...mediaOptions.map(opt => opt.name)],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex > 0 && buttonIndex <= mediaOptions.length) {
            handleOptionPress(mediaOptions[buttonIndex - 1]);
          }
        }
      );
    };

    useEffect(() => {
      if (visible) {
        showActionSheet();
        onClose();
      }
    }, [visible]);

    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <Animated.View
          style={[
            styles.container,
            {
              backgroundColor: colors.background,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          {...panResponder.panHandlers}
        >
          {/* Handle */}
          <View style={styles.handle}>
            <View style={[styles.handleBar, { backgroundColor: colors.border }]} />
          </View>

          {/* Title */}
          <View style={styles.header}>
            <CustomText style={[styles.title, { color: colors.text }]} fontSize={16} fontWeight="600">
              Share Media
            </CustomText>
          </View>

          {/* Media Options */}
          <View style={styles.optionsContainer}>
            {mediaOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.option,
                  { backgroundColor: colors.backgroundLight }
                ]}
                onPress={() => handleOptionPress(option)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + '20' }]}>
                  <Icon name={option.icon} size={24} color={colors.primary} />
                </View>
                <CustomText style={[styles.optionText, { color: colors.text }]} fontSize={14}>
                  {option.name}
                </CustomText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Cancel Button */}
          <TouchableOpacity
            style={[styles.cancelButton, { backgroundColor: colors.backgroundLight }]}
            onPress={onClose}
          >
            <CustomText style={[styles.cancelButtonText, { color: colors.text }]} fontSize={16} fontWeight="600">
              Cancel
            </CustomText>
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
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
    paddingBottom: 34,
  },
  handle: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    textAlign: 'center',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  option: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: '1.66%',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  optionText: {
    textAlign: 'center',
  },
  cancelButton: {
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    textAlign: 'center',
  },
});

export default MessageOptionsModal;