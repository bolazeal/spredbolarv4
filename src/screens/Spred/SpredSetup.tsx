import {
  EmitterSubscription,
  Image,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
  Alert,
} from 'react-native';

import React, { useEffect, useState } from 'react';
import CustomButton from '../../components/CustomButton/CustomButton';

// Try to import p2p-file-transfer, but handle if it's not available
let p2pFileTransfer: any = null;
let p2pFileTransferSrc: any = null;
let p2pAvailable = false;

try {
  p2pFileTransfer = require('p2p-file-transfer');
  p2pFileTransferSrc = require('../../../.yalc/p2p-file-transfer');
  p2pAvailable = true;
} catch (error) {
  console.log('p2p-file-transfer not available:', error);
  p2pAvailable = false;
}

// Only import p2p functions if the package is available
let cancelConnect: any, checkPermissions: any, initialize: any, isLocationEnabled: any;
let isWifiEnabled: any, isWifiHotspotEnabled: any, openLocationSettings: any, openWifiHotspotSettings: any;
let openWifiSettings: any, removeGroup: any, requestPermissions: any, shouldEnableLocation: any;
let startDiscoveringPeers: any, stopDiscoveringPeers: any, subscribeOnPeersUpdates: any;

if (p2pAvailable && p2pFileTransfer) {
  ({
    cancelConnect,
    checkPermissions,
    initialize,
    isLocationEnabled,
    isWifiEnabled,
    isWifiHotspotEnabled,
    openLocationSettings,
    openWifiHotspotSettings,
    openWifiSettings,
    removeGroup,
    requestPermissions,
    shouldEnableLocation,
    startDiscoveringPeers,
    stopDiscoveringPeers,
  } = p2pFileTransfer);
  
  subscribeOnPeersUpdates = p2pFileTransferSrc?.subscribeOnPeersUpdates;
}

type Device = {
  deviceAddress: string;
  deviceName: string;
};

