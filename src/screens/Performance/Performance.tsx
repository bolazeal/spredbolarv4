import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import CacheService from '../../services/CacheService';
import SecurityService from '../../services/SecurityService';
import OfflineService from '../../services/OfflineService';

const Performance = ({ navigation }: any) => {
  const [cacheSize, setCacheSize] = useState(0);
  const [offlineStats, setOfflineStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPerformanceData();
  }, []);

  const loadPerformanceData = async () => {
    try {
      const stats = await OfflineService.getInstance().getOfflineStats();
      setOfflineStats(stats);
    } catch (error) {
      console.error('Failed to load performance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearCache = async () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached data. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await CacheService.getInstance().clear();
            setCacheSize(0);
            Alert.alert('Success', 'Cache cleared successfully');
          },
        },
      ]
    );
  };

  const clearOfflineData = async () => {
    Alert.alert(
      'Clear Offline Data',
      'This will remove all downloaded content. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await OfflineService.getInstance().clearOfflineData();
            loadPerformanceData();
            Alert.alert('Success', 'Offline data cleared');
          },
        },
      ]
    );
  };

  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const StatCard = ({ title, value, icon, color = '#F45303', onPress }: any) => (
    <TouchableOpacity style={styles.statCard} onPress={onPress}>
      <View style={styles.statHeader}>
        <Icon name={icon} size={24} color={color} />
        <Text style={styles.statTitle}>{title}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Loading performance data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Performance</Text>
        <TouchableOpacity onPress={loadPerformanceData}>
          <Icon name={ICONS.REFRESH} size={24} color="#F45303" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Storage Usage</Text>
          
          <StatCard
            title="Cache Size"
            value={formatSize(cacheSize)}
            icon={ICONS.STORAGE}
            color="#2196F3"
          />
          
          <StatCard
            title="Offline Content"
            value={`${offlineStats?.totalContent || 0} items`}
            icon={ICONS.CLOUD_DOWNLOAD}
            color="#4CAF50"
          />
          
          <StatCard
            title="Total Storage"
            value={formatSize(offlineStats?.totalSize || 0)}
            icon={ICONS.FOLDER}
            color="#FF9800"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton} onPress={clearCache}>
            <Icon name={ICONS.CLEAR_ALL} size={20} color="#fff" />
            <Text style={styles.actionText}>Clear Cache</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={clearOfflineData}>
            <Icon name={ICONS.DELETE_SWEEP} size={20} color="#fff" />
            <Text style={styles.actionText}>Clear Offline Data</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              CacheService.getInstance().clearExpired();
              Alert.alert('Success', 'Expired cache cleared');
            }}
          >
            <Icon name={ICONS.AUTO_DELETE} size={20} color="#fff" />
            <Text style={styles.actionText}>Clear Expired Cache</Text>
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

export default Performance;