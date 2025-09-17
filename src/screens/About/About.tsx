import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

const About = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>About Spred</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.logoSection}>
          <Text style={styles.logoText}>SPRED STAR</Text>
          <Text style={styles.tagline}>Spreading Stories, Spreading Opportunities</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.sectionText}>
            To spread African stories, knowledge, and creativity across the world through a peer-to-peer distribution and monetization ecosystem.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Makes Spred Different</Text>
          
          <View style={styles.featureItem}>
            <Icon name={ICONS.WALLET} size={24} color="#F45303" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Pay-to-Download & Resale</Text>
              <Text style={styles.featureDesc}>Purchase content for download, then resell it to others in your community through peer-to-peer sharing</Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <Icon name={ICONS.EARTH} size={24} color="#F45303" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Africa-First Approach</Text>
              <Text style={styles.featureDesc}>Built specifically for African markets, understanding local challenges and opportunities</Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <Icon name={ICONS.USERS} size={24} color="#F45303" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Community-Driven Distribution</Text>
              <Text style={styles.featureDesc}>Empower local entrepreneurs to earn income by purchasing and reselling content</Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <Icon name={ICONS.ACCOUNT_BALANCE_WALLET} size={24} color="#F45303" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Fair Creator Economy</Text>
              <Text style={styles.featureDesc}>Better revenue sharing than traditional platforms for African creators</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Content</Text>
          <Text style={styles.sectionText}>
            • Nollywood movies and international films{'\n'}
            • Educational content and skill development{'\n'}
            • Comedy skits and entertainment{'\n'}
            • Children's and family content{'\n'}
            • Religious and inspirational programs{'\n'}
            • Music videos and concerts
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Model</Text>
          <Text style={styles.sectionText}>
            <Text style={styles.boldText}>Free Tier:</Text> Limited ad-supported streaming content{'\n\n'}
            <Text style={styles.boldText}>Paid Content:</Text> Purchase with Spred tokens (1 NGN = 10 tokens) for download and resale{'\n\n'}
            <Text style={styles.boldText}>Reseller Network:</Text> Earn income by reselling content in your community{'\n\n'}
            <Text style={styles.boldText}>Revenue Sharing:</Text> Fair distribution between Spred, creators, and resellers
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Impact</Text>
          
          <View style={styles.impactGrid}>
            <View style={styles.impactItem}>
              <Text style={styles.impactNumber}>1M+</Text>
              <Text style={styles.impactLabel}>Users Served</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactNumber}>10K+</Text>
              <Text style={styles.impactLabel}>Content Creators</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactNumber}>5K+</Text>
              <Text style={styles.impactLabel}>Active Resellers</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactNumber}>50K+</Text>
              <Text style={styles.impactLabel}>Videos Available</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <TouchableOpacity style={styles.contactItem}>
            <Icon name={ICONS.LOCATION_ON} size={20} color="#F45303" />
            <Text style={styles.contactText}>Lagos, Nigeria</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem}>
            <Icon name={ICONS.EMAIL} size={20} color="#F45303" />
            <Text style={styles.contactText}>hello@spred.cc</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem}>
            <Icon name={ICONS.LANGUAGE} size={20} color="#F45303" />
            <Text style={styles.contactText}>www.spred.cc</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal</Text>
          
          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalText}>Terms of Service</Text>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalText}>Privacy Policy</Text>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.legalItem}>
            <Text style={styles.legalText}>Content Guidelines</Text>
            <Icon name={ICONS.CHEVRON_RIGHT} size={20} color="#999" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2024 Spred. All rights reserved.{'\n'}
            Made with ❤️ in Africa for Africa
          </Text>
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
  logoSection: {
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 32,
    borderRadius: 16,
    marginBottom: 24,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  version: {
    fontSize: 14,
    color: '#999',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 22,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#F45303',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 16,
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  impactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  impactItem: {
    width: '48%',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  impactNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 4,
  },
  impactLabel: {
    fontSize: 12,
    color: '#ccc',
    textAlign: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 12,
  },
  legalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  legalText: {
    fontSize: 14,
    color: '#fff',
  },
  footer: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default About;