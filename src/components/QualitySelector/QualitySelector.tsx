import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import QualityService from '../../services/QualityService';

interface QualitySelectorProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (quality: string) => void;
  currentQuality: string;
}

const QualitySelector: React.FC<QualitySelectorProps> = ({
  visible,
  onClose,
  onSelect,
  currentQuality,
}) => {
  const [qualities, setQualities] = useState<any[]>([]);

  useEffect(() => {
    loadQualities();
  }, []);

  const loadQualities = async () => {
    const availableQualities = QualityService.getInstance().getAvailableQualities();
    const qualitiesWithAccess = await Promise.all(
      availableQualities.map(async (quality) => ({
        ...quality,
        canPlay: await QualityService.getInstance().canPlayQuality(quality.value),
      }))
    );
    setQualities(qualitiesWithAccess);
  };

  const handleSelect = (quality: string) => {
    onSelect(quality);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Video Quality</Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name={ICONS.CLOSE} size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {qualities.map((quality) => (
            <TouchableOpacity
              key={quality.value}
              style={[
                styles.qualityOption,
                currentQuality === quality.value && styles.selectedOption,
                !quality.canPlay && styles.disabledOption,
              ]}
              onPress={() => quality.canPlay && handleSelect(quality.value)}
              disabled={!quality.canPlay}
            >
              <View style={styles.qualityInfo}>
                <Text style={[
                  styles.qualityLabel,
                  !quality.canPlay && styles.disabledText,
                ]}>
                  {quality.label}
                </Text>
                {quality.requiresPremium && !quality.canPlay && (
                  <Text style={styles.premiumText}>Premium</Text>
                )}
              </View>
              {currentQuality === quality.value && (
                <Icon name={ICONS.CHECK} size={20} color="#F45303" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#2a2a2a',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  qualityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  selectedOption: {
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
  },
  disabledOption: {
    opacity: 0.5,
  },
  qualityInfo: {
    flex: 1,
  },
  qualityLabel: {
    fontSize: 16,
    color: '#fff',
  },
  disabledText: {
    color: '#999',
  },
  premiumText: {
    fontSize: 12,
    color: '#F45303',
    marginTop: 2,
  },
});

export default QualitySelector;