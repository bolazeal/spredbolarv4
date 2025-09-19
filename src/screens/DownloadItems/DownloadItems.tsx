import { View, ActivityIndicator, Text, TouchableOpacity, Platform, Alert, PermissionsAndroid, Linking, StyleSheet, ScrollView, FlatList, Dimensions, Image } from 'react-native';
import CustomButton from '../../components/CustomButton/CustomButton';
import CustomText from '../../components/CustomText/CustomText';
import RNFS from 'react-native-fs';
import ProgressBar from 'react-native-progress/Bar';
import { useEffect, useState } from 'react';
import {
  getDataJson,
  storeDataJson,
} from '../../helpers/api/Asyncstorage';
import { customHeaders } from '../../helpers/api/apiConfig';
import axios from 'axios';
import { api } from '../../helpers/api/api';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Mock recommended videos data
const recommendedVideos = [
  {
    id: '1',
    title: 'Action Movie 1',
    thumbnail: 'https://via.placeholder.com/120x180/FF6B35/FFFFFF?text=Movie+1',
    duration: '2:15',
    rating: '8.5',
  },
  {
    id: '2',
    title: 'Comedy Special',
    thumbnail: 'https://via.placeholder.com/120x180/4CAF50/FFFFFF?text=Movie+2',
    duration: '1:45',
    rating: '9.2',
  },
  {
    id: '3',
    title: 'Drama Series',
    thumbnail: 'https://via.placeholder.com/120x180/2196F3/FFFFFF?text=Movie+3',
    duration: '3:20',
    rating: '7.8',
  },
  {
    id: '4',
    title: 'Thriller Night',
    thumbnail: 'https://via.placeholder.com/120x180/9C27B0/FFFFFF?text=Movie+4',
    duration: '2:50',
    rating: '8.9',
  },
  {
    id: '5',
    title: 'Documentary',
    thumbnail: 'https://via.placeholder.com/120x180/FF9800/FFFFFF?text=Movie+5',
    duration: '4:10',
    rating: '8.1',
  },
];

