import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import AnalyticsService from '../../services/AnalyticsService';
import PushNotificationService from '../../services/PushNotificationService';
import { UserService } from '../../services/user/UserService';

const Admin = ({ navigation }: any) => {
  const [stats, setStats] = useState<any>(null);
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationBody, setNotificationBody] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const analyticsStats = await AnalyticsService.getInstance().getSessionStats();
      setStats(analyticsStats);
    } catch (error) {
      console.error('Failed to load admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendBroadcastNotification = async () => {
    if (!notificationTitle.trim() || !notificationBody.trim()) {
      Alert.alert('Error', 'Please enter both title and message');
      return;
    }

    try {
      await PushNotificationService.getInstance().sendPushNotification(
        notificationTitle,
        notificationBody,
        { type: 'broadcast', timestamp: Date.now() }
      );
      
      Alert.alert('Success', 'Notification sent successfully');
      setNotificationTitle('');
      setNotificationBody('');
    } catch (error) {
      Alert.alert('Error', 'Failed to send notification');
    }
  };

  const clearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will clear all user data, analytics, and cache. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await AnalyticsService.getInstance().clearEvents();
            await PushNotificationService.getInstance().clearAll();
            Alert.alert('Success', 'All data cleared');
            loadAdminData();
          },
        },
      ]
    );
  };

  const StatCard = ({ title, value, icon, color = '#F45303' }: any) => {
    // Ensure icon has a valid value to prevent undefined icon warnings
    const validIcon = icon || ICONS.HELP_OUTLINE;
    
    return (
      <View style={[styles.statCard, { borderLeftColor: color }]}>
        <View style={styles.statHeader}>
          <Icon name={validIcon} size={24} color={color} />
          <Text style={styles.statTitle}>{title}</Text>
        </View>
        <Text style={styles.statValue}>{value}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Loading admin panel...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Admin Panel</Text>
        <TouchableOpacity onPress={loadAdminData}>
          <Icon name={ICONS.REFRESH} size={24} color="#F45303" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Statistics</Text>
          
          <StatCard
            title="Total Sessions"
            value={stats?.totalSessions || 0}
            icon={ICONS.ANALYTICS}
            color="#4CAF50"
          />
          
          <StatCard
            title="Screen Views"
            value={stats?.totalScreenViews || 0}
            icon={ICONS.VISIBILITY}
            color="#2196F3"
          />
          
          <StatCard
            title="Video Plays"
            value={stats?.totalVideoPlays || 0}
            icon={ICONS.PLAY_CIRCLE}
            color="#F45303"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Send Notification</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Notification Title"
            placeholderTextColor="#999"
            value={notificationTitle}
            onChangeText={setNotificationTitle}
          />
          
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Notification Message"
            placeholderTextColor="#999"
            value={notificationBody}
            onChangeText={setNotificationBody}
            multiline
            numberOfLines={3}
          />
          
          <TouchableOpacity
            style={styles.sendButton}
            onPress={sendBroadcastNotification}
          >
            <Icon name={ICONS.SEND} size={20} color="#fff" />
            <Text style={styles.sendButtonText}>Send Broadcast</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Admin Actions</Text>
          
          <TouchableOpacity style={styles.actionButton} onPress={clearAllData}>
            <Icon name={ICONS.DELETE_FOREVER} size={20} color="#fff" />
            <Text style={styles.actionText}>Clear All Data</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Analytics')}
          >
            <Icon name={ICONS.BAR_CHART} size={20} color="#fff" />
            <Text style={styles.actionText}>View Analytics</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Performance')}
          >
            <Icon name={ICONS.SPEED} size={20} color="#fff" />
            <Text style={styles.actionText}>Performance Monitor</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 14,
    color: '#ccc',
    marginLeft: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  sendButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 12,
  },
  loadingText: {
    fontSize: 16,
    color: '#ccc',
  },
});

export default Admin;