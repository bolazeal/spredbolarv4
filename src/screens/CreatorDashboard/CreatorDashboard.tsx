import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import CreatorService, { CreatorStats } from '../../services/CreatorService';

const CreatorDashboard = ({ navigation }: any) => {
  const [stats, setStats] = useState<CreatorStats | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const creatorStats = await CreatorService.getInstance().getCreatorStats();
    setStats(creatorStats);
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await loadStats();
    } catch (error) {
      console.error('Error refreshing dashboard:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const formatCurrency = (amount: number | undefined) => {
    if (amount === undefined || amount === null) return '₦0';
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const formatNumber = (num: number | undefined) => {
    if (num === undefined || num === null) return '0';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (!stats) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Creator Dashboard</Text>
        <TouchableOpacity onPress={onRefresh}>
          <Icon name={ICONS.REFRESH} size={24} color="#F45303" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Revenue Overview */}
        <View style={styles.revenueCard}>
          <Text style={styles.cardTitle}>Total Revenue</Text>
          <Text style={styles.revenueAmount}>{formatCurrency(stats?.totalRevenue)}</Text>
          <Text style={styles.monthlyRevenue}>This month: {formatCurrency(stats?.monthlyRevenue)}</Text>

          <View style={styles.earningsBreakdown}>
            <View style={styles.earningItem}>
              <Text style={styles.earningLabel}>Downloads</Text>
              <Text style={styles.earningValue}>{formatCurrency((stats?.totalDownloads || 0) * 10)}</Text>
            </View>
            <View style={styles.earningItem}>
              <Text style={styles.earningLabel}>Spred Shares</Text>
              <Text style={styles.earningValue}>{formatCurrency((stats?.offlineShares || 0) * 5)}</Text>
            </View>
          </View>
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Icon name={ICONS.VIDEO_LIBRARY} size={24} color="#F45303" />
            <Text style={styles.metricValue}>{stats?.uploadedVideos || 0}</Text>
            <Text style={styles.metricLabel}>Videos</Text>
          </View>
          <View style={styles.metricCard}>
            <Icon name={ICONS.PEOPLE} size={24} color="#4CAF50" />
            <Text style={styles.metricValue}>{formatNumber(stats?.subscribersCount)}</Text>
            <Text style={styles.metricLabel}>Subscribers</Text>
          </View>
          <View style={styles.metricCard}>
            <Icon name={ICONS.EYE} size={24} color="#2196F3" />
            <Text style={styles.metricValue}>{formatNumber(stats?.totalViews)}</Text>
            <Text style={styles.metricLabel}>Views</Text>
          </View>
          <View style={styles.metricCard}>
            <Icon name={ICONS.DOWNLOAD_ARROW} size={24} color="#FF9800" />
            <Text style={styles.metricValue}>{formatNumber(stats?.totalDownloads)}</Text>
            <Text style={styles.metricLabel}>Downloads</Text>
          </View>
          <View style={styles.metricCard}>
            <Icon name={ICONS.STARS} size={24} color="#fff" />
            <Text style={styles.metricValue}>{formatNumber(stats?.offlineShares)}</Text>
            <Text style={styles.metricLabel}>Shares</Text>
          </View>
        </View>

        {/* Top Performing Videos */}
        <View style={styles.topVideosSection}>
          <Text style={styles.sectionTitle}>Top Performing Videos</Text>
          <View style={styles.topVideoCard}>
            <Text style={styles.topVideoTitle}>{stats?.videoStats?.[0]?.title || 'No videos yet'}</Text>
            <View style={styles.topVideoStats}>
              <Text style={styles.topVideoStat}>{formatNumber(stats?.videoStats?.[0]?.views)} views</Text>
              <Text style={styles.topVideoRevenue}>{formatCurrency(stats?.videoStats?.[0]?.revenue)}</Text>
            </View>
          </View>
        </View>

        {/* Analytics Summary */}
        <View style={styles.analyticsSection}>
          <Text style={styles.sectionTitle}>Analytics Summary</Text>
          <View style={styles.analyticsGrid}>
            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsValue}>85%</Text>
              <Text style={styles.analyticsLabel}>Completion Rate</Text>
            </View>
            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsValue}>4.8</Text>
              <Text style={styles.analyticsLabel}>Avg Rating</Text>
            </View>
            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsValue}>12min</Text>
              <Text style={styles.analyticsLabel}>Avg Watch Time</Text>
            </View>
          </View>
        </View>

        {/* Video Performance */}
        <View style={styles.videoSection}>
          <Text style={styles.sectionTitle}>All Videos</Text>
          {stats?.videoStats && stats.videoStats.length > 0 ? (
            stats.videoStats.map((video) => (
              <View key={video?.id || Math.random()} style={styles.videoCard}>
                <View style={styles.videoHeader}>
                  <Text style={styles.videoTitle}>{video?.title || 'Untitled Video'}</Text>
                  <Text style={styles.videoDate}>
                    {video?.uploadDate ? new Date(video.uploadDate).toLocaleDateString() : 'Unknown date'}
                  </Text>
                </View>

                <View style={styles.videoStats}>
                  <View style={styles.videoStat}>
                    <Icon name={ICONS.EYE} size={16} color="#999" />
                    <Text style={styles.videoStatText}>{formatNumber(video?.views)}</Text>
                  </View>
                  <View style={styles.videoStat}>
                    <Icon name={ICONS.DOWNLOAD_ARROW} size={16} color="#999" />
                    <Text style={styles.videoStatText}>{formatNumber(video?.downloads)}</Text>
                  </View>
                  <View style={styles.videoStat}>
                    <Icon name={ICONS.STARS} size={16} color="#fff" />
                    <Text style={styles.videoStatText}>{formatNumber(video?.shares)}</Text>
                  </View>
                  <View style={styles.videoStat}>
                    <Icon name={ICONS.SCHEDULE} size={16} color="#999" />
                    <Text style={styles.videoStatText}>{Math.floor((video?.watchTime || 0) / 60)}h</Text>
                  </View>
                </View>

                <View style={styles.videoRevenue}>
                  <Text style={styles.videoRevenueText}>Revenue: {formatCurrency(video?.revenue)}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={{ color: '#fff', textAlign: 'center' }}>No videos uploaded yet</Text>
            </View>
          )}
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
  revenueCard: {
    backgroundColor: '#2a2a2a',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 8,
  },
  revenueAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 8,
  },
  monthlyRevenue: {
    fontSize: 14,
    color: '#999',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricCard: {
    width: '48%',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  metricLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  videoSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  videoCard: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  videoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    marginRight: 8,
  },
  videoDate: {
    fontSize: 12,
    color: '#999',
  },
  videoStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  videoStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoStatText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  videoRevenue: {
    alignItems: 'flex-end',
  },
  videoRevenueText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  earningsBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  earningItem: {
    alignItems: 'center',
  },
  earningLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  earningValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  topVideosSection: {
    marginBottom: 24,
  },
  topVideoCard: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F45303',
  },
  topVideoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  topVideoStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topVideoStat: {
    fontSize: 14,
    color: '#999',
  },
  topVideoRevenue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  analyticsSection: {
    marginBottom: 24,
  },
  analyticsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  analyticsCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  analyticsValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 4,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CreatorDashboard;