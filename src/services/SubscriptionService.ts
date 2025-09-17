import AsyncStorage from '@react-native-async-storage/async-storage';

interface Subscription {
  id: string;
  plan: 'free' | 'premium' | 'pro';
  startDate: Date;
  endDate: Date;
  features: string[];
  price: number;
}

class SubscriptionService {
  private static instance: SubscriptionService;

  static getInstance(): SubscriptionService {
    if (!SubscriptionService.instance) {
      SubscriptionService.instance = new SubscriptionService();
    }
    return SubscriptionService.instance;
  }

  async getCurrentSubscription(): Promise<Subscription | null> {
    try {
      const stored = await AsyncStorage.getItem('current_subscription');
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      return null;
    }
  }

  async subscribe(plan: 'premium' | 'pro'): Promise<boolean> {
    const subscription: Subscription = {
      id: Date.now().toString(),
      plan,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      features: plan === 'premium' ? ['HD Quality', 'No Ads'] : ['4K Quality', 'No Ads', 'Offline Downloads'],
      price: plan === 'premium' ? 9.99 : 19.99,
    };

    await AsyncStorage.setItem('current_subscription', JSON.stringify(subscription));
    return true;
  }

  async hasFeature(feature: string): Promise<boolean> {
    const subscription = await this.getCurrentSubscription();
    return subscription?.features.includes(feature) || false;
  }

  async isActive(): Promise<boolean> {
    const subscription = await this.getCurrentSubscription();
    return subscription ? new Date() < new Date(subscription.endDate) : false;
  }
}

export default SubscriptionService;