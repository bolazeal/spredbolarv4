import { Text, View, Alert, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import CustomButton from '../../components/CustomButton/CustomButton';
import CustomText from '../../components/CustomText/CustomText';
import { getFileNameFromURL } from '../DownloadItems/DownloadItems';
import RNFS from 'react-native-fs';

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

type Props = {
  url: string;
};

export default function SpredShare({ url }: Props) {
  const [clients, setClients] = useState<Array<string>>([]);
  const [connection, setConnection] = useState<any>();
  const [progress, setProgress] = useState<number>(0);
  const [isP2pAvailable, setIsP2pAvailable] = useState<boolean>(p2pAvailable);

  // Initialize subscriptions as null
  let connectionSubscription: any = null;
  let clientsSubscription: any = null;

  // Set up subscriptions only if p2p is available
  if (isP2pAvailable && p2pFileTransfer) {
    try {
      connectionSubscription = p2pFileTransfer.subscribeOnConnectionInfoUpdates(setConnection);
      clientsSubscription = p2pFileTransfer.subscribeOnClientUpdated((value: any) => {
        setClients(value.clients);
      });
    } catch (error) {
      console.log('Error setting up p2p subscriptions:', error);
      setIsP2pAvailable(false);
    }
  }

  useEffect(() => {
    return close;
  }, []);

  const showError = (error: any) => {
    console.log(error);
    Alert.alert('Error', JSON.stringify(error));
  };

  const sendFile = async () => {
    if (!isP2pAvailable || !p2pFileTransferSrc) {
      Alert.alert('Feature Not Available', 'Peer-to-peer sharing is not available on this device.');
      return;
    }
    
    try {
      const address = connection?.isGroupOwner
        ? clients[0]
        : connection?.groupOwnerAddress?.hostAddress;

      const file = `${
        RNFS.ExternalDirectoryPath
      }/.spredHiddenFolder/${getFileNameFromURL(url)}.mp4`;

      console.log('Sending file', clients, connection, file, address);

      if (address) {
        const progressSub = p2pFileTransferSrc.subscribeOnFileSend((data: any) => {
          setProgress(data.progress);
        });
        const data = await p2pFileTransferSrc.sendFileTo(file, address);
        progressSub.remove();
        Alert.alert('Success', 'File sent');
        console.log('File sent', data);
      }
    } catch (err) {
      showError(err);
    }
  };

  const close = () => {
    if (connectionSubscription && connectionSubscription.remove) connectionSubscription.remove();
    if (clientsSubscription && clientsSubscription.remove) clientsSubscription.remove();
  };

  if (!isP2pAvailable) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <CustomText style={styles.title}>Spred Sharing</CustomText>
        </View>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔗</Text>
          </View>
          <CustomText style={styles.message}>
            Peer-to-peer sharing is not available on this device.
          </CustomText>
          <CustomText style={styles.submessage}>
            This feature requires special permissions and may not be supported on all devices.
          </CustomText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {connection?.groupFormed ? (
        <>
          <CustomButton title="Send File" onPress={sendFile} />
          <Text>{`Send File Progress: ${Math.ceil(progress)}%`}</Text>
        </>
      ) : (
        <CustomText>Waiting for receiver...</CustomText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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