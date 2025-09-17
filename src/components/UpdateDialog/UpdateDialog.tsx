import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Linking,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ModalStackScreenProps } from '../../@types/navigation';
import { Icon } from '../Icon/Icon';
import { ICONS } from '../../constants/icons';

type UpdateDialogProps = ModalStackScreenProps<'UpdateDialog'>;

interface UpdateInfo {
  version: string;
  title: string;
  description: string;
  features: string[];
  isRequired: boolean;
  downloadUrl?: string;
}

const UpdateDialog: React.FC<UpdateDialogProps> = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { updateInfo } = route.params as { updateInfo: UpdateInfo };

  const handleUpdate = async () => {
    try {
      if (updateInfo.downloadUrl) {
        await Linking.openURL(updateInfo.downloadUrl);
      } else {
        // Default to app store
        const storeUrl = Platform.OS === 'ios' 
          ? 'https://apps.apple.com/app/spred/id123456789'
          : 'https://play.google.com/store/apps/details?id=com.spred.app';
        await Linking.openURL(storeUrl);
      }
    } catch (error) {
      console.error('Failed to open update URL:', error);
    }
    
    if (!updateInfo.isRequired) {
      navigation.goBack();
    }
  };

  const handleLater = () => {
    if (!updateInfo.isRequired) {
      navigation.goBack();
    }
  };

  const handleClose = () => {
    if (!updateInfo.isRequired) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.backdrop} />
      
      <View style={styles.dialogContent}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Icon name={ICONS.SYSTEM_UPDATE} size={48} color="#F45303" />
          </View>
          
          {!updateInfo.isRequired && (
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Icon name={ICONS.CLOSE} size={24} color="#666" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{updateInfo.title}</Text>
          <Text style={styles.version}>Version {updateInfo.version}</Text>
          
          <Text style={styles.description}>{updateInfo.description}</Text>

          {updateInfo.features && updateInfo.features.length > 0 && (
            <View style={styles.featuresContainer}>
              <Text style={styles.featuresTitle}>What's New:</Text>
              {updateInfo.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Icon name={ICONS.FIBER_MANUAL_RECORD} size={6} color="#F45303" style={styles.bullet} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          )}

          {updateInfo.isRequired && (
            <View style={styles.requiredNotice}>
              <Icon name={ICONS.WARNING} size={20} color="#FF9800" />
              <Text style={styles.requiredText}>
                This update is required to continue using the app
              </Text>
            </View>
          )}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.updateButton]}
            onPress={handleUpdate}
          >
            <Text style={styles.updateButtonText}>
              {updateInfo.isRequired ? 'Update Now' : 'Update'}
            </Text>
          </TouchableOpacity>

          {!updateInfo.isRequired && (
            <TouchableOpacity
              style={[styles.button, styles.laterButton]}
              onPress={handleLater}
            >
              <Text style={styles.laterButtonText}>Later</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  dialogContent: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    width: SCREEN_WIDTH - 40,
    maxWidth: 400,
    overflow: 'hidden',
  },
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingHorizontal: 20,
    position: 'relative',
  },
  iconContainer: {
    marginBottom: 16,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 4,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 4,
  },
  version: {
    fontSize: 14,
    color: '#F45303',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    marginTop: 8,
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#ccc',
    flex: 1,
    lineHeight: 20,
  },
  requiredNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  requiredText: {
    fontSize: 14,
    color: '#FF9800',
    marginLeft: 8,
    flex: 1,
  },
  actions: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  updateButton: {
    backgroundColor: '#F45303',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  laterButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#666',
  },
  laterButtonText: {
    color: '#ccc',
    fontSize: 16,
  },
});

export default UpdateDialog;