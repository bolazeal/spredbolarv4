import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import CustomButton from '../../components/CustomButton/CustomButton';
import CustomText from '../../components/CustomText/CustomText';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// For demonstration purposes, we'll simulate p2p functionality even when not available
const simulateP2p = true;
let sendingInterval: NodeJS.Timeout | null = null;

export default function Spred() {
  const route: any = useRoute();
  const { url } = route.params || {};
  const navigation: any = useNavigation();
  const [currentStep, setCurrentStep] = useState<'discovery' | 'connecting' | 'connected' | 'sending' | 'completed'>('discovery');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [nearbyDevices, setNearbyDevices] = useState<Device[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [sendingProgress, setSendingProgress] = useState(0);
  const [transferSpeed, setTransferSpeed] = useState('0 MB/s');
  const [p2pAvailable] = useState(true); // Always true for simulation
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    // Pulse animation for scanning
    if (isScanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isScanning]);

  useEffect(() => {
    // Simulate nearby devices
    const mockDevices: Device[] = [
      { id: '1', name: 'John\'s iPhone', type: 'iOS', distance: '2m', signal: 'strong' },
      { id: '2', name: 'Sarah\'s Galaxy', type: 'Android', distance: '5m', signal: 'medium' },
      { id: '3', name: 'Mike\'s Tablet', type: 'Android', distance: '8m', signal: 'weak' },
    ];
    setNearbyDevices(mockDevices);
  }, []);

  useEffect(() => {
    // Cleanup interval on unmount
    return () => {
      if (sendingInterval) {
        clearInterval(sendingInterval);
      }
    };
  }, []);

  const startScanning = () => {
    setIsScanning(true);
    setNearbyDevices([]);
    
    // Simulate device discovery
    setTimeout(() => {
      const mockDevices: Device[] = [
        { id: '1', name: 'John\'s iPhone', type: 'iOS', distance: '2m', signal: 'strong' },
        { id: '2', name: 'Sarah\'s Galaxy', type: 'Android', distance: '5m', signal: 'medium' },
        { id: '4', name: 'Alex\'s Phone', type: 'Android', distance: '3m', signal: 'strong' },
      ];
      setNearbyDevices(mockDevices);
      setIsScanning(false);
    }, 3000);
  };

  const connectToDevice = (device: Device) => {
    setSelectedDevice(device);
    setCurrentStep('connecting');
    
    // Simulate connection
    setTimeout(() => {
      setCurrentStep('connected');
    }, 2000);
  };

  const startSending = () => {
    setCurrentStep('sending');
    setSendingProgress(0);
    
    // Clear any existing interval
    if (sendingInterval) {
      clearInterval(sendingInterval);
    }
    
    // Simulate file transfer with progress
    sendingInterval = setInterval(() => {
      setSendingProgress(prev => {
        const newProgress = prev + Math.random() * 8;
        setTransferSpeed(`${(2.5 + Math.random() * 3).toFixed(1)} MB/s`);
        
        if (newProgress >= 100) {
          if (sendingInterval) {
            clearInterval(sendingInterval);
            sendingInterval = null;
          }
          setCurrentStep('completed');
          return 100;
        }
        return newProgress;
      });
    }, 300);
  };

  const stopSending = () => {
    // Stop the file transfer
    if (sendingInterval) {
      clearInterval(sendingInterval);
      sendingInterval = null;
    }
    setCurrentStep('connected');
    setSendingProgress(0);
  };

  const resetFlow = () => {
    // Stop any ongoing transfer
    if (sendingInterval) {
      clearInterval(sendingInterval);
      sendingInterval = null;
    }
    setCurrentStep('discovery');
    setSelectedDevice(null);
    setSendingProgress(0);
    setNearbyDevices([]);
  };

  // Add a proper back navigation function
  const handleBackNavigation = () => {
    if (currentStep === 'discovery') {
      // If we're at the initial step, go back to the previous screen
      navigation.goBack();
    } else {
      // Otherwise, go back to the previous step in the flow
      if (currentStep === 'connecting') {
        setCurrentStep('discovery');
      } else if (currentStep === 'connected') {
        setCurrentStep('discovery');
        setSelectedDevice(null);
      } else if (currentStep === 'sending') {
        stopSending();
      } else if (currentStep === 'completed') {
        resetFlow();
      }
    }
  };

  const getSignalIcon = (signal: string) => {
    // Return appropriate icon based on signal strength, with fallback to default icon
    if (!signal) {
      return ICONS.WIFI_OFF;
    }
    
    switch (signal) {
      case 'strong': return ICONS.WIFI;
      case 'medium': return ICONS.WIFI;
      case 'weak': return ICONS.WIFI;
      default: return ICONS.WIFI_OFF;
    }
  };

  const getDeviceIcon = (type: string) => {
    // Return appropriate icon based on device type, with fallback to default icon
    if (!type) {
      return ICONS.DEVICES;
    }
    
    switch (type) {
      case 'iOS': return ICONS.PHONE_IPHONE;
      case 'Android': return ICONS.PHONE_ANDROID;
      default: return ICONS.DEVICES;
    }
  };

  // Render different steps of the SPRED flow
  if (currentStep === 'connecting') {
    return (
      <View style={styles.container}>
        <View style={styles.stepContainer}>
          <View style={styles.stepHeader}>
            <TouchableOpacity onPress={handleBackNavigation} style={styles.backButton}>
              <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.stepTitle}>Connecting</Text>
          </View>
          
          <View style={styles.connectingContent}>
            <Animated.View style={[styles.connectingIcon, { transform: [{ scale: pulseAnim }] }]}>
              <Icon name={ICONS.SYNC} size={48} color="#F45303" />
            </Animated.View>
            <Text style={styles.connectingTitle}>Connecting to {selectedDevice?.name}</Text>
            <Text style={styles.connectingSubtitle}>Establishing secure connection...</Text>
          </View>
        </View>
      </View>
    );
  }

  if (currentStep === 'connected') {
    return (
      <View style={styles.container}>
        <View style={styles.stepContainer}>
          <View style={styles.stepHeader}>
            <TouchableOpacity onPress={handleBackNavigation} style={styles.backButton}>
              <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.stepTitle}>Connected</Text>
          </View>
          
          <View style={styles.connectedContent}>
            <View style={styles.connectedIcon}>
              <Icon name={ICONS.CHECK_CIRCLE} size={64} color="#4CAF50" />
            </View>
            <Text style={styles.connectedTitle}>Connected to {selectedDevice?.name}</Text>
            <Text style={styles.connectedSubtitle}>Ready to share content securely</Text>
            
            <View style={styles.deviceCard}>
              <View style={styles.deviceIcon}>
                <Icon name={getDeviceIcon(selectedDevice?.type || 'Android')} size={24} color="#F45303" />
              </View>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{selectedDevice?.name}</Text>
                <Text style={styles.deviceMeta}>{selectedDevice?.distance} • {selectedDevice?.signal} signal</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Connected</Text>
              </View>
            </View>
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.startSendingButton} onPress={startSending}>
                <Icon name={ICONS.PLAY} size={20} color="#fff" />
                <Text style={styles.startSendingButtonText}>START SENDING</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.stopSendingButton} onPress={handleBackNavigation}>
                <Icon name={ICONS.ARROW_LEFT} size={20} color="#fff" />
                <Text style={styles.stopSendingButtonText}>DISCONNECT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }

  if (currentStep === 'sending') {
    return (
      <View style={styles.container}>
        <View style={styles.stepContainer}>
          <View style={styles.stepHeader}>
            <TouchableOpacity onPress={handleBackNavigation} style={styles.backButton}>
              <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.stepTitle}>Sending</Text>
          </View>
          
          <View style={styles.sendingContent}>
            <View style={styles.sendingIcon}>
              <Icon name={ICONS.CLOUD_UPLOAD} size={48} color="#F45303" />
            </View>
            <Text style={styles.sendingTitle}>Sending to {selectedDevice?.name}</Text>
            <Text style={styles.sendingSubtitle}>Transferring video content...</Text>
            
            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>{Math.round(sendingProgress)}% Complete</Text>
                <Text style={styles.speedText}>{transferSpeed}</Text>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${sendingProgress}%` }]} />
              </View>
              <View style={styles.progressFooter}>
                <Text style={styles.progressDetail}>
                  {(sendingProgress * 1.2 / 100).toFixed(1)} GB of 1.2 GB
                </Text>
                <Text style={styles.timeRemaining}>
                  {Math.max(1, Math.round((100 - sendingProgress) / 10))} min remaining
                </Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.cancelButton} onPress={stopSending}>
              <Text style={styles.cancelButtonText}>STOP SENDING</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  if (currentStep === 'completed') {
    return (
      <View style={styles.container}>
        <View style={styles.stepContainer}>
          <View style={styles.completedContent}>
            <View style={styles.completedIcon}>
              <Icon name={ICONS.CHECK_CIRCLE} size={80} color="#4CAF50" />
            </View>
            <Text style={styles.completedTitle}>Transfer Complete!</Text>
            <Text style={styles.completedSubtitle}>
              Video successfully sent to {selectedDevice?.name}
            </Text>
            
            <View style={styles.transferSummary}>
              <View style={styles.summaryItem}>
                <Icon name={ICONS.FILE_DOWNLOAD} size={20} color="#4CAF50" />
                <Text style={styles.summaryText}>1.2 GB transferred</Text>
              </View>
              <View style={styles.summaryItem}>
                <Icon name={ICONS.TIMER} size={20} color="#4CAF50" />
                <Text style={styles.summaryText}>Completed in 3m 24s</Text>
              </View>
              <View style={styles.summaryItem}>
                <Icon name={ICONS.SECURITY} size={20} color="#4CAF50" />
                <Text style={styles.summaryText}>Encrypted transfer</Text>
              </View>
            </View>
            
            <View style={styles.completedActions}>
              <TouchableOpacity style={styles.shareMoreButton} onPress={resetFlow}>
                <Icon name={ICONS.SHARE} size={18} color="#F45303" />
                <Text style={styles.shareMoreText}>Share More</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.doneButton} onPress={() => navigation.navigate('SpredOptions' as any, { url })}>
                <Text style={styles.doneButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Icon name={ICONS.SHARE} size={32} color="#FF6B35" />
        </View>
        <Text style={styles.headerTitle}>Spred Sharing</Text>
        <Text style={styles.headerSubtitle}>
          Share content directly with nearby Spred users
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.primaryAction} onPress={startScanning}>
          <View style={styles.actionIcon}>
            <Icon name={ICONS.SHARE} size={28} color="#fff" />
          </View>
          <Text style={styles.actionTitle}>Share Video</Text>
          <Text style={styles.actionSubtitle}>Send to nearby devices</Text>
        </TouchableOpacity>
      </View>

      {/* Device Discovery */}
      <View style={styles.discoverySection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Devices</Text>
          <TouchableOpacity 
            style={styles.scanButton} 
            onPress={startScanning}
            disabled={isScanning}
          >
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <Icon 
                name={isScanning === true ? 'sync' : 'refresh'} 
                size={20} 
                color="#FF6B35" 
              />
            </Animated.View>
            <Text style={styles.scanButtonText}>
              {isScanning ? 'Scanning...' : 'Scan'}
            </Text>
          </TouchableOpacity>
        </View>

        {isScanning ? (
          <View style={styles.scanningIndicator}>
            <Animated.View style={[styles.scanningPulse, { transform: [{ scale: pulseAnim }] }]}>
              <Icon name={ICONS.RADAR} size={48} color="#FF6B35" />
            </Animated.View>
            <Text style={styles.scanningText}>Discovering nearby devices...</Text>
          </View>
        ) : nearbyDevices.length > 0 ? (
          <View style={styles.devicesList}>
            {nearbyDevices.map((device) => (
              <TouchableOpacity 
                key={device.id} 
                style={styles.deviceItem}
                onPress={() => connectToDevice(device)}
              >
                <View style={styles.deviceIcon}>
                  <Icon name={getDeviceIcon(device.type)} size={24} color="#FF6B35" />
                </View>
                <View style={styles.deviceInfo}>
                  <Text style={styles.deviceName}>{device.name}</Text>
                  <View style={styles.deviceMeta}>
                    <Icon name={ICONS.LOCATION_ON} size={14} color="#999" />
                    <Text style={styles.deviceDistance}>{device.distance}</Text>
                    <Icon name={getSignalIcon(device.signal)} size={14} color="#999" style={{ marginLeft: 8 }} />
                  </View>
                </View>
                <TouchableOpacity style={styles.connectButton}>
                  <Text style={styles.connectButtonText}>Connect</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Icon name={ICONS.DEVICES} size={48} color="#666" />
            <Text style={styles.emptyTitle}>No devices found</Text>
            <Text style={styles.emptyText}>Tap scan to discover nearby Spred users</Text>
          </View>
        )}
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Use Spred Sharing?</Text>
        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Icon name={ICONS.WIFI_OFF} size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Works without internet</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name={ICONS.SECURITY} size={20} color="#4CAF50" />
            <Text style={styles.featureText}>End-to-end encrypted</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name={ICONS.SPEED} size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Lightning fast transfers</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name={ICONS.BATTERY_CHARGING_FULL} size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Battery efficient</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

interface Device {
  id: string;
  name: string;
  type: 'iOS' | 'Android';
  distance: string;
  signal: 'strong' | 'medium' | 'weak';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
  },
  stepContainer: {
    flex: 1,
    padding: 20,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  backButton: {
    padding: 8,
    marginRight: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  connectingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connectingIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  connectingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  connectingSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  connectedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connectedIcon: {
    marginBottom: 24,
  },
  connectedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  connectedSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    width: '100%',
  },
  deviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  deviceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceDistance: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  statusBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  buttonContainer: {
    width: '100%',
    marginTop: 32,
    gap: 12,
  },
  startSendingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F45303',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  startSendingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  stopSendingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  stopSendingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ccc',
  },
  sendingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendingIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  sendingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  sendingSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  progressContainer: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 32,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  speedText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#F45303',
    borderRadius: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressDetail: {
    fontSize: 12,
    color: '#999',
  },
  timeRemaining: {
    fontSize: 12,
    color: '#999',
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 68, 68, 0.2)',
    borderWidth: 1,
    borderColor: '#FF4444',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF4444',
  },
  completedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedIcon: {
    marginBottom: 24,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  completedSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  transferSummary: {
    width: '100%',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 32,
    gap: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#fff',
  },
  completedActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  shareMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    borderWidth: 1,
    borderColor: '#F45303',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  shareMoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F45303',
  },
  doneButton: {
    backgroundColor: '#F45303',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  headerIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    lineHeight: 22,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  statusIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statusConnected: {
    backgroundColor: '#4CAF50',
  },
  statusConnecting: {
    backgroundColor: '#FF9800',
  },
  statusFailed: {
    backgroundColor: '#F44336',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 30,
  },
  primaryAction: {
    backgroundColor: '#F45303',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  secondaryAction: {
    flex: 1,
    backgroundColor: '#333',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  discoverySection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  scanButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F45303',
  },
  scanningIndicator: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  scanningPulse: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  scanningText: {
    fontSize: 16,
    color: '#999',
  },
  devicesList: {
    gap: 12,
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 16,
  },
  connectButton: {
    backgroundColor: '#F45303',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  connectButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  featuresList: {
    marginTop: 16,
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#fff',
  },
});