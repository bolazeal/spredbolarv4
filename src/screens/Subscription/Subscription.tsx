import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import UserService from '../../services/user/UserService';
import { Subscription as SubscriptionType } from '../../types/user';

const Subscription = () => {
  const navigation = useNavigation();
  const [subscription, setSubscription] = useState<SubscriptionType | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    try {
      const userSubscription = await UserService.getInstance().getSubscription();
      setSubscription(userSubscription);
    } catch (error) {
      console.error('Error loading subscription:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSubscription();
    setRefreshing(false);
  };

  const cancelSubscription = () => {
    Alert.alert(
      'Cancel Subscription',
      'Are you sure you want to cancel your subscription? You will lose access to premium features.',
      [
        { text: 'Keep Subscription', style: 'cancel' },
        { 
          text: 'Cancel', 
          style: 'destructive', 
          onPress: async () => {
            await UserService.getInstance().cancelSubscription();
            await loadSubscription();
            Alert.alert('Subscription Cancelled', 'Your subscription has been cancelled.');
          }
        }
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'expired': return '#FF9800';
      case 'cancelled': return '#F44336';
      default: return '#999';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'free': return '#999';
      case 'premium': return '#FF6B35';
      case 'pro': return '#9C27B0';
      default: return '#999';
    }
  };

  const subscriptionPlans = [
    {
      id: 'basic',
      title: 'Basic',
      price: '₦0/month',
      description: 'Perfect for casual viewers',
      features: [
        'Access to selected Nollywood movies',
        'Standard definition streaming',
        'Limited downloads',
        '1 device at a time',
      ],
    },
    {
      id: 'premium',
      title: 'Premium',
      price: '₦2,500/month',
      description: 'Great for movie enthusiasts',
      features: [
        'Access to all African content',
        'HD streaming quality',
        'Unlimited downloads',
        'Up to 3 devices simultaneously',
        'Ad-free experience',
      ],
      recommended: true,
    },
    {
      id: 'family',
      title: 'Family',
      price: '₦4,500/month',
      description: 'Ideal for the whole family',
      features: [
        'Everything in Premium',
        'Up to 6 devices simultaneously',
        'Parental controls',
        'Separate profiles for each family member',
      ],
    },
  ];

  if (!subscription) {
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
        <Text style={styles.headerTitle}>Subscription</Text>
        <View />
      </View>

      <ScrollView 
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Current Subscription */}
        <View style={styles.currentSubscription}>
          <View style={styles.subscriptionHeader}>
            <View style={[styles.typeBadge, { backgroundColor: getTypeColor(subscription.type) }]}>
              <Text style={styles.typeBadgeText}>
                {subscription.type.charAt(0).toUpperCase() + subscription.type.slice(1)}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(subscription.status) }]}>
              <Text style={styles.statusBadgeText}>
                {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
              </Text>
            </View>
          </View>

          <Text style={styles.subscriptionTitle}>Current Plan</Text>
          
          <View style={styles.subscriptionDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Start Date:</Text>
              <Text style={styles.detailValue}>{formatDate(subscription.startDate)}</Text>
            </View>
            {subscription.endDate && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>End Date:</Text>
                <Text style={styles.detailValue}>{formatDate(subscription.endDate)}</Text>
              </View>
            )}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Auto Renew:</Text>
              <Text style={styles.detailValue}>
                {subscription.autoRenew ? 'Enabled' : 'Disabled'}
              </Text>
            </View>
          </View>

          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Your Features:</Text>
            {subscription.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon name={ICONS.CHECK_CIRCLE} size={16} color="#4CAF50" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>

          {subscription.status === 'active' && subscription.autoRenew && (
            <TouchableOpacity style={styles.cancelButton} onPress={cancelSubscription}>
              <Text style={styles.cancelButtonText}>Cancel Subscription</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Available Plans */}
        <View style={styles.plansSection}>
          <Text style={styles.sectionTitle}>Available Plans</Text>
          {subscriptionPlans.map((plan, index) => (
            <View key={index} style={[
              styles.planCard,
              subscription.type === plan.type && styles.currentPlanCard
            ]}>
              <View style={styles.planHeader}>
                <Text style={[styles.planName, { color: plan.color }]}>{plan.name}</Text>
                <Text style={styles.planPrice}>{plan.price}</Text>
              </View>
              <View style={styles.planFeatures}>
                {plan.features.map((feature, featureIndex) => (
                  <View key={featureIndex} style={styles.planFeatureItem}>
                    <Icon name={ICONS.CHECK} size={14} color={plan.color} />
                    <Text style={styles.planFeatureText}>{feature}</Text>
                  </View>
                ))}
              </View>
              {subscription.type !== plan.type && (
                <TouchableOpacity style={[styles.upgradeButton, { backgroundColor: plan.color }]}>
                  <Text style={styles.upgradeButtonText}>
                    {plan.type === 'free' ? 'Downgrade' : 'Upgrade'}
                  </Text>
                </TouchableOpacity>
              )}
              {subscription.type === plan.type && (
                <View style={styles.currentPlanBadge}>
                  <Text style={styles.currentPlanText}>Current Plan</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#111',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  currentSubscription: {
    backgroundColor: '#111',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  typeBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  subscriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  subscriptionDetails: {
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#999',
  },
  detailValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#FF4444',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  plansSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: '#111',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  currentPlanCard: {
    borderColor: '#FF6B35',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  planPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  planFeatures: {
    marginBottom: 15,
  },
  planFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  planFeatureText: {
    fontSize: 14,
    color: '#ccc',
    marginLeft: 8,
  },
  upgradeButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentPlanBadge: {
    backgroundColor: '#FF6B35',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  currentPlanText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Subscription;