const DownloadItems = ({ url }: { url: string }) => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [mainloading, setMainLoading] = useState(false);
  const [wallet, setWallet] = useState<any>();
  const [user, setUser] = useState<any>({ token: '' });
  const [progress, setProgress] = useState(0);
  const [getBalnace, setGetBalance] = useState<{
    currency?: string;
    available_balance?: number;
    ledger_balance?: number;
  }>({ currency: '', available_balance: 0, ledger_balance: 0 });



  useEffect(() => {
    async function load() {
      setMainLoading(true);
      await getStoredWalletDetails();
      await getStoredUserData();
      setMainLoading(false);
    }

    load();
  }, []);
  
  const payload = {
    bucketName: 'spredmedia-video-content',
    key: 'dummyVideoKey',
    amount: 120,
    narration: 'downloading the dummy data',
    currency: 'NGN',
    debit_currency: 'NGN',
    debit_subaccount: wallet?.account_Reference || '',
    userId: user?.id || '',
    pin: '0000',
  };

  const config = {
    headers: {
      mobileAppByPassIVAndKey:
        'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
      username: 'SpredMediaAdmin',
      password: 'SpredMediaLoveSpreding@2023',
      Authorization: `Bearer ${user?.token || ''}`,
    },
  };

  const getStoredUserData = async () => {
    const gotten = await getDataJson('User');
    setUser(gotten);
  };

  /**
   * Fetches wallet details from async storage and then retrieves the current balance from the API.
   */
  const getStoredWalletDetails = async () => {
    const gotten = await getDataJson('WalletDetails');
    setWallet(gotten);

    if (gotten?.account_Reference) {
      const balanceUrl = `${api.fecthAccountBalance}/${gotten?.account_Reference}?currency=NGN`;

      try {
        let response = await axios.get(balanceUrl, config);
        setGetBalance(response?.data?.data);
      } catch (error) {
        console.log('❌ Error fetching wallet balance:', error);
      }
    } else {
      console.log('❌ No account reference found in wallet details');
    }
  };

  //initiate download with new API
  /**
   * Calls the backend to get a signed URL for downloading the content.
   * @returns {Promise<string>} A promise that resolves to the downloadable URL.
   */
  const DownloadContent = async () => {
    try {
      const downloadPayload = {
        bucketName: 'spredmedia-video-content',
        key: url, // Use the trailerKey or videoKey passed as url
        amount: 0,
        narration: 'downloading video content',
        currency: '',
        debit_currency: '',
        debit_subaccount: '',
        userId: user?.id || '',
        pin: '0000',
      };

      const headers = {
        ...customHeaders(user?.token),
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      };

      // Validate required fields before making request
      if (!user?.id) {
        throw new Error('User ID is required but not found');
      }

      if (!user?.token) {
        throw new Error('User token is required but not found');
      }

      const response = await axios.post(
        'https://www.spred.cc/Api/ContentManager/Content/download-content',
        downloadPayload,
        { headers }
      );

      const downloadUrl = response?.data?.url ||
        response?.data?.data?.url ||
        response?.data?.downloadUrl ||
        response?.data?.data?.downloadUrl ||
        response?.data?.signedUrl ||
        response?.data?.data?.signedUrl;

      if (downloadUrl) {
        return downloadUrl;
      } else {
        throw new Error('No download URL received from API');
      }

    } catch (error) {
      console.error('Download API error:', error?.response?.data || error?.message);
      throw error;
    }
  };

  /**
   * Handles the entire download process, including permission checks,
   * API calls, and file system operations.
   * @param url The key of the video to download.
   * @param callback Optional callback to run after download completion.
   */
  const saveToPrivateFolder = async (url: string, callback?: any) => {
    // Balance check before proceeding
    if (getBalnace?.available_balance < 100) {
      Alert.alert(
        'Insufficient Balance',
        'You need at least NGN100 in your wallet balance',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Okay',
            // onPress: () => {
            //   Linking.openSettings();
            // },
          },
        ],
      );
      return;
    }

    if (Platform.OS === 'android') {
      try {
        // For Android 10+ (API 29+), use scoped storage which doesn't require explicit permissions.
        if (Platform.Version >= 29) {
          setLoading(true);

          const downloadUrl = await DownloadContent();

          const fileNameFromURL = getFileNameFromURL(url);
          const fileExtension = 'mp4';
          const folderName = 'SpredVideos';
          const folderPath = `${RNFS.ExternalDirectoryPath}/${folderName}`;
          const filePath = `${folderPath}/${fileNameFromURL}.${fileExtension}`;

          const exists = await RNFS.exists(folderPath);
          if (!exists) {
            await RNFS.mkdir(folderPath);
          }

          const res = await RNFS.downloadFile({
            fromUrl: encodeURI(downloadUrl),
            toFile: filePath,
            progressDivider: 1,
            begin: () => {
              setProgress(0);
            },
            progress: rs => {
              const newProgress = rs.bytesWritten / rs.contentLength;
              setProgress(newProgress);
            },
          }).promise;

          callback?.();
          setLoading(false);

          Alert.alert(
            'Success',
            'Video saved to device',
            [{ text: 'Okay' }],
            { cancelable: false },
          );

          return; // Exit early for Android 10+
        }

        // For older Android versions, use the traditional permission approach
        const writePermission = PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;
        const writeGranted = await PermissionsAndroid.check(writePermission);

        if (!writeGranted) {
          const granted = await PermissionsAndroid.request(writePermission);

          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            setLoading(true);

            const downloadUrl = await DownloadContent();

            const fileNameFromURL = getFileNameFromURL(url);
            const fileExtension = 'mp4';
            const folderName = '.spredHiddenFolder';
            const folderPath = `${RNFS.ExternalDirectoryPath}/${folderName}`;
            const filePath = `${folderPath}/${fileNameFromURL}.${fileExtension}`;

            const exists = await RNFS.exists(folderPath);
            if (!exists) {
              await RNFS.mkdir(folderPath);
            }

            const res = await RNFS.downloadFile({
              fromUrl: encodeURI(downloadUrl),
              toFile: filePath,
              progressDivider: 1,
              begin: () => {
                setProgress(0);
              },
              progress: rs => {
                const newProgress = rs.bytesWritten / rs.contentLength;
                setProgress(newProgress);
              },
            }).promise;

            callback?.();
            setLoading(false);

            Alert.alert(
              'Success',
              ' Video saved to device',
              [
                {
                  text: 'Okay',
                  // onPress: () => openVideoFile(filePath),
                },
              ],
              { cancelable: false },
            );
          } else {
            // Handle denial
            Alert.alert(
              'Permission Denied',
              'Cannot save video without storage permission. Please grant storage access in Settings.',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                },
                {
                  text: 'Open Settings',
                  onPress: () => {
                    Linking.openSettings();
                  },
                },
              ],
            );
          }
        } else {
          setLoading(true);

          const downloadUrl = await DownloadContent();
          const fileNameFromURL = getFileNameFromURL(url);
          const fileExtension = 'mp4'; // Set the video file extension

          const folderName = '.spredHiddenFolder';
          const folderPath = `${RNFS.ExternalDirectoryPath}/${folderName}`;
          const filePath = `${folderPath}/${fileNameFromURL}.${fileExtension}`;

          const exists = await RNFS.exists(folderPath);
          if (!exists) {
            await RNFS.mkdir(folderPath);
          }

          const res = await RNFS.downloadFile({
            fromUrl: encodeURI(downloadUrl),
            toFile: filePath,
            progressDivider: 1,
            begin: () => {
              setProgress(0);
            },
            progress: rs => {
              const newProgress = rs.bytesWritten / rs.contentLength;
              setProgress(newProgress);
            },
          }).promise;

          callback?.();
          setLoading(false);
          Alert.alert(
            'Success',
            ' Video saved to device',
            [
              {
                text: 'Okay',
                // onPress: () => openVideoFile(filePath),
              },
            ],
            { cancelable: false },
          );
        }
      } catch (err) {
        console.error('Download Error:', err?.response?.data || err);
        setLoading(false);
        Alert.alert('Download Error', `Failed to download video\n\n${err?.response?.data?.message || err?.message || 'Unknown error'}`);
      }
    } else {
      try {
        setLoading(true);
        const downloadUrl = await DownloadContent();

        const fileNameFromURL = getFileNameFromURL(url);
        const fileExtension = 'mp4'; // Set the video file extension

        const folderName = '.spredHiddenFolder';
        const folderPath = `${RNFS.ExternalDirectoryPath}/${folderName}`;
        const filePath = `${folderPath}/${fileNameFromURL}.${fileExtension}`;

        const exists = await RNFS.exists(folderPath);
        if (!exists) {
          await RNFS.mkdir(folderPath);
        }

        const res = await RNFS.downloadFile({
          fromUrl: encodeURI(downloadUrl),
          toFile: filePath,
          progressDivider: 1,
          begin: () => {
            setProgress(0);
          },
          progress: rs => {
            const newProgress = rs.bytesWritten / rs.contentLength;
            setProgress(newProgress);
          },
        }).promise;

        callback?.();
        setLoading(false);
        Alert.alert(
          'Success',
          ' Video saved to device',
          [
            {
              text: 'Okay',
              // onPress: () => openVideoFile(filePath),
            },
          ],
          { cancelable: false },
        );
      } catch (error) {
        console.error('Download Error (iOS):', error);
        setLoading(false);
        Alert.alert('Download Error', `Failed to download video\n\n${error?.response?.data?.message || error?.message || 'Unknown error'}`);
      }
    }
  };

  const openVideoFile = async (path: any) => {
    const filePath = path;

    try {
      const fileExists = await RNFS.exists(filePath);

      if (fileExists) {
        // Open the video file with the default app on the device
        await Linking.openURL(`${filePath}`);
      } else {
        console.error('Video file not found.');
      }
    } catch (error) {
      console.error('Error opening video file:', error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={24} fontWeight="bold">
          Download Video
        </CustomText>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <CustomText style={styles.sectionTitle} fontSize={18} fontWeight="bold">
              Download Video
            </CustomText>
            <View style={styles.storageInfo}>
              <CustomText style={[styles.storageText, { textAlign: 'right' as any }]} fontSize={12} fontWeight="600">
                Available Space 23.32GB
              </CustomText>
              <CustomText style={[styles.buySpaceText, { textAlign: 'right' as any }]} fontSize={11} fontWeight="bold">
                Buy more space
              </CustomText>
            </View>
          </View>
        </View>

        <View style={styles.qualitySection}>
          <CustomText style={styles.sectionTitle} fontSize={16} fontWeight="bold" color="#FFFFFF">
            Quality Options
          </CustomText>
          <View style={styles.qualityCard}>
            <CustomButton
              image={require('../../../assets/Checkmark.png')}
              title="Standard Quality (243MB)   NGN100"
              width="100%"
              height={50}
              borderRadius={12}
              onPress={() => {}}
            />
          </View>
        </View>

        <View style={styles.downloadSection}>
          {mainloading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FF6B35" />
              <CustomText style={styles.progressText} fontSize={16} fontWeight="500">
                Loading...
              </CustomText>
            </View>
          ) : loading ? (
            <View style={styles.progressContainer}>
              <ProgressBar progress={progress} width={250} color="#FF6B35" />
              <CustomText style={styles.progressText} fontSize={16} fontWeight="500">
                Downloading... {Math.round(progress * 100)}%
              </CustomText>
            </View>
          ) : (
            <CustomButton
              title="Download"
              width="100%"
              height={55}
              borderRadius={12}
              backgroundColor="#FF6B35"
              onPress={() => saveToPrivateFolder(url)}
            />
          )}
        </View>

        {/* Recommended Videos Carousel */}
        <View style={styles.recommendedSection}>
          <View style={styles.sectionHeader}>
            <CustomText style={styles.sectionTitle} fontSize={18} fontWeight="bold">
              Recommended for You
            </CustomText>
            <TouchableOpacity>
              <CustomText style={styles.seeAllText} fontSize={14} color="#FF6B35">
                See All
              </CustomText>
            </TouchableOpacity>
          </View>

          <FlatList
            data={recommendedVideos}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.recommendedItem}
                onPress={() => navigation.navigate('PlayVideos' as any, { item })}
              >
                <View style={styles.recommendedThumbnail}>
                  <Image
                  source={{
                    uri: item.thumbnail || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
                  }}
                  style={styles.recommendedImage}
                />
                  <View style={styles.playOverlay}>
                    <Icon name={ICONS.PLAY} size={20} color="#FFFFFF" />
                  </View>
                  <View style={styles.durationBadge}>
                    <CustomText style={styles.durationText} fontSize={10} fontWeight="bold">
                      {item.duration}
                    </CustomText>
                  </View>
                </View>
                <View style={styles.recommendedInfo}>
                  <CustomText
                    style={styles.recommendedTitle}
                    fontSize={12}
                    fontWeight="600"
                    numberOfLines={2}
                  >
                    {item.title}
                  </CustomText>
                  <View style={styles.recommendedMeta}>
                    <Icon name={ICONS.STAR} size={12} color="#FFD700" />
                    <CustomText style={styles.ratingText} fontSize={11} fontWeight="500">
                      {item.rating}
                    </CustomText>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  infoSection: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  storageInfo: {
    alignItems: 'flex-end',
  },
  storageText: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '600',
  },
  buySpaceText: {
    color: '#FF6B35',
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#444',
    marginVertical: 15,
  },
  qualitySection: {
    marginBottom: 20,
  },
  qualityCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#444',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  downloadSection: {
    marginBottom: 20,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  progressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 16,
  },
  // Recommended Videos Styles
  recommendedSection: {
    marginTop: 30,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 0,
  },
  seeAllText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  carouselContainer: {
    paddingBottom: 10,
  },
  recommendedItem: {
    width: 120,
    marginRight: 16,
    alignItems: 'center',
  },
  recommendedThumbnail: {
    position: 'relative',
    marginBottom: 8,
  },
  recommendedImage: {
    width: 120,
    height: 180,
    borderRadius: 12,
    backgroundColor: '#333',
  },
  playOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -10 }, { translateY: -10 }],
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  recommendedInfo: {
    width: '100%',
    alignItems: 'center',
  },
  recommendedTitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 16,
  },
  recommendedMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default DownloadItems;

const requestPermissionIfNeeded = async () => {
  if (Platform.OS === 'android') {
    const permission = PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;
    const hasPermission = await PermissionsAndroid.check(permission);
    if (!hasPermission) {
      try {
        const status = await PermissionsAndroid.request(permission);
        if (status !== PermissionsAndroid.RESULTS.GRANTED) {
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
  }
  return true;
};

export const getFileNameFromURL = (url: string) => {
  // Extract the filename from the URL or use a unique identifier if needed
  const urlParts = url?.split('/');
  const fileName = urlParts?.[urlParts.length - 1]; // Get the last part of the URL (likely the filename)
  // Optionally, remove any query parameters or extensions from the filename
  const fileNameWithoutParams = fileName?.split('?')[0]; // Remove query parameters
  const fileNameWithoutExtension = fileNameWithoutParams?.split('.')[0]; // Remove file extension (if needed)

  return fileNameWithoutExtension; // Return the extracted filename
};
