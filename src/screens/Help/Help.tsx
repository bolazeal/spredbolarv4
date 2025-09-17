import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  Clipboard,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

const Help = ({ navigation }: any) => {
  const [expandedFAQs, setExpandedFAQs] = useState<number[]>([]);

  const helpSections = [
    {
      title: 'Getting Started',
      icon: ICONS.ROCKET_LAUNCH,
      items: [
        'Creating Your Account',
        'Signing In',
        'Setting Up Your Profile'
      ],
      description: 'Learn the basics of using Spred'
    },
    {
      title: 'Content Purchase & Resale',
      icon: ICONS.SHOPPING_CART,
      items: [
        'How to Purchase Content',
        'Downloading for Offline Viewing',
        'Becoming a Reseller',
        'Setting Resale Prices',
        'Peer-to-Peer Sharing'
      ],
      description: 'Buy, download, and resell content'
    },
    {
      title: 'Wallet & Payments',
      icon: ICONS.ACCOUNT_BALANCE_WALLET,
      items: [
        'Adding Funds (Nigerian Naira)',
        'Spred Tokens (1 NGN = 10 Tokens)',
        'Transferring Tokens',
        'Payment Methods'
      ],
      description: 'Manage your funds and transactions'
    },
    {
      title: 'Subscription Plans',
      icon: ICONS.STARS,
      items: [
        'Free Tier (Ad-supported)',
        'Premium (₦500/month)',
        'Pro (₦1000/month)',
        'Reseller Benefits'
      ],
      description: 'Explore our subscription options'
    },
    {
      title: 'Troubleshooting',
      icon: ICONS.WARNING,
      items: [
        'Video Won\'t Play',
        'Download Issues',
        'Spred Sharing Problems',
        'Payment Issues',
        'Account Problems'
      ],
      description: 'Solve common issues'
    }
  ];

  const faqs = [
    {
      question: 'How do I become a reseller?',
      answer: 'Subscribe to Premium or Pro, purchase content, and start sharing with others in your community to earn tokens. You can set your own resale prices and earn a percentage of each sale.'
    },
    {
      question: 'What\'s the difference between free and paid content?',
      answer: 'Free content is ad-supported streaming only. Paid content can be downloaded and resold to others. Paid content also offers higher quality streaming and additional features.'
    },
    {
      question: 'How much can I earn as a reseller?',
      answer: 'Earnings depend on your resale volume and pricing. Pro subscribers get higher profit margins. Top resellers can earn up to 70% commission on their sales.'
    },
    {
      question: 'How do I download content for offline viewing?',
      answer: 'Purchase or resell content first, then go to your library and tap the download button. Content can only be downloaded on devices you\'ve registered.'
    },
    {
      question: 'Can I watch content on multiple devices?',
      answer: 'Yes, Premium and Pro subscribers can register up to 5 devices. Free tier users can only use 1 device at a time.'
    },
    {
      question: 'How do I cancel my subscription?',
      answer: 'Go to Account Settings > Subscription > Cancel Subscription. Your subscription will remain active until the end of the current billing period.'
    }
  ];

  // Knowledge base articles
  const knowledgeBase = [
    {
      category: 'Account Management',
      articles: [
        { title: 'How to reset your password', readTime: '2 min read', url: 'https://spred.cc/help/account/reset-password' },
        { title: 'Updating your profile information', readTime: '3 min read', url: 'https://spred.cc/help/account/update-profile' },
        { title: 'Linking social media accounts', readTime: '2 min read', url: 'https://spred.cc/help/account/link-social' }
      ]
    },
    {
      category: 'Technical Issues',
      articles: [
        { title: 'Fixing video playback issues', readTime: '4 min read', url: 'https://spred.cc/help/technical/video-playback' },
        { title: 'Troubleshooting download failures', readTime: '3 min read', url: 'https://spred.cc/help/technical/download-issues' },
        { title: 'Resolving app crashes', readTime: '2 min read', url: 'https://spred.cc/help/technical/app-crashes' }
      ]
    },
    {
      category: 'Billing & Payments',
      articles: [
        { title: 'Understanding subscription charges', readTime: '3 min read', url: 'https://spred.cc/help/billing/subscriptions' },
        { title: 'Refund policy and process', readTime: '4 min read', url: 'https://spred.cc/help/billing/refunds' },
        { title: 'Changing payment methods', readTime: '2 min read', url: 'https://spred.cc/help/billing/payment-methods' }
      ]
    }
  ];

  // Support information
  const supportInfo = {
    email: 'support@spred.cc',
    phone: '+234 800 123 4567',
    chatHours: 'Monday - Friday: 9:00 AM - 6:00 PM WAT',
    responseTimes: {
      email: 'Within 24 hours',
      chat: 'Within 2 hours (during business hours)',
      phone: 'Immediate (during business hours)'
    },
    holidays: 'Closed on public holidays'
  };

  const socialLinks = [
    { name: 'Twitter', icon: ICONS.MESSAGE, url: 'https://twitter.com/spredapp' },
    { name: 'Facebook', icon: ICONS.USERS, url: 'https://facebook.com/spredapp' },
    { name: 'Instagram', icon: ICONS.CAMERA_ALT, url: 'https://instagram.com/spredapp' },
    { name: 'YouTube', icon: ICONS.VIDEO, url: 'https://youtube.com/spredapp' }
  ];

  const toggleFAQ = (index: number) => {
    if (expandedFAQs.includes(index)) {
      setExpandedFAQs(expandedFAQs.filter(item => item !== index));
    } else {
      setExpandedFAQs([...expandedFAQs, index]);
    }
  };

  const contactSupport = (method: string) => {
    switch (method) {
      case 'email':
        Linking.openURL(`mailto:${supportInfo.email}?subject=Support Request`);
        break;
      case 'phone':
        Linking.openURL(`tel:${supportInfo.phone.replace(/\s/g, '')}`);
        break;
      case 'chat':
        Alert.alert(
          'Live Chat',
          `Our support team is available ${supportInfo.chatHours}. Would you like to start a chat session?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Start Chat', onPress: () => Linking.openURL('https://spred.cc/chat') }
          ]
        );
        break;
      default:
        break;
    }
  };

  const openKnowledgeBaseArticle = (url: string, title: string) => {
    Alert.alert(
      'Open Article',
      `Would you like to open "${title}" in your browser?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(url) }
      ]
    );
  };

  const openCommunityForum = () => {
    Linking.openURL('https://community.spred.cc');
  };

  const submitFeedback = () => {
    Linking.openURL(`mailto:${supportInfo.email}?subject=App Feedback&body=Please describe your feedback or suggestion here...`);
  };

  const copyToClipboard = (text: string, label: string) => {
    Clipboard.setString(text);
    Alert.alert('Copied', `${label} copied to clipboard`);
  };

  const openSocialLink = (url: string, name: string) => {
    Alert.alert(
      `Follow us on ${name}`,
      `Would you like to open our ${name} page in your browser?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(url) }
      ]
    );
  };

  const openTermsOfService = () => {
    Linking.openURL('https://spred.cc/terms');
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://spred.cc/privacy');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeCard}>
          <Icon name={ICONS.HELP_OUTLINE} size={48} color="#F45303" />
          <Text style={styles.welcomeTitle}>How can we help you?</Text>
          <Text style={styles.welcomeText}>
            Find answers to common questions or contact our support team
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name={ICONS.SEARCH} size={20} color="#999" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>Search help topics...</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => contactSupport('chat')}
          >
            <Icon name={ICONS.CHAT} size={24} color="#F45303" />
            <Text style={styles.quickActionText}>Live Chat</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => contactSupport('phone')}
          >
            <Icon name={ICONS.PHONE} size={24} color="#F45303" />
            <Text style={styles.quickActionText}>Call Us</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => contactSupport('email')}
          >
            <Icon name={ICONS.EMAIL} size={24} color="#F45303" />
            <Text style={styles.quickActionText}>Email</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={openCommunityForum}
          >
            <Icon name={ICONS.USERS} size={24} color="#F45303" />
            <Text style={styles.quickActionText}>Community</Text>
          </TouchableOpacity>
        </View>

        {/* Help Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help Categories</Text>
          {helpSections.map((section, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.helpCategory}
              onPress={() => Alert.alert(
                section.title,
                `${section.description}\n\nThis would navigate to the ${section.title} help section.`,
                [
                  { text: 'Close', style: 'cancel' },
                  { text: 'View Topics', onPress: () => console.log('View topics for', section.title) }
                ]
              )}
            >
              <View style={styles.categoryLeft}>
                <View style={styles.categoryIconContainer}>
                  <Icon name={section.icon} size={20} color="#F45303" />
                </View>
                <View>
                  <Text style={styles.categoryTitle}>{section.title}</Text>
                  <Text style={styles.categoryDescription}>{section.description}</Text>
                </View>
              </View>
              <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          
          <View style={styles.supportInfoCard}>
            <Text style={styles.supportInfoTitle}>Support Hours</Text>
            <Text style={styles.supportInfoText}>{supportInfo.chatHours}</Text>
            <Text style={styles.supportInfoText}>{supportInfo.holidays}</Text>
            
            <View style={styles.responseTimes}>
              <View style={styles.responseTimeRow}>
                <Text style={styles.responseTimeLabel}>Email:</Text>
                <Text style={styles.responseTimeValue}>{supportInfo.responseTimes.email}</Text>
              </View>
              <View style={styles.responseTimeRow}>
                <Text style={styles.responseTimeLabel}>Live Chat:</Text>
                <Text style={styles.responseTimeValue}>{supportInfo.responseTimes.chat}</Text>
              </View>
              <View style={styles.responseTimeRow}>
                <Text style={styles.responseTimeLabel}>Phone:</Text>
                <Text style={styles.responseTimeValue}>{supportInfo.responseTimes.phone}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => contactSupport('email')}
          >
            <View style={styles.contactIconContainer}>
              <Icon name={ICONS.EMAIL} size={20} color="#fff" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Email Support</Text>
              <Text style={styles.contactDetail}>{supportInfo.email}</Text>
            </View>
            <TouchableOpacity onPress={() => copyToClipboard(supportInfo.email, 'Email address')}>
              <Icon name={ICONS.CONTENT_COPY} size={20} color="#999" />
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => contactSupport('phone')}
          >
            <View style={styles.contactIconContainer}>
              <Icon name={ICONS.PHONE} size={20} color="#fff" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Phone Support</Text>
              <Text style={styles.contactDetail}>{supportInfo.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => copyToClipboard(supportInfo.phone, 'Phone number')}>
              <Icon name={ICONS.CONTENT_COPY} size={20} color="#999" />
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => contactSupport('chat')}
          >
            <View style={styles.contactIconContainer}>
              <Icon name={ICONS.CHAT} size={20} color="#fff" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Live Chat</Text>
              <Text style={styles.contactDetail}>{supportInfo.chatHours}</Text>
            </View>
            <Icon name={ICONS.ARROW_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Knowledge Base */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Knowledge Base</Text>
            <TouchableOpacity onPress={() => Linking.openURL('https://spred.cc/help')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {knowledgeBase.map((category, categoryIndex) => (
            <View key={categoryIndex} style={styles.knowledgeCategory}>
              <Text style={styles.categoryTitle}>{category.category}</Text>
              {category.articles.map((article, articleIndex) => (
                <TouchableOpacity 
                  key={articleIndex} 
                  style={styles.articleItem}
                  onPress={() => openKnowledgeBaseArticle(article.url, article.title)}
                >
                  <Text style={styles.articleTitle}>{article.title}</Text>
                  <View style={styles.articleRight}>
                    <Text style={styles.articleReadTime}>{article.readTime}</Text>
                    <Icon name={ICONS.ARROW_RIGHT} size={20} color="#999" />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {/* Community Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connect With Us</Text>
          <TouchableOpacity 
            style={styles.communityItem}
            onPress={openCommunityForum}
          >
            <View style={styles.communityLeft}>
              <View style={styles.communityIconContainer}>
                <Icon name={ICONS.USERS} size={20} color="#fff" />
              </View>
              <View>
                <Text style={styles.communityTitle}>Community Forum</Text>
                <Text style={styles.communityDetail}>Connect with other users</Text>
              </View>
            </View>
            <Icon name={ICONS.ARROW_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
          
          {/* Social Media Links */}
          <View style={styles.socialSection}>
            <Text style={styles.socialTitle}>Follow Us</Text>
            <View style={styles.socialLinksContainer}>
              {socialLinks.map((social, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.socialLink}
                  onPress={() => openSocialLink(social.url, social.name)}
                >
                  <Icon name={social.icon} size={20} color="#fff" />
                  <Text style={styles.socialLinkText}>{social.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.faqItem}
              onPress={() => toggleFAQ(index)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Icon 
                  name={expandedFAQs.includes(index) ? ICONS.CHEVRON_UP : ICONS.CHEVRON_DOWN} 
                  size={20} 
                  color="#999" 
                />
              </View>
              {expandedFAQs.includes(index) && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Feedback Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Feedback</Text>
          <View style={styles.feedbackContainer}>
            <Text style={styles.feedbackText}>Help us improve your experience</Text>
            <TouchableOpacity style={styles.feedbackButton} onPress={submitFeedback}>
              <Text style={styles.feedbackButtonText}>Send Feedback</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Emergency Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contact</Text>
          <View style={styles.emergencyCard}>
            <Icon name={ICONS.WARNING} size={24} color="#FF4444" />
            <View style={styles.emergencyInfo}>
              <Text style={styles.emergencyTitle}>Urgent Issues?</Text>
              <Text style={styles.emergencyText}>For account security or payment emergencies, contact us immediately</Text>
            </View>
            <TouchableOpacity 
              style={styles.emergencyButton}
              onPress={() => contactSupport('phone')}
            >
              <Text style={styles.emergencyButtonText}>Call Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legal Links */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal</Text>
          <View style={styles.legalLinks}>
            <TouchableOpacity onPress={openTermsOfService} style={styles.legalLink}>
              <Text style={styles.legalLinkText}>Terms of Service</Text>
              <Icon name={ICONS.ARROW_RIGHT} size={16} color="#999" />
            </TouchableOpacity>
            <TouchableOpacity onPress={openPrivacyPolicy} style={styles.legalLink}>
              <Text style={styles.legalLinkText}>Privacy Policy</Text>
              <Icon name={ICONS.ARROW_RIGHT} size={16} color="#999" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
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
  welcomeCard: {
    backgroundColor: '#2a2a2a',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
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
  helpCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  categoryDescription: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  contactIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  contactDetail: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 2,
  },
  communityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  communityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  communityIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  communityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  communityDetail: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 2,
  },
  faqItem: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    marginRight: 12,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  feedbackContainer: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  feedbackButton: {
    backgroundColor: '#F45303',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  feedbackButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  bottomSpacing: {
    height: 20,
  },

  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  
  quickAction: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  
  quickActionText: {
    fontSize: 12,
    color: '#fff',
    marginTop: 8,
    textAlign: 'center',
  },
  
  supportInfoCard: {
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  
  supportInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  
  supportInfoText: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 4,
  },
  
  responseTimes: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  
  responseTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  
  responseTimeLabel: {
    fontSize: 14,
    color: '#999',
  },
  
  responseTimeValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  viewAllText: {
    fontSize: 14,
    color: '#F45303',
    fontWeight: '600',
  },
  
  knowledgeCategory: {
    marginBottom: 20,
  },
  
  articleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  
  articleTitle: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
  },
  
  articleRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  articleReadTime: {
    fontSize: 12,
    color: '#999',
    marginRight: 8,
  },
  
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 68, 68, 0.3)',
    padding: 16,
    borderRadius: 12,
  },
  
  emergencyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF4444',
    marginBottom: 4,
  },
  
  emergencyText: {
    fontSize: 14,
    color: '#ccc',
  },
  
  emergencyButton: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  
  emergencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  
  socialSection: {
    marginTop: 20,
  },
  
  socialTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  
  socialLinksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  socialLink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  
  socialLinkText: {
    fontSize: 12,
    color: '#fff',
    marginLeft: 8,
  },
  
  legalLinks: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  
  legalLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  
  legalLinkText: {
    fontSize: 16,
    color: '#fff',
  },
});

export default Help;