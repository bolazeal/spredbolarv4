import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import CustomButton from '../../components/CustomButton/CustomButton';
import CustomText from '../../components/CustomText/CustomText';
import { useNavigation, useRoute } from '@react-navigation/native';

const SpredOptions = () => {
  const route: any = useRoute();
  const { url } = route.params || {};
  const navigation: any = useNavigation();
  // Always enable for simulation
  const [p2pAvailable] = useState(true);

  const handleSpred = () => {
    // Navigate to the SPRED sharing screen
    navigation.navigate('Spred' as any, { url });
  };

  const handleReceive = () => {
    // Navigate to the RECEIVE screen (now named ReceiveContent in HomeStack)
    navigation.navigate('ReceiveContent' as any);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle}>Spred Options</CustomText>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Icon name={ICONS.SHARE} size={64} color="#F45303" />
        </View>
        
        <CustomText style={styles.title}>Spred Sharing</CustomText>
        <CustomText style={styles.subtitle}>
          Choose how you want to share or receive content
        </CustomText>

        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionCard} onPress={handleSpred}>
            <View style={styles.optionIconContainer}>
              <Icon name={ICONS.CLOUD_UPLOAD} size={32} color="#F45303" />
            </View>
            <CustomText style={styles.optionTitle}>SPRED</CustomText>
            <CustomText style={styles.optionDescription}>
              Share your content with nearby devices. Send videos directly without using internet data.
            </CustomText>
            <View style={styles.optionButtonInfo}>
              <Icon name={ICONS.ARROW_RIGHT} size={16} color="#999" />
              <CustomText style={styles.optionButtonInfoText}>START SENDING & STOP SENDING</CustomText>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.optionCard} onPress={handleReceive}>
            <View style={styles.optionIconContainer}>
              <Icon name={ICONS.DOWNLOAD} size={32} color="#4CAF50" />
            </View>
            <CustomText style={styles.optionTitle}>RECEIVE</CustomText>
            <CustomText style={styles.optionDescription}>
              Receive content from nearby devices. Get videos shared by other Spred users.
            </CustomText>
            <View style={styles.optionButtonInfo}>
              <Icon name={ICONS.ARROW_RIGHT} size={16} color="#999" />
              <CustomText style={styles.optionButtonInfoText}>START RECEIVING & STOP RECEIVING</CustomText>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.infoIconContainer}>
            <Icon name={ICONS.INFO} size={20} color="#FFC107" />
          </View>
          <CustomText style={styles.infoText}>
            Both devices need to be nearby with WiFi and location services enabled for optimal sharing experience.
          </CustomText>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#353535',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  optionsContainer: {
    backgroundColor: '#111',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 30,
  },
  optionCard: {
    padding: 24,
    alignItems: 'center',
  },
  optionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  optionButtonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  optionButtonInfoText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginHorizontal: 24,
  },
  infoContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'flex-start',
  },
  infoIconContainer: {
    marginTop: 2,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#FFC107',
    lineHeight: 20,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default SpredOptions;