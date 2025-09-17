import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Animated,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { UploadMetadata } from '../../types';

interface MetadataFormProps {
  metadata: UploadMetadata;
  onMetadataChange: (metadata: UploadMetadata) => void;
  onSubmit: () => void;
}

export const MetadataForm: React.FC<MetadataFormProps> = ({
  metadata,
  onMetadataChange,
  onSubmit,
}) => {
  const { colors } = useTheme();
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showTags, setShowTags] = useState(false);
  
  // Animation values
  const formAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(1)).current;

  // Predefined categories and tags
  const categories = [
    'Entertainment', 'Education', 'Sports', 'Music', 'Gaming',
    'Technology', 'Food', 'Travel', 'Fashion', 'Art', 'Other'
  ];

  const suggestedTags = [
    'trending', 'viral', 'funny', 'amazing', 'beautiful',
    'tutorial', 'review', 'unboxing', 'challenge', 'prank'
  ];

  const handleFieldFocus = (fieldName: string) => {
    setFocusedField(fieldName);
    Animated.timing(formAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleFieldBlur = () => {
    setFocusedField(null);
    Animated.timing(formAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleAddTag = (tag: string) => {
    if (!metadata.tags.includes(tag)) {
      onMetadataChange({
        ...metadata,
        tags: [...metadata.tags, tag],
      });
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    onMetadataChange({
      ...metadata,
      tags: metadata.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const handleSubmit = () => {
    if (!metadata.title.trim()) {
      Alert.alert('Missing Title', 'Please enter a title for your content.');
      return;
    }

    // Animate button press
    Animated.sequence([
      Animated.timing(buttonAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onSubmit();
  };

  const isFormValid = metadata.title.trim().length > 0;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{
            translateY: formAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -10],
            }),
          }],
        },
      ]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title Field */}
        <View style={styles.fieldContainer}>
          <CustomText style={[styles.fieldLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
            Title *
          </CustomText>
          <TextInput
            style={[
              styles.textInput,
              {
                backgroundColor: colors.cardBackground,
                borderColor: focusedField === 'title' ? colors.primary500 : colors.textSecondary + '40',
                color: colors.text,
              },
            ]}
            value={metadata.title}
            onChangeText={(text) => onMetadataChange({ ...metadata, title: text })}
            onFocus={() => handleFieldFocus('title')}
            onBlur={handleFieldBlur}
            placeholder="Enter a compelling title..."
            placeholderTextColor={colors.textSecondary}
            maxLength={100}
          />
          <View style={styles.fieldFooter}>
            <CustomText style={[styles.characterCount, { color: colors.textSecondary }]} fontSize={12}>
              {metadata.title.length}/100 characters
            </CustomText>
            {metadata.title.length > 80 && (
              <CustomText style={[styles.warning, { color: colors.error }]} fontSize={12}>
                Title is getting long
              </CustomText>
            )}
          </View>
        </View>

        {/* Description Field */}
        <View style={styles.fieldContainer}>
          <CustomText style={[styles.fieldLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
            Description
          </CustomText>
          <TextInput
            style={[
              styles.textArea,
              {
                backgroundColor: colors.cardBackground,
                borderColor: focusedField === 'description' ? colors.primary500 : colors.textSecondary + '40',
                color: colors.text,
              },
            ]}
            value={metadata.description}
            onChangeText={(text) => onMetadataChange({ ...metadata, description: text })}
            onFocus={() => handleFieldFocus('description')}
            onBlur={handleFieldBlur}
            placeholder="Describe your content to help people discover it..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={4}
            maxLength={500}
            textAlignVertical="top"
          />
          <View style={styles.fieldFooter}>
            <CustomText style={[styles.characterCount, { color: colors.textSecondary }]} fontSize={12}>
              {metadata.description.length}/500 characters
            </CustomText>
          </View>
        </View>

        {/* Category Field */}
        <View style={styles.fieldContainer}>
          <CustomText style={[styles.fieldLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
            Category
          </CustomText>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: metadata.category === category ? colors.primary500 : colors.cardBackground,
                    borderColor: metadata.category === category ? colors.primary500 : colors.textSecondary + '40',
                  },
                ]}
                onPress={() => onMetadataChange({ ...metadata, category })}
              >
                <CustomText
                  style={[
                    styles.categoryText,
                    { color: metadata.category === category ? colors.white : colors.text },
                  ]}
                  fontSize={12}
                  fontWeight="500"
                >
                  {category}
                </CustomText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tags Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.tagsHeader}>
            <CustomText style={[styles.fieldLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
              Tags
            </CustomText>
            <TouchableOpacity
              style={styles.addTagButton}
              onPress={() => setShowTags(!showTags)}
            >
              <Icon 
                name={showTags ? ICONS.MINUS : ICONS.PLUS} 
                size={16} 
                color={colors.primary500} 
              />
              <CustomText style={[styles.addTagText, { color: colors.primary500 }]} fontSize={12}>
                {showTags ? 'Hide' : 'Add'} Tags
              </CustomText>
            </TouchableOpacity>
          </View>

          {/* Selected Tags */}
          {metadata.tags.length > 0 && (
            <View style={styles.selectedTagsContainer}>
              {metadata.tags.map((tag) => (
                <View
                  key={tag}
                  style={[styles.selectedTag, { backgroundColor: colors.primary500 + '20' }]}
                >
                  <CustomText style={[styles.selectedTagText, { color: colors.primary500 }]} fontSize={12}>
                    #{tag}
                  </CustomText>
                  <TouchableOpacity
                    onPress={() => handleRemoveTag(tag)}
                    style={styles.removeTagButton}
                  >
                    <Icon name={ICONS.X} size={12} color={colors.primary500} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Suggested Tags */}
          {showTags && (
            <View style={styles.suggestedTagsContainer}>
              <CustomText style={[styles.suggestedTagsTitle, { color: colors.textSecondary }]} fontSize={12}>
                Suggested tags:
              </CustomText>
              <View style={styles.suggestedTagsGrid}>
                {suggestedTags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    style={[
                      styles.suggestedTag,
                      {
                        backgroundColor: metadata.tags.includes(tag) ? colors.primary500 : colors.cardBackground,
                        borderColor: colors.textSecondary + '20',
                      },
                    ]}
                    onPress={() => handleAddTag(tag)}
                    disabled={metadata.tags.includes(tag)}
                  >
                    <CustomText
                      style={[
                        styles.suggestedTagText,
                        { color: metadata.tags.includes(tag) ? colors.white : colors.textSecondary },
                      ]}
                      fontSize={11}
                    >
                      {tag}
                    </CustomText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Privacy Toggle */}
        <View style={styles.fieldContainer}>
          <View style={styles.privacyContainer}>
            <View style={styles.privacyInfo}>
              <CustomText style={[styles.fieldLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
                Privacy
              </CustomText>
              <CustomText style={[styles.privacyDescription, { color: colors.textSecondary }]} fontSize={12}>
                {metadata.isPrivate ? 'Only you can see this content' : 'Anyone can see this content'}
              </CustomText>
            </View>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                {
                  backgroundColor: metadata.isPrivate ? colors.primary500 : colors.textSecondary + '40',
                },
              ]}
              onPress={() => onMetadataChange({ ...metadata, isPrivate: !metadata.isPrivate })}
            >
              <Icon 
                name={metadata.isPrivate ? ICONS.EYE_OFF : ICONS.EYE} 
                size={16} 
                color={colors.white} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.submitContainer}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            {
              backgroundColor: isFormValid ? colors.primary500 : colors.textSecondary + '40',
              opacity: isFormValid ? 1 : 0.6,
            },
          ]}
          onPress={handleSubmit}
          disabled={!isFormValid}
          activeOpacity={0.8}
        >
          <Animated.View style={{ transform: [{ scale: buttonAnim }] }}>
            <CustomText style={[styles.submitButtonText, { color: colors.white }]} fontSize={16} fontWeight="600">
              Continue to Upload
            </CustomText>
          </Animated.View>
        </TouchableOpacity>
        
        {!isFormValid && (
          <CustomText style={[styles.validationMessage, { color: colors.error }]} fontSize={12}>
            Please enter a title to continue
          </CustomText>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fieldContainer: {
    marginBottom: 24,
  },
  fieldLabel: {
    marginBottom: 8,
  },
  textInput: {
    height: 48,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
    fontSize: 16,
  },
  fieldFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  characterCount: {
    opacity: 0.7,
  },
  warning: {
    fontWeight: '500',
  },
  categoriesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    minWidth: 80,
    alignItems: 'center',
  },
  categoryText: {
    textAlign: 'center',
  },
  tagsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addTagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
  },
  addTagText: {
    fontWeight: '500',
  },
  selectedTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  selectedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  selectedTagText: {
    fontWeight: '500',
  },
  removeTagButton: {
    padding: 2,
  },
  suggestedTagsContainer: {
    gap: 12,
  },
  suggestedTagsTitle: {
    marginBottom: 8,
  },
  suggestedTagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestedTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  suggestedTagText: {
    fontWeight: '500',
  },
  privacyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  privacyInfo: {
    flex: 1,
  },
  privacyDescription: {
    marginTop: 4,
    lineHeight: 16,
  },
  toggleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  submitButton: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  submitButtonText: {
    textAlign: 'center',
  },
  validationMessage: {
    marginTop: 8,
    textAlign: 'center',
  },
});