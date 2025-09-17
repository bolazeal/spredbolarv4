import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
  Modal,
  ActivityIndicator,
  FlatList,
  Dimensions,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

interface SelectedMedia {
  uri: string;
  type: string;
  fileName: string;
  fileSize?: number;
  duration?: number;
  width?: number;
  height?: number;
  thumbnail?: string;
}

interface UploadSettings {
  quality: 'low' | 'medium' | 'high';
  privacy: 'public' | 'private' | 'unlisted';
  allowComments: boolean;
  allowDownloads: boolean;
  monetize: boolean;
  schedulePost?: Date;
  tags: string[];
}

interface ContentMetadata {
  title: string;
  description: string;
  category: string;
  tags: string[];
  language: string;
  ageRestriction: boolean;
}

const Upload: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { colors } = theme;
  const [selectedMedia, setSelectedMedia] = useState<SelectedMedia | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [showTagInput, setShowTagInput] = useState(false);
  const [newTag, setNewTag] = useState('');

  const [uploadSettings, setUploadSettings] = useState<UploadSettings>({
    quality: 'high',
    privacy: 'public',
    allowComments: true,
    allowDownloads: true,
    monetize: false,
    tags: [],
  });

  const [contentMetadata, setContentMetadata] = useState<ContentMetadata>({
    title: '',
    description: '',
    category: 'General',
    tags: [],
    language: 'en',
    ageRestriction: false,
  });

  const categories = [
    'General', 'Entertainment', 'Education', 'Music', 'Gaming', 'Sports', 'Technology',
    'Comedy', 'News', 'Beauty', 'Fashion', 'Food', 'Travel', 'Fitness', 'DIY', 'Science',
    'Animals', 'Vehicles', 'Art', 'Dance', 'Documentary', 'ASMR', 'Podcast', 'Tutorial'
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'yo', name: 'Yoruba' },
    { code: 'ig', name: 'Igbo' },
    { code: 'ha', name: 'Hausa' },
  ];

  const handleSelectMedia = () => {
    // Demo mode - simulate media selection
    Alert.alert(
      'Demo Mode',
      'This is a demo version. Media selection is disabled for now.',
      [
        {
          text: 'Simulate Selection',
          onPress: () => {
            // Simulate selecting a demo video
            const demoMedia: SelectedMedia = {
              uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
              type: 'video/mp4',
              fileName: 'demo_video.mp4',
              fileSize: 50 * 1024 * 1024, // 50MB
              duration: 15, // 15 seconds
              width: 1280,
              height: 720,
            };

            setSelectedMedia(demoMedia);
            console.log('🎬 Demo media selected:', demoMedia);
            Alert.alert('Demo Media Selected', 'Demo video loaded successfully!');
          }
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleRemoveMedia = () => {
    setSelectedMedia(null);
    setTitle('');
    setDescription('');
    setUploadSettings(prev => ({ ...prev, tags: [] }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !uploadSettings.tags.includes(newTag.trim())) {
      const updatedTags = [...uploadSettings.tags, newTag.trim()];
      setUploadSettings(prev => ({ ...prev, tags: updatedTags }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setUploadSettings(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSettingsChange = (key: keyof UploadSettings, value: any) => {
    setUploadSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleUpload = async () => {
    try {
      if (!selectedMedia) {
        Alert.alert('No Media', 'Please select a video or photo first.');
        return;
      }
      if (!title.trim()) {
        Alert.alert('Missing Title', 'Please enter a title for your content.');
        return;
      }

      // Demo mode - show upload simulation
      Alert.alert(
        'Demo Mode',
        'This is a demo version. Actual upload functionality is disabled.\n\n' +
        'In the full version, your content would be uploaded with:\n\n' +
        `• Title: ${title}\n` +
        `• Category: ${category}\n` +
        `• Tags: ${uploadSettings.tags.join(', ') || 'None'}\n` +
        `• Privacy: ${uploadSettings.privacy}\n` +
        `• Quality: ${uploadSettings.quality}`,
        [
          {
            text: 'Simulate Upload',
            onPress: () => {
              setIsUploading(true);
              setUploadProgress(0);
              console.log('🚀 Simulating upload for:', selectedMedia.fileName);

              // Simulate upload progress
              const uploadInterval = setInterval(() => {
                setUploadProgress(prev => {
                  if (prev >= 100) {
                    clearInterval(uploadInterval);
                    return 100;
                  }
                  return prev + Math.random() * 15; // Random progress increments
                });
              }, 500);

              // Mock upload process
              setTimeout(() => {
                clearInterval(uploadInterval);
                setIsUploading(false);
                setUploadProgress(100);

                const mediaType = selectedMedia.type.startsWith('video/') ? 'video' : 'photo';
                const fileSize = selectedMedia.fileSize ? ` (${(selectedMedia.fileSize / (1024 * 1024)).toFixed(1)}MB)` : '';

                Alert.alert(
                  'Demo Upload Complete! 🎉',
                  `This was a simulation of uploading ${mediaType} "${selectedMedia.fileName}"${fileSize}.\n\n` +
                  'In the full version, your content would be live on the platform!'
                );

                // Reset form
                setSelectedMedia(null);
                setTitle('');
                setDescription('');
                setCategory('General');
                setUploadSettings(prev => ({
                  ...prev,
                  tags: [],
                }));
                setUploadProgress(0);
              }, 3000); // 3 second demo upload
            }
          },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
    } catch (error) {
      console.error('Upload error:', error);
      setIsUploading(false);
      setUploadProgress(0);
      Alert.alert('Error', 'An error occurred during upload. Please try again.');
    }
  };

  const renderMediaSelector = () => (
    <TouchableOpacity
      style={[styles.mediaSelector, {
        backgroundColor: selectedMedia ? '#2a2a2a' : 'transparent',
        borderColor: selectedMedia ? '#F45303' : '#666',
        borderStyle: selectedMedia ? 'solid' : 'dashed'
      }]}
      onPress={handleSelectMedia}
    >
      <View style={styles.mediaSelectorContent} accessible={false} accessibilityElementsHidden={false}>
        <View style={[styles.uploadIcon, {
          backgroundColor: selectedMedia ? '#4CAF50' : '#F45303'
        }]} accessible={false} accessibilityElementsHidden={false}>
          <CustomText style={styles.uploadIconText} fontSize={24}>
            {selectedMedia ? "✅" : "📹"}
          </CustomText>
        </View>
        <View style={styles.titleContainer}>
          <CustomText style={[styles.mediaSelectorTitle, {
            color: selectedMedia ? '#4CAF50' : colors.text
          }]} fontSize={18} fontWeight="600">
            {selectedMedia ? '✅ Demo Media Selected' : 'Select Demo Video or Photo'}
          </CustomText>
          {selectedMedia && (
            <View style={styles.selectedIndicator}>
              <CustomText style={styles.selectedText} fontSize={12} fontWeight="bold">
                ACTIVE
              </CustomText>
            </View>
          )}
        </View>
        <CustomText style={[styles.mediaSelectorSubtitle, {
          color: selectedMedia ? '#4CAF50' : colors.textSecondary
        }]} fontSize={14}>
          {selectedMedia ? `📁 ${selectedMedia.fileName}${selectedMedia.fileSize ? ` (${(selectedMedia.fileSize / (1024 * 1024)).toFixed(1)}MB)` : ''}` : 'Tap to simulate media selection'}
        </CustomText>
      </View>
    </TouchableOpacity>
  );

  const renderTagsSection = () => (
    <View style={styles.tagsContainer}>
      <View style={styles.tagsHeader}>
        <CustomText style={[styles.label, { color: colors.text }]} fontSize={16} fontWeight="600">
          Tags
        </CustomText>
        <TouchableOpacity
          style={styles.addTagButton}
          onPress={() => setShowTagInput(!showTagInput)}
        >
          <Icon name={ICONS.ADD || 'add'} size={20} color="#F45303" />
        </TouchableOpacity>
      </View>

      {showTagInput && (
        <View style={styles.tagInputContainer}>
          <TextInput
            style={[styles.tagInput, {
              backgroundColor: '#2a2a2a',
              color: colors.text,
              borderColor: newTag ? '#F45303' : '#666'
            }]}
            placeholder="Add a tag..."
            placeholderTextColor={colors.textSecondary}
            value={newTag}
            onChangeText={setNewTag}
            onSubmitEditing={handleAddTag}
            maxLength={20}
          />
          <TouchableOpacity
            style={[styles.tagAddButton, { backgroundColor: newTag.trim() ? '#F45303' : '#666' }]}
            onPress={handleAddTag}
            disabled={!newTag.trim()}
          >
            <CustomText style={styles.tagAddButtonText} fontSize={14} fontWeight="600">
              Add
            </CustomText>
          </TouchableOpacity>
        </View>
      )}

      {uploadSettings.tags.length > 0 && (
        <View style={styles.tagsList}>
          {uploadSettings.tags.map((tag, index) => (
            <View key={index} style={styles.tagChip}>
              <CustomText style={styles.tagText} fontSize={12}>
                #{tag}
              </CustomText>
              <TouchableOpacity
                style={styles.tagRemoveButton}
                onPress={() => handleRemoveTag(tag)}
              >
                <Icon name={ICONS.CLOSE || 'close'} size={12} color="#F45303" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  const renderSettingsButton = () => (
    <TouchableOpacity
      style={styles.settingsButton}
      onPress={() => setShowSettings(true)}
    >
      <Icon name={ICONS.SETTINGS || 'settings'} size={20} color="#F45303" />
      <CustomText style={styles.settingsButtonText} fontSize={14} fontWeight="600">
        Upload Settings
      </CustomText>
      <Icon name={ICONS.CHEVRON_RIGHT || 'chevron-right'} size={16} color="#666" />
    </TouchableOpacity>
  );

  const renderUploadProgress = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressHeader}>
        <CustomText style={[styles.progressTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
          Uploading...
        </CustomText>
        <CustomText style={[styles.progressText, { color: colors.textSecondary }]} fontSize={14}>
          {Math.round(uploadProgress)}%
        </CustomText>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${uploadProgress}%` }]} />
      </View>
      <CustomText style={[styles.progressDetails, { color: colors.textSecondary }]} fontSize={12}>
        {selectedMedia?.fileName}
      </CustomText>
    </View>
  );

  const renderSettingsModal = () => (
    <Modal
      visible={showSettings}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSettings(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.settingsModal, { backgroundColor: colors.background }]}>
          <View style={styles.modalHeader}>
            <CustomText style={[styles.modalTitle, { color: colors.text }]} fontSize={18} fontWeight="bold">
              Upload Settings
            </CustomText>
            <TouchableOpacity onPress={() => setShowSettings(false)}>
              <Icon name={ICONS.CLOSE || 'close'} size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.settingsContent}>
            {/* Quality Setting */}
            <View style={styles.settingSection}>
              <CustomText style={[styles.settingLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
                Quality
              </CustomText>
              <View style={styles.settingOptions}>
                {['low', 'medium', 'high'].map((quality) => (
                  <TouchableOpacity
                    key={quality}
                    style={[styles.settingOption, {
                      backgroundColor: uploadSettings.quality === quality ? '#F45303' : '#2a2a2a',
                    }]}
                    onPress={() => handleSettingsChange('quality', quality)}
                  >
                    <CustomText style={[styles.settingOptionText, {
                      color: uploadSettings.quality === quality ? '#fff' : colors.text,
                    }]} fontSize={12} fontWeight="500">
                      {quality.charAt(0).toUpperCase() + quality.slice(1)}
                    </CustomText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Privacy Setting */}
            <View style={styles.settingSection}>
              <CustomText style={[styles.settingLabel, { color: colors.text }]} fontSize={14} fontWeight="600">
                Privacy
              </CustomText>
              <View style={styles.settingOptions}>
                {['public', 'private', 'unlisted'].map((privacy) => (
                  <TouchableOpacity
                    key={privacy}
                    style={[styles.settingOption, {
                      backgroundColor: uploadSettings.privacy === privacy ? '#F45303' : '#2a2a2a',
                    }]}
                    onPress={() => handleSettingsChange('privacy', privacy)}
                  >
                    <CustomText style={[styles.settingOptionText, {
                      color: uploadSettings.privacy === privacy ? '#fff' : colors.text,
                    }]} fontSize={12} fontWeight="500">
                      {privacy.charAt(0).toUpperCase() + privacy.slice(1)}
                    </CustomText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Toggle Settings */}
            {[
              { key: 'allowComments', label: 'Allow Comments', icon: ICONS.COMMENT || 'chat' },
              { key: 'allowDownloads', label: 'Allow Downloads', icon: ICONS.DOWNLOAD || 'download' },
              { key: 'monetize', label: 'Monetize Content', icon: ICONS.MONETIZE || 'attach-money' },
            ].map((setting) => (
              <View key={setting.key} style={styles.toggleSetting}>
                <View style={styles.toggleSettingLeft}>
                  <Icon name={setting.icon} size={20} color={colors.textSecondary} />
                  <CustomText style={[styles.toggleSettingLabel, { color: colors.text }]} fontSize={14}>
                    {setting.label}
                  </CustomText>
                </View>
                <TouchableOpacity
                  style={styles.toggleSwitch}
                  onPress={() => handleSettingsChange(setting.key as keyof UploadSettings, !uploadSettings[setting.key as keyof UploadSettings])}
                >
                  <View style={[styles.toggleTrack, uploadSettings[setting.key as keyof UploadSettings] && styles.toggleTrackActive]}>
                    <View style={[styles.toggleThumb, uploadSettings[setting.key as keyof UploadSettings] && styles.toggleThumbActive]} />
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity
            style={styles.saveSettingsButton}
            onPress={() => setShowSettings(false)}
          >
            <CustomText style={styles.saveSettingsButtonText} fontSize={16} fontWeight="600">
              Save Settings
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const renderCategorySelector = () => (
    <View style={styles.categoryContainer} accessible={false} accessibilityElementsHidden={false}>
      <CustomText style={[styles.label, { color: colors.text }]} fontSize={16} fontWeight="600">
        Category
      </CustomText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryChip, {
              backgroundColor: category === cat ? '#F45303' : '#2a2a2a',
              borderColor: category === cat ? '#F45303' : '#666'
            }]}
            onPress={() => setCategory(cat)}
          >
            <CustomText style={[styles.categoryText, {
              color: category === cat ? '#fff' : colors.textSecondary
            }]} fontSize={14}>
              {cat}
            </CustomText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]} accessible={false} accessibilityElementsHidden={false}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />

      {/* Demo Banner */}
      <View style={styles.demoBanner}>
        <CustomText style={styles.demoBannerText} fontSize={12} fontWeight="bold">
          🎬 DEMO MODE - Upload functionality is simulated
        </CustomText>
      </View>

      {/* Header with back button */}
      <View style={styles.headerContainer} accessible={false} accessibilityElementsHidden={false}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT || 'arrow-back'} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={[styles.headerTitle, { color: colors.text }]} fontSize={20} fontWeight="bold">
          Create
        </CustomText>
        <View style={styles.placeholder} accessible={false} accessibilityElementsHidden={false} />
      </View>
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.content} accessible={false} accessibilityElementsHidden={false}>
          {/* Header */}
          <View style={styles.pageHeader} accessible={false} accessibilityElementsHidden={false}>
            <CustomText style={[styles.title, { color: colors.text }]} fontSize={28} fontWeight="bold">
              Create
            </CustomText>
            <CustomText style={[styles.subtitle, { color: colors.textSecondary }]} fontSize={16}>
              Share your story with the world
            </CustomText>
          </View>

          {/* Media Selector */}
          {renderMediaSelector()}

          {/* Form */}
          <View style={styles.form} accessible={false} accessibilityElementsHidden={false}>
            <View style={styles.inputGroup} accessible={false} accessibilityElementsHidden={false}>
              <CustomText style={[styles.label, { color: colors.text }]} fontSize={16} fontWeight="600">
                Title *
              </CustomText>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: '#2a2a2a',
                  color: colors.text,
                  borderColor: title ? '#F45303' : '#666'
                }]}
                placeholder="Give your content a catchy title"
                placeholderTextColor={colors.textSecondary}
                value={title || ''}
                onChangeText={(text) => setTitle(text || '')}
                maxLength={100}
              />
            </View>

            <View style={styles.inputGroup} accessible={false} accessibilityElementsHidden={false}>
              <CustomText style={[styles.label, { color: colors.text }]} fontSize={16} fontWeight="600">
                Description
              </CustomText>
              <TextInput
                style={[styles.textArea, { 
                  backgroundColor: '#2a2a2a',
                  color: colors.text,
                  borderColor: description ? '#F45303' : '#666'
                }]}
                placeholder="Tell viewers about your content..."
                placeholderTextColor={colors.textSecondary}
                value={description || ''}
                onChangeText={(text) => setDescription(text || '')}
                multiline
                numberOfLines={4}
                maxLength={500}
              />
            </View>

            {renderCategorySelector()}

            {renderTagsSection()}

            {renderSettingsButton()}

            {isUploading && renderUploadProgress()}
          </View>

          {/* Upload Tips */}
          <View style={styles.tipsContainer} accessible={false} accessibilityElementsHidden={false}>
            <CustomText style={[styles.tipsTitle, { color: colors.text }]} fontSize={16} fontWeight="600">
              {"💡"} Upload Tips
            </CustomText>
            <View style={styles.tipsList} accessible={false} accessibilityElementsHidden={false}>
              <View style={styles.tip} accessible={false} accessibilityElementsHidden={false}>
                <CustomText style={styles.tipBullet}>•</CustomText>
                <CustomText style={[styles.tipText, { color: colors.textSecondary }]} fontSize={14}>
                  Keep videos under 100MB for faster uploads
                </CustomText>
              </View>
              <View style={styles.tip} accessible={false} accessibilityElementsHidden={false}>
                <CustomText style={styles.tipBullet}>•</CustomText>
                <CustomText style={[styles.tipText, { color: colors.textSecondary }]} fontSize={14}>
                  Use clear titles and descriptions for better discovery
                </CustomText>
              </View>
              <View style={styles.tip} accessible={false} accessibilityElementsHidden={false}>
                <CustomText style={styles.tipBullet}>•</CustomText>
                <CustomText style={[styles.tipText, { color: colors.textSecondary }]} fontSize={14}>
                  Choose the right category to reach your audience
                </CustomText>
              </View>
            </View>
          </View>

          {/* Upload Button */}
          {(() => {
            const isDisabled = !selectedMedia || !title.trim() || isUploading;
            const buttonColor = (selectedMedia && title.trim()) ? '#F45303' : '#666';

            console.log('🎯 Upload Button State:', {
              hasMedia: !!selectedMedia,
              hasTitle: !!title.trim(),
              isUploading,
              isDisabled,
              buttonColor
            });

            return (
              <TouchableOpacity
                style={[styles.uploadButton, {
                  backgroundColor: buttonColor,
                  opacity: isUploading ? 0.7 : 1
                }]}
                onPress={handleUpload}
                disabled={isDisabled}
              >
                <CustomText style={styles.uploadButtonText} fontSize={16} fontWeight="600">
                  {isUploading ? "⏳ Simulating Upload..." :
                   !selectedMedia ? "📁 Select Demo Media First" :
                   !title.trim() ? "✏️ Add Title First" :
                   "🚀 Simulate Upload"}
                </CustomText>
              </TouchableOpacity>
            );
          })()}
        </View>
      </ScrollView>

      {/* Settings Modal - rendered as sibling to ScrollView, not nested */}
      {renderSettingsModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  demoBanner: {
    backgroundColor: '#F45303',
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBannerText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 24, // Same width as back button for alignment
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  pageHeader: {
    marginBottom: 32,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    lineHeight: 22,
  },
  mediaSelector: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 32,
    marginBottom: 24,
    alignItems: 'center',
  },
  mediaSelectorContent: {
    alignItems: 'center',
  },
  uploadIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  uploadIconText: {
    color: '#fff',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  mediaSelectorTitle: {
    marginBottom: 4,
  },
  selectedIndicator: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
  },
  selectedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mediaSelectorSubtitle: {
    textAlign: 'center',
    lineHeight: 18,
  },
  form: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryScroll: {
    marginTop: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 12,
  },
  categoryText: {
    fontWeight: '500',
  },
  tipsContainer: {
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  tipsTitle: {
    marginBottom: 12,
  },
  tipsList: {
    gap: 8,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipBullet: {
    color: '#F45303',
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    lineHeight: 18,
  },
  uploadButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadButtonText: {
    color: '#fff',
  },

  // Tags Section Styles
  tagsContainer: {
    marginBottom: 20,
  },
  tagsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addTagButton: {
    padding: 4,
  },
  tagInputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  tagInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  tagAddButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagAddButtonText: {
    color: '#fff',
  },
  tagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#666',
  },
  tagText: {
    color: '#F45303',
    marginRight: 6,
  },
  tagRemoveButton: {
    padding: 2,
  },

  // Settings Button Styles
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666',
    marginBottom: 20,
  },
  settingsButtonText: {
    color: '#F45303',
    marginLeft: 8,
    marginRight: 8,
  },

  // Upload Progress Styles
  progressContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#666',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressTitle: {
    fontWeight: '600',
  },
  progressText: {
    fontWeight: '500',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#666',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#F45303',
    borderRadius: 3,
  },
  progressDetails: {
    textAlign: 'center',
  },

  // Settings Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  settingsModal: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#666',
  },
  modalTitle: {
    fontWeight: 'bold',
  },
  settingsContent: {
    maxHeight: '60%',
  },
  settingSection: {
    marginBottom: 24,
  },
  settingLabel: {
    marginBottom: 12,
  },
  settingOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  settingOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
  },
  settingOptionText: {
    fontWeight: '500',
  },
  toggleSetting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  toggleSettingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleSettingLabel: {
    marginLeft: 12,
  },
  toggleSwitch: {
    width: 40,
    height: 24,
  },
  toggleTrack: {
    width: '100%',
    height: '100%',
    backgroundColor: '#666',
    borderRadius: 12,
    justifyContent: 'center',
    padding: 2,
  },
  toggleTrackActive: {
    backgroundColor: '#F45303',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  saveSettingsButton: {
    backgroundColor: '#F45303',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveSettingsButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Upload;