export default function SpredSetup({ title, children }: Props) {
  let peersSubscription: EmitterSubscription | null = null;

  const [permissionsEnabled, setPermissionsEnabled] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(false);
  const [wifiHotspotDisabled, setWifiHotspotDisabled] = useState(false);
  const [peers, setPeers] = useState<Array<Device>>([]);
  const [isP2pAvailable, setIsP2pAvailable] = useState<boolean>(p2pAvailable);

  const showError = (error: any) => {
    console.log(error);
    Alert.alert('Error', JSON.stringify(error));
  };

  const init = async () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }

    try {
      await initialize();
    } catch (error) {
      showError(error);
    }

    try {
      await startDiscoveringPeers();
      if (subscribeOnPeersUpdates) {
        peersSubscription = subscribeOnPeersUpdates((value: any) => {
          console.log(value);
          setPeers(value.devices);
        });
      }
    } catch (error) {
      showError(error);
    }
  };

  const stop = () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      return;
    }

    const stopFunctions = [cancelConnect, stopDiscoveringPeers, removeGroup].filter(Boolean);
    
    Promise.allSettled(stopFunctions.map(fn => fn()))
      .then(() => {
        if (peersSubscription && peersSubscription.remove) {
          peersSubscription.remove();
        }
        setPeers([]);
        console.log('Share stopped');
      })
      .catch(showError);
  };

  const requestPermission = async () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }

    try {
      await requestPermissions();
      refresh();
    } catch (error) {
      showError(error);
    }
  };

  const enableWlan = async () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }

    try {
      await openWifiSettings();
    } catch (error) {
      showError(error);
    }
  };

  const disableWlan = async () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }

    try {
      await openWifiHotspotSettings();
    } catch (error) {
      showError(error);
    }
  };

  const enableLocation = async () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }

    try {
      await openLocationSettings();
    } catch (error) {
      showError(error);
    }
  };

  const refresh = () => {
    if (!isP2pAvailable || !p2pFileTransfer) {
      return;
    }

    if (checkPermissions) {
      checkPermissions().then(setPermissionsEnabled);
    }
    
    Promise.all([
      shouldEnableLocation ? shouldEnableLocation() : Promise.resolve(true),
      isLocationEnabled ? isLocationEnabled() : Promise.resolve(true)
    ]).then(
      ([shouldEnable, enabled]) => {
        if (!shouldEnable) {
          setLocationEnabled(true);
        } else {
          setLocationEnabled(enabled);
        }
      },
    );
    
    if (isWifiEnabled) {
      isWifiEnabled().then(setWifiEnabled);
    }
    
    if (isWifiHotspotEnabled) {
      isWifiHotspotEnabled().then((enabled: boolean) => {
        setWifiHotspotDisabled(!enabled);
      });
    }
  };

  useEffect(() => {
    if (isP2pAvailable) {
      refresh();
    }
    return stop;
  }, [isP2pAvailable]);

  if (!isP2pAvailable) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Spred Setup</Text>
        </View>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔗</Text>
          </View>
          <Text style={styles.message}>
            Peer-to-peer sharing is not available on this device.
          </Text>
          <Text style={styles.submessage}>
            This feature requires special permissions and may not be supported on all devices.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <>
      {permissionsEnabled &&
      locationEnabled &&
      wifiEnabled &&
      wifiHotspotDisabled ? (
        <View
          style={{
            margin: 10,
            gap: 10,
          }}
        >
          {peers.length > 0 ? (
            children
          ) : (
            <CustomButton title={`Start ${title}`} onPress={init} />
          )}
          <CustomButton title={`Stop ${title}`} onPress={stop} />
        </View>
      ) : (
        <View>
          <View
            style={{
              marginTop: 10,
              alignItems: 'center',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <Image
              style={style.permissionImage}
              source={require('../../../assets/spredshare.png')}
            />
          </View>

          <View style={{ marginTop: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white' }}>Let's set up Spred</Text>
          </View>

          <View style={{ marginTop: 10, alignItems: 'center' }}>
            <Text
              style={{
                color: 'white',
                alignItems: 'center',
                textAlign: 'center',
                width: '95%',
              }}
            >
              This feature needs access to the Wifi and Nearby Location of your
              device to work correctly. Please accept these permissions to
              ensure safer and faster files transfer
            </Text>
          </View>

          {!permissionsEnabled && (
            <TouchableHighlight onPress={requestPermission}>
              <View style={style.permissionButton}>
                <Image
                  style={style.permissionImage}
                  source={require('../../../assets/wifi.png')}
                />
                <Text>Grant Permissions</Text>
              </View>
            </TouchableHighlight>
          )}

          {!wifiEnabled && (
            <TouchableHighlight onPress={enableWlan}>
              <View style={style.permissionButton}>
                <Image
                  style={style.permissionImage}
                  source={require('../../../assets/wifi.png')}
                />
                <Text>Enable WLAN</Text>
              </View>
            </TouchableHighlight>
          )}

          {!wifiHotspotDisabled && (
            <TouchableHighlight onPress={disableWlan}>
              <View style={style.permissionButton}>
                <Image
                  style={style.permissionImage}
                  source={require('../../../assets/hotspots.png')}
                />
                <Text>Disable Hotspot</Text>
              </View>
            </TouchableHighlight>
          )}

          {!locationEnabled && (
            <TouchableHighlight onPress={enableLocation}>
              <View style={style.permissionButton}>
                <Image
                  style={style.permissionImage}
                  source={require('../../../assets/wifi.png')}
                />
                <Text>Enable Location</Text>
              </View>
            </TouchableHighlight>
          )}
        </View>
      )}
    </>
  );
}

type Props = {
  title: string;
  children: React.ReactElement;
};

const style = StyleSheet.create({
  permissionButton: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  permissionImage: {
    marginHorizontal: 10,
    marginVertical: 5,
  },
  container: {
    flex: 1,
    backgroundColor: '#353535',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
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
  },
});