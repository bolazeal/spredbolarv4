import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import BackupService from '../../services/BackupService';

const Backup = ({ navigation }: any) => {
  const [lastBackup, setLastBackup] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadLastBackup();
  }, []);

  const loadLastBackup = async () => {
    const backup = await BackupService.getInstance().getLastBackup();
    setLastBackup(backup);
  };

  const createBackup = async () => {
    setLoading(true);
    try {
      const backupData = await BackupService.getInstance().createBackup();
      await Share.share({
        message: 'Spred App Backup Data',
        title: 'Backup Data',
        url: `data:text/plain;base64,${btoa(backupData)}`,
      });
      loadLastBackup();
      Alert.alert('Success', 'Backup created successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to create backup');
    } finally {
      setLoading(false);
    }
  };

  const restoreBackup = () => {
    Alert.alert(
      'Restore Backup',
      'This will replace all current data. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restore',
          style: 'destructive',
          onPress: () => {
            // In a real app, this would open a file picker
            Alert.alert('Info', 'Please select backup file to restore');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Backup & Restore</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Last Backup</Text>
          {lastBackup ? (
            <View style={styles.backupInfo}>
              <Icon name={ICONS.BACKUP} size={24} color="#4CAF50" />
              <View style={styles.backupDetails}>
                <Text style={styles.backupDate}>
                  {new Date(lastBackup.timestamp).toLocaleDateString()}
                </Text>
                <Text style={styles.backupTime}>
                  {new Date(lastBackup.timestamp).toLocaleTimeString()}
                </Text>
              </View>
            </View>
          ) : (
            <Text style={styles.noBackup}>No backup found</Text>
          )}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={createBackup}
            disabled={loading}
          >
            <Icon name={ICONS.BACKUP} size={20} color="#fff" />
            <Text style={styles.actionText}>
              {loading ? 'Creating...' : 'Create Backup'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={restoreBackup}>
            <Icon name={ICONS.RESTORE} size={20} color="#fff" />
            <Text style={styles.actionText}>Restore Backup</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            Backup includes your profile, watch history, favorites, and settings.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  backupInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
  },
  backupDetails: {
    marginLeft: 12,
  },
  backupDate: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  backupTime: {
    fontSize: 14,
    color: '#ccc',
  },
  noBackup: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    padding: 20,
  },
  actions: {
    gap: 16,
    marginBottom: 32,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  info: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default Backup;