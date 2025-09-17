import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import SubscriptionService from '../../services/SubscriptionService';

const Premium = ({ navigation }: any) => {
  const [selectedPlan, setSelectedPlan] = useState<'premium' | 'pro'>('premium');

  const plans = [
    {
      id: '1',
      name: 'Basic Plan',
      price: '₦2,500',
      period: '/month',
      features: [
        'Access to all Nollywood movies',
        'HD streaming quality',
        'Download up to 5 movies',
        '2 devices simultaneously',
      ],
    },
    {
      id: '2',
      name: 'Premium Plan',
      price: '₦4,500',
      period: '/month',
      features: [
        'Access to all African content',
        '4K streaming quality',
        'Unlimited downloads',
        '5 devices simultaneously',
        'Early access to new releases',
        'Ad-free experience',
      ],
      popular: true,
    },
    {
      id: '3',
      name: 'Family Plan',
      price: '₦7,500',
      period: '/month',
      features: [
        'Everything in Premium',
        'Up to 10 devices',
        'Parental controls',
        'Separate profiles for each family member',
      ],
    },
  ];

  const handleSubscribe = async () => {
    try {
      const success = await SubscriptionService.getInstance().subscribe(selectedPlan);
      if (success) {
        Alert.alert('Success', 'Subscription activated successfully!');
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to process subscription');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Choose Your Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>Unlock premium features</Text>

        {plans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={[
              styles.planCard,
              selectedPlan === plan.id && { borderColor: plan.color },
            ]}
            onPress={() => setSelectedPlan(plan.id as 'premium' | 'pro')}
          >
            <View style={styles.planHeader}>
              <Text style={styles.planName}>{plan.name}</Text>
              <View style={styles.priceContainer}>
                <Text style={styles.price}>{plan.price}</Text>
                <Text style={styles.period}>{plan.period}</Text>
              </View>
            </View>

            <View style={styles.features}>
              {plan.features.map((feature, index) => (
                <View key={index} style={styles.feature}>
                  <Icon name={ICONS.CHECK} size={16} color={plan.color} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            {selectedPlan === plan.id && (
              <View style={[styles.selectedBadge, { backgroundColor: plan.color }]}>
                <Icon name={ICONS.CHECK} size={16} color="#fff" />
              </View>
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
          <Text style={styles.subscribeText}>Subscribe Now</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          Cancel anytime. Terms and conditions apply.
        </Text>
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
  subtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F45303',
  },
  period: {
    fontSize: 14,
    color: '#999',
  },
  features: {
    gap: 8,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#ccc',
  },
  selectedBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subscribeButton: {
    backgroundColor: '#F45303',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  subscribeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default Premium;