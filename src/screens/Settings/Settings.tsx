import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthService from '../../services/AuthService';

const Settings = () => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState(null);
  const [settings, setSettings] = useState({
    // Playback Settings
    videoQuality: 'HD', // Auto, SD, HD, 4K
    autoPlay: true,
    subtitles: true,
    subtitleLanguage: 'English',
    playbackSpeed: '1.0x',
    
    // Download Settings
    autoDownload: false,
    wifiOnly: true,
    downloadQuality: 'HD',
    storageLocation: 'Internal',
    maxDownloads: '10',
    
    // Notifications
    notifications: true,
    newContentAlerts: true,
    downloadCompleteAlerts: true,
    socialNotifications: false,
    
    // Privacy & Security
    parentalControls: false,
    watchHistory: true,
    dataCollection: false,
    locationServices: false,
    
    // Appearance
    theme: 'Dark', // Dark, Light, Auto
    language: 'English',
    textSize: 'Medium',
  });

  useEffect(() => {
    loadSettings();
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      // Try to refresh from server first
      await AuthService.getInstance().refreshUserData();
      
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setUserInfo(JSON.parse(userData));
      }
    } catch (error) {
      console.log('Error loading user info:', error);
    }
  };

  const loadSettings = async () => {
    try {
      const savedSettings = await getDataJson('AppSettings');
      if (savedSettings) {
        setSettings({ ...settings, ...savedSettings });
      }
    } catch (error) {
      console.log('Error loading settings:', error);
    }
  };

  const updateSetting = async (key: string, value: boolean) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    try {
      await storeDataJson('AppSettings', newSettings);
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => navigation.navigate('SignIn') },
      ]
    );
  };

  const showQualityPicker = () => {
    Alert.alert(
      'Video Quality',
      'Choose your preferred video quality',
      [
        { text: 'Auto', onPress: () => updateSetting('videoQuality', 'Auto') },
        { text: 'SD (480p)', onPress: () => updateSetting('videoQuality', 'SD') },
        { text: 'HD (720p)', onPress: () => updateSetting('videoQuality', 'HD') },
        { text: '4K (2160p)', onPress: () => updateSetting('videoQuality', '4K') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showDownloadQualityPicker = () => {
    Alert.alert(
      'Download Quality',
      'Choose quality for downloads',
      [
        { text: 'SD (480p)', onPress: () => updateSetting('downloadQuality', 'SD') },
        { text: 'HD (720p)', onPress: () => updateSetting('downloadQuality', 'HD') },
        { text: '4K (2160p)', onPress: () => updateSetting('downloadQuality', '4K') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showThemePicker = () => {
    Alert.alert(
      'Theme',
      'Choose your preferred theme',
      [
        { text: 'Dark', onPress: () => updateSetting('theme', 'Dark') },
        { text: 'Light', onPress: () => updateSetting('theme', 'Light') },
        { text: 'Auto', onPress: () => updateSetting('theme', 'Auto') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showTextSizePicker = () => {
    Alert.alert(
      'Text Size',
      'Choose your preferred text size',
      [
        { text: 'Small', onPress: () => updateSetting('textSize', 'Small') },
        { text: 'Medium', onPress: () => updateSetting('textSize', 'Medium') },
        { text: 'Large', onPress: () => updateSetting('textSize', 'Large') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showLanguagePicker = () => {
    Alert.alert(
      'Language',
      'Choose your preferred language',
      [
        { text: 'English', onPress: () => updateSetting('language', 'English') },
        { text: 'Spanish', onPress: () => updateSetting('language', 'Spanish') },
        { text: 'French', onPress: () => updateSetting('language', 'French') },
        { text: 'German', onPress: () => updateSetting('language', 'German') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showStoragePicker = () => {
    Alert.alert(
      'Storage Location',
      'Choose where to store downloads',
      [
        { text: 'Internal Storage', onPress: () => updateSetting('storageLocation', 'Internal') },
        { text: 'SD Card', onPress: () => updateSetting('storageLocation', 'SD Card') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onToggle, 
    showArrow = false, 
    onPress 
  }: SettingItemProps) => {
    // Ensure icon has a valid value to prevent undefined icon warnings
    const validIcon = icon || ICONS.HELP_OUTLINE;
    
    return (
      <TouchableOpacity 
        style={styles.settingItem} 
        onPress={onPress}
        disabled={!onPress}
      >
        <View style={styles.settingLeft}>
          <View style={styles.settingIcon}>
            <Icon name={validIcon} size={20} color="#F45303" />
          </View>
          <View style={styles.settingText}>
            <CustomText style={styles.settingTitle} fontSize={16} fontWeight="600">
              {title}
            </CustomText>
            {subtitle && (
              <CustomText style={styles.settingSubtitle} fontSize={12} color="#B0B0B0">
                {subtitle}
              </CustomText>
            )}
          </View>
        </View>
        <View style={styles.settingRight}>
          {onToggle ? (
            <Switch
              value={value}
              onValueChange={onToggle}
              trackColor={{ false: '#333', true: '#F45303' }}
              thumbColor={value ? '#FFFFFF' : '#666'}
            />
          ) : showArrow ? (
            <Icon name={ICONS.CHEVRON_RIGHT} size={16} color="#666" />
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={20} fontWeight="bold">
          Settings
        </CustomText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Account Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={100}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            ACCOUNT
          </CustomText>
          <SettingItem
            icon={ICONS.USER}
            title="Profile"
            subtitle={userInfo ? `${userInfo.displayName} (${userInfo.id})` : "Manage your account information"}
            showArrow
            onPress={() => navigation.navigate('Account')}
          />
          <SettingItem
            icon={ICONS.CREDIT_CARD}
            title="Subscription"
            subtitle="Manage your subscription plan"
            showArrow
            onPress={() => Alert.alert('Subscription', 'Subscription management coming soon!')}
          />
        </AnimatedCard>

        {/* Video Quality Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={150}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            VIDEO QUALITY
          </CustomText>
          <SettingItem
            icon={ICONS.SETTINGS}
            title="Video Quality"
            subtitle={`Current: ${settings.videoQuality}`}
            showArrow
            onPress={() => showQualityPicker()}
          />
          <SettingItem
            icon={ICONS.ZAP}
            title="Auto Quality"
            subtitle="Adjust quality based on connection"
            value={settings.videoQuality === 'Auto'}
            onToggle={(value) => updateSetting('videoQuality', value ? 'Auto' : 'HD')}
          />
        </AnimatedCard>

        {/* Playback Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={200}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            PLAYBACK
          </CustomText>
          <SettingItem
            icon={ICONS.PLAY}
            title="Auto-play"
            subtitle="Automatically play next video"
            value={settings.autoPlay}
            onToggle={(value) => updateSetting('autoPlay', value)}
          />
          <SettingItem
            icon={ICONS.SUBTITLES}
            title="Subtitles"
            subtitle="Show subtitles by default"
            value={settings.subtitles}
            onToggle={(value) => updateSetting('subtitles', value)}
          />
          <SettingItem
            icon={ICONS.GLOBE}
            title="Subtitle Language"
            subtitle={settings.subtitleLanguage}
            showArrow
            onPress={() => showLanguagePicker()}
          />
        </AnimatedCard>

        {/* Download Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={250}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            DOWNLOADS
          </CustomText>
          <SettingItem
            icon={ICONS.DOWNLOAD}
            title="Auto-download"
            subtitle="Automatically download new episodes"
            value={settings.autoDownload}
            onToggle={(value) => updateSetting('autoDownload', value)}
          />
          <SettingItem
            icon={ICONS.WIFI}
            title="Wi-Fi Only"
            subtitle="Download only when connected to Wi-Fi"
            value={settings.wifiOnly}
            onToggle={(value) => updateSetting('wifiOnly', value)}
          />
          <SettingItem
            icon={ICONS.HARD_DRIVE}
            title="Download Quality"
            subtitle={settings.downloadQuality}
            showArrow
            onPress={() => showDownloadQualityPicker()}
          />
          <SettingItem
            icon={ICONS.FOLDER}
            title="Storage Location"
            subtitle={settings.storageLocation + ' Storage'}
            showArrow
            onPress={() => showStoragePicker()}
          />
        </AnimatedCard>

        {/* Notifications Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={300}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            NOTIFICATIONS
          </CustomText>
          <SettingItem
            icon={ICONS.BELL}
            title="Push Notifications"
            subtitle="Receive app notifications"
            value={settings.notifications}
            onToggle={(value) => updateSetting('notifications', value)}
          />
          <SettingItem
            icon={ICONS.STAR}
            title="New Content Alerts"
            subtitle="Notify about new releases"
            value={settings.newContentAlerts}
            onToggle={(value) => updateSetting('newContentAlerts', value)}
          />
          <SettingItem
            icon={ICONS.DOWNLOAD}
            title="Download Complete"
            subtitle="Notify when downloads finish"
            value={settings.downloadCompleteAlerts}
            onToggle={(value) => updateSetting('downloadCompleteAlerts', value)}
          />
        </AnimatedCard>

        {/* Privacy & Security Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={350}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            PRIVACY & SECURITY
          </CustomText>
          <SettingItem
            icon={ICONS.SHIELD}
            title="Parental Controls"
            subtitle="Restrict content access"
            value={settings.parentalControls}
            onToggle={(value) => updateSetting('parentalControls', value)}
          />
          <SettingItem
            icon={ICONS.EYE}
            title="Watch History"
            subtitle="Save viewing history"
            value={settings.watchHistory}
            onToggle={(value) => updateSetting('watchHistory', value)}
          />
          <SettingItem
            icon={ICONS.DATABASE}
            title="Data Collection"
            subtitle="Allow usage analytics"
            value={settings.dataCollection}
            onToggle={(value) => updateSetting('dataCollection', value)}
          />
        </AnimatedCard>

        {/* Appearance Section */}
        <AnimatedCard style={styles.section} animationType="slideUp" delay={400}>
          <CustomText style={styles.sectionTitle} fontSize={14} fontWeight="bold" color="#F45303">
            APPEARANCE
          </CustomText>
          <SettingItem
            icon={ICONS.MOON}
            title="Theme"
            subtitle={settings.theme + ' Mode'}
            showArrow
            onPress={() => showThemePicker()}
          />
          <SettingItem
            icon={ICONS.TYPE}
            title="Text Size"
            subtitle={settings.textSize}
            showArrow
            onPress={() => showTextSizePicker()}
          />
          <SettingItem
            icon={ICONS.GLOBE}
            title="Language"
            subtitle={settings.language}
            showArrow
            onPress={() => showLanguagePicker()}
          />
        </AnimatedCard>

        {/* Logout Button */}
        <AnimatedCard style={styles.logoutSection} animationType="slideUp" delay={400}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Icon name={ICONS.LOG_OUT} size={20} color="#FF4444" />
            <CustomText style={styles.logoutText} fontSize={16} fontWeight="600">
              Logout
            </CustomText>
          </TouchableOpacity>
        </AnimatedCard>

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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingSubtitle: {
    lineHeight: 16,
  },
  settingRight: {
    marginLeft: 16,
  },
  logoutSection: {
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 68, 68, 0.2)',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  logoutText: {
    color: '#FF4444',
  },
  bottomSpacing: {
    height: 100,
  },
});

export default Settings;