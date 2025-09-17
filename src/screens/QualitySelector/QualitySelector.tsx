import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ModalStackScreenProps } from '../../@types/navigation';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

type QualitySelectorProps = ModalStackScreenProps<'QualitySelector'>;

interface QualityOption {
  id: string;
  label: string;
  resolution: string;
  bitrate: string;
  description: string;
}

const QualitySelector: React.FC<QualitySelectorProps> = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { videoId } = route.params as { videoId: string };

  const [selectedQuality, setSelectedQuality] = useState<string>('auto');

  const qualityOptions: QualityOption[] = [
    {
      id: 'auto',
      label: 'Auto',
      resolution: 'Adaptive',
      bitrate: 'Variable',
      description: 'Automatically adjusts based on connection',
    },
    {
      id: '1080p',
      label: '1080p HD',
      resolution: '1920x1080',
      bitrate: '8 Mbps',
      description: 'High definition, best quality',
    },
    {
      id: '720p',
      label: '720p HD',
      resolution: '1280x720',
      bitrate: '5 Mbps',
      description: 'Good quality, moderate data usage',
    },
    {
      id: '480p',
      label: '480p',
      resolution: '854x480',
      bitrate: '2.5 Mbps',
      description: 'Standard quality, low data usage',
    },
    {
      id: '360p',
      label: '360p',
      resolution: '640x360',
      bitrate: '1 Mbps',
      description: 'Basic quality, minimal data usage',
    },
  ];

  const handleQualitySelect = (qualityId: string) => {
    setSelectedQuality(qualityId);
    // Here you would typically update the video player quality
    console.log(`Quality selected: ${qualityId} for video: ${videoId}`);
    
    // Close the modal after selection
    setTimeout(() => {
      navigation.goBack();
    }, 300);
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.backdrop} />
      
      <View style={styles.modalContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Video Quality</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Icon name={ICONS.CLOSE} size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
          {qualityOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.qualityOption,
                selectedQuality === option.id && styles.selectedOption,
              ]}
              onPress={() => handleQualitySelect(option.id)}
            >
              <View style={styles.optionContent}>
                <View style={styles.optionHeader}>
                  <Text style={styles.qualityLabel}>{option.label}</Text>
                  {selectedQuality === option.id && (
                    <Icon name={ICONS.CHECK} size={20} color="#F45303" />
                  )}
                </View>
                
                <Text style={styles.qualityResolution}>{option.resolution}</Text>
                <Text style={styles.qualityBitrate}>Bitrate: {option.bitrate}</Text>
                <Text style={styles.qualityDescription}>{option.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Higher quality uses more data. Auto quality adjusts automatically based on your connection speed.
          </Text>
        </View>
      </View>
    </View>
  );
};

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#2a2a2a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.8,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    padding: 4,
  },
  optionsList: {
    paddingHorizontal: 20,
  },
  qualityOption: {
    backgroundColor: '#333',
    borderRadius: 12,
    marginVertical: 6,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    borderColor: '#F45303',
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
  },
  optionContent: {
    flex: 1,
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  qualityLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  qualityResolution: {
    fontSize: 14,
    color: '#F45303',
    marginBottom: 2,
  },
  qualityBitrate: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 4,
  },
  qualityDescription: {
    fontSize: 12,
    color: '#999',
    lineHeight: 16,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default QualitySelector;