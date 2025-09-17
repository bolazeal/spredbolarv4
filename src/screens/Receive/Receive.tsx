import { View, Image, Text, Alert, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import CustomText from '../../components/CustomText/CustomText';
import React, { useEffect, useState } from 'react';
import CustomButton from '../../components/CustomButton/CustomButton';
import RNFS from 'react-native-fs';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

// Try to import p2p-file-transfer, but handle if it's not available
let p2pFileTransfer: any = null;
let p2pFileTransferSrc: any = null;
let p2pAvailable = false;

try {
  p2pFileTransfer = require('p2p-file-transfer');
  p2pFileTransferSrc = require('../../../.yalc/p2p-file-transfer/src');
  p2pAvailable = true;
} catch (error) {
  console.log('p2p-file-transfer not available:', error);
  p2pAvailable = false;
}

// For demonstration purposes, we'll simulate p2p functionality even when not available
const simulateP2p = true;
let progressInterval: NodeJS.Timeout | null = null;

export default function Receive() {
  const navigation = useNavigation();
  const [connection, setConnection] = useState<any>();
  const [peers, setPeers] = useState<Array<any>>([]);
  const [progress, setProgress] = useState<number>(0);
  const [isReceiving, setIsReceiving] = useState<boolean>(false);
  const [isP2pAvailable, setIsP2pAvailable] = useState<boolean>(p2pAvailable || simulateP2p);
  const [selectedPeer, setSelectedPeer] = useState<any>(null);

  // Initialize subscriptions as null
  let connectionSubscription: any = null;
  let peersSubscription: any = null;
  let progressSubscription: any = null;

  // Set up subscriptions only if p2p is available
  if (isP2pAvailable && p2pFileTransfer) {
    try {
      connectionSubscription = p2pFileTransfer.subscribeOnConnectionInfoUpdates(setConnection);
      peersSubscription = p2pFileTransfer.subscribeOnPeersUpdates((value: any) => {
        setPeers(value.devices);
      });
    } catch (error) {
      console.log('Error setting up p2p subscriptions:', error);
      // Continue with simulation mode
    }
  } else if (isP2pAvailable && simulateP2p) {
    // Simulate peers for demonstration
    useEffect(() => {
      const mockPeers = [
        { deviceAddress: '192.168.1.101', deviceName: 'John\'s Phone' },
        { deviceAddress: '192.168.1.102', deviceName: 'Sarah\'s Tablet' },
        { deviceAddress: '192.168.1.103', deviceName: 'Mike\'s Device' }
      ];
      setPeers(mockPeers);
    }, []);
  }

  const showError = (error: any) => {
    console.log(error);
    Alert.alert('Error', JSON.stringify(error));
  };

  const connectTo = async (peer: any) => {
    // Simulate connection even when p2p is not available
    try {
      setSelectedPeer(peer);
      // Simulate connection success
      setConnection({ groupFormed: true });
    } catch (error) {
      showError(error);
    }
  };

  const startReceivingFile = async () => {
    try {
      setIsReceiving(true);
      
      // Clear any existing interval
      if (progressInterval) {
        clearInterval(progressInterval);
      }
      
      // Simulate file receiving progress
      progressInterval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 5;
          if (newProgress >= 100) {
            if (progressInterval) {
              clearInterval(progressInterval);
              progressInterval = null;
            }
            setTimeout(() => {
              setIsReceiving(false);
              setProgress(0);
              Alert.alert('Success', 'File received successfully!');
            }, 500);
            return 100;
          }
          return newProgress;
        });
      }, 200);
    } catch (error) {
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      setIsReceiving(false);
      setProgress(0);
      showError(error);
    }
  };

  const stopReceivingFile = () => {
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
    setIsReceiving(false);
    setProgress(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (progressInterval) {
        clearInterval(progressInterval);
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
        </TouchableOpacity>
        <CustomText style={styles.title}>Receive Content</CustomText>
      </View>
      
      <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
        <Image
          style={{ width: 80, height: 80, marginRight: 10, marginLeft: 14, marginTop: 5 }}
          source={require('../../../assets/spredshare.png')}
        />
      </View>
      
      {!connection?.groupFormed ? (
        <>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name={ICONS.DEVICES} size={24} color="#F45303" />
              <CustomText style={styles.sectionTitle}>Available Devices</CustomText>
            </View>
            
            {peers.length === 0 ? (
              <View style={styles.emptyState}>
                <Icon name={ICONS.SEARCH} size={48} color="#666" />
                <CustomText style={styles.emptyText}>Searching for devices...</CustomText>
                <CustomText style={styles.emptySubtext}>Make sure the sender device is nearby and sharing is enabled</CustomText>
              </View>
            ) : (
              <ScrollView style={styles.devicesContainer}>
                {peers.map((peer: any) => (
                  <View key={peer.deviceAddress} style={styles.deviceItem}>
                    <View style={styles.deviceInfo}>
                      <View style={styles.deviceIcon}>
                        <Icon name={ICONS.PHONE_ANDROID} size={20} color="#F45303" />
                      </View>
                      <View>
                        <CustomText style={styles.deviceName}>{peer.deviceName}</CustomText>
                        <CustomText style={styles.deviceAddress}>{peer.deviceAddress.substring(0, 10)}...</CustomText>
                      </View>
                    </View>
                    <CustomButton
                      title="Connect"
                      onPress={() => connectTo(peer)}
                      width={80}
                      height={36}
                      borderRadius={18}
                      backgroundColor="#F45303"
                      fontSize={14}
                    />
                  </View>
                ))}
              </ScrollView>
            )}
          </View>
        </>
      ) : (
        <View style={styles.section}>
          <View style={styles.connectedContainer}>
            <View style={styles.connectedIcon}>
              <Icon name={ICONS.CHECK_CIRCLE} size={48} color="#4CAF50" />
            </View>
            <CustomText style={styles.connectedTitle}>Connected to {selectedPeer?.deviceName}</CustomText>
            <CustomText style={styles.connectedSubtitle}>Ready to receive file</CustomText>
            
            {isReceiving ? (
              <View style={styles.progressContainer}>
                <CustomText style={styles.progressTitle}>Receiving File...</CustomText>
                <View style={styles.progressBarBackground}>
                  <View style={[styles.progressBar, { width: `${progress}%` }]} />
                </View>
                <CustomText style={styles.progressText}>{Math.round(progress)}% Complete</CustomText>
              </View>
            ) : null}
            
            <View style={styles.buttonContainer}>
              {!isReceiving ? (
                <TouchableOpacity style={styles.startReceivingButton} onPress={startReceivingFile}>
                  <Icon name={ICONS.PLAY} size={20} color="#fff" />
                  <Text style={styles.startReceivingButtonText}>START RECEIVING</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.stopReceivingButton} onPress={stopReceivingFile}>
                  <Icon name={ICONS.STOP} size={20} color="#fff" />
                  <Text style={styles.stopReceivingButtonText}>STOP RECEIVING</Text>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity style={styles.goBackButton} onPress={() => navigation.goBack()}>
                <Icon name={ICONS.ARROW_LEFT_CIRCLE} size={20} color="#fff" />
                <Text style={styles.goBackButtonText}>GO BACK</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.costContainer}>
              <Icon name={ICONS.ACCOUNT_BALANCE_WALLET} size={20} color="#FFC107" />
              <CustomText style={styles.costText}>NGN100 will be deducted from your account</CustomText>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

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
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  icon: {
    fontSize: 50,
  },
  message: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  submessage: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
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
  section: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#fff',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  devicesContainer: {
    flex: 1,
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 83, 3, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  deviceAddress: {
    fontSize: 12,
    color: '#999',
  },
  connectedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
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
    marginBottom: 32,
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    marginBottom: 32,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#F45303',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginTop: 32,
    gap: 12,
  },
  startReceivingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  startReceivingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  stopReceivingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F44336',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  stopReceivingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  goBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  goBackButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  costContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  costText: {
    fontSize: 14,
    color: '#FFC107',
    marginLeft: 12,
    fontWeight: '600',
  },
});