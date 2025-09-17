/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-catch-shadow */
import {
  Text,
  ScrollView,
  View,
  StatusBar,
  Platform,
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';
import { AnimatedCard } from '../../components/EnhancedUI/AnimatedCard';
import CustomTextInput from '../../components/CustomInput/CustomInput';
import CustomButton from '../../components/CustomButton/CustomButton';
import { api } from '../../../src/helpers/api/api';
import { customHeaders } from '../../../src/helpers/api/apiConfig';
import { getDataJson, storeDataJson } from '../../helpers/api/Asyncstorage';
import { safeLaunchImageLibrary, DEFAULT_AVATAR_OPTIONS } from '../../utils/ImagePickerUtils';
import RNFS from 'react-native-fs';

const { width: screenWidth } = Dimensions.get('window');

const Account = () => {
  const navigation = useNavigation();

  const [state, setState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState({ token: '', id: '' });
  const [profile, setProfile] = useState([]);

  useEffect(() => {
    async function load() {
      const gotten = await getDataJson('UserInfo');
      console.log('i git this', gotten);
      const gotten2 = await getDataJson('User');
      const gotten3 = await getDataJson('Profile');
      const toSet = {
        firstName: gotten.firstName ?? '',
        lastName: gotten.lastName ?? '',
        email: gotten.emailAddress ?? '',
        username: gotten.username ?? '',
        image: gotten.image ?? '',
      };
      setState(toSet);
      setUser(gotten2);
      setProfile(gotten3);
      console.log(gotten);
      console.log(gotten2);
    }
    load();
  }, []);

  const [selectedImage, setSelectedImage] = useState(null);

  const openImagePicker = () => {
    const options = {
      ...DEFAULT_AVATAR_OPTIONS,
      title: 'Select Image',
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    safeLaunchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        setSelectedImage(response);
        handleChange('image', response.assets[0].uri);
      }
    });
  };

  const handleChange = (key: string, value: any) => {
    setState(prevData => ({
      ...prevData,
      [key]: value,
    }));
  };

  let payload = {
    firstName: state.firstName,
    lastName: state.lastName,
    email: state.email,
    username: state.username,
  };

  const uploadImage = async binaryData => {
    console.log('user id', user.id);

    try {
      const formData = new FormData();
      formData.append('file', new Blob([binaryData]));

      const response = await fetch(
        api.uploadImage + '/' + user.id + '/uploadImage',
        {
          method: 'PATCH',
          body: formData,
          headers: {
            mobileAppByPassIVAndKey:
              'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9f',
            username: 'SpredMediaAdmin',
            password: 'SpredMediaLoveSpreding@2023',
            Authorization: `Bearer ${user?.token}`,
          },
        },
      );

      const data = await response.json();
      console.log('Data uploaded successfully:', data);
    } catch (error) {
      console.error('Error uploading data:', error);
    }
  };

  const handleSubmit = async () => {
    if (selectedImage !== null) {
      const binaryData = await RNFS.readFile(
        selectedImage.assets[0].uri,
        'base64',
      );
      uploadImage(binaryData);
    }
    setLoading(true);
    console.log('payload to be sent', payload);
    const url = `${api.getUserDetails}/${user?.id}/edit-user-detail`;
    try {
      console.log('to be sent', payload);
      let response = await axios.put(url, payload, {
        headers: customHeaders(user?.token),
      });
      console.log('register res', response);
      setLoading(false);
      const config = {
        headers: {
          mobileAppByPassIVAndKey:
            'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
          username: 'SpredMediaAdmin',
          password: 'SpredMediaLoveSpreding@2023',
          Authorization: `Bearer ${user.token}`, // Add the Authorization header with the token
        },
      };
      let response2 = await axios.get(
        `${api.getUserDetails}/${user.id}/get-a-user-by-userId`,
        config,
      );
      await storeDataJson('UserInfo', response2?.data?.data);
      Alert.alert('Success', 'Successfully Saved');
      navigation.goBack();
    } catch (err) {
      console.log('backend error', err?.response);
      setError(err?.response?.data?.message);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Handle logout through AuthContext or navigation
    navigation.navigate('Auth', { screen: 'SignIn' });
  };
  //input fields must not be empty
  const isButtonEnabled =
    state.email.length && state.firstName.length && state.lastName.length;
  console.log('false', isButtonEnabled);
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <CustomText style={styles.headerTitle} fontSize={18} fontWeight="bold">
          My Profile
        </CustomText>
        <TouchableOpacity onPress={openImagePicker} style={styles.editButton}>
          <Icon name={ICONS.SETTINGS} size={20} color="#FF6B35" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {selectedImage === null ? (
            <Image
              style={{
                height: 80,
                width: 80,
                resizeMode: 'cover',
                borderRadius: 100,
              }}
              source={require('../../../assets/ava.jpg')}
            />
          ) : (
            <Image
              style={{
                height: 80,
                width: 80,
                resizeMode: 'cover',
                borderRadius: 100,
              }}
              source={{ uri: `${selectedImage.assets[0].uri}` }}
            />
          )}
          <TouchableOpacity
            onPress={openImagePicker}
            style={{ flexDirection: 'row', padding: 10 }}
          >
            <Icon name={ICONS.EDIT} size={18} style={{ color: 'white' }} />
            <Text style={{ color: 'white', marginLeft: 4 }}>Change</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            display: 'flex',
            flexDirection: 'column',
            paddingHorizontal: 24,
          }}
        >
          <Text style={{ color: 'white', paddingBottom: 2 }}>First Name</Text>
          <CustomTextInput
            placeholder="First name"
            value={state.firstName}
            onChangeText={(text: any) => handleChange('firstName', text)}
            secureTextEntry={undefined}
          />

          <Text style={{ color: 'white', paddingBottom: 2 }}>Last Name</Text>
          <CustomTextInput
            placeholder="Last name"
            value={state.lastName}
            onChangeText={(text: any) => handleChange('lastName', text)}
            secureTextEntry={undefined}
          />

          <Text style={{ color: 'white', paddingBottom: 2 }}>Email</Text>
          <CustomTextInput
            placeholder="email"
            value={state.email}
            onChangeText={(text: any) => handleChange('email', text)}
            secureTextEntry={undefined}
          />

          <Text style={{ color: 'white', paddingBottom: 2 }}>Username</Text>
          <CustomTextInput
            placeholder="username"
            value={state.username}
            onChangeText={(text: any) => handleChange('username', text)}
            secureTextEntry={undefined}
          />

          {error.length > 0 && (
            <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>
          )}

          <View
            style={{
              justifyContent: 'flex-end',
              display: 'flex',
              flexDirection: 'row',
              //   paddingHorizontal: 10,
              marginBottom: 30,
            }}
          />
          {loading ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <CustomButton
              backgroundColor={'red'}
              disabled={false}
              title="Save"
              onPress={handleSubmit}
              image={undefined}
              width={undefined}
              height={undefined}
              borderRadius={undefined}
            />
          )}
          <View style={{ marginTop: 10, marginBottom: 10 }}>
            <CustomButton
              // backgroundColor={'red'}
              title="Change Password"
              onPress={() => navigation.navigate('Auth', { screen: 'ForgotPassword' })}
              image={undefined}
              width={undefined}
              height={undefined}
              borderRadius={undefined}
              disabled={undefined}
            />
          </View>
          <View style={{ marginTop: 10, marginBottom: 10 }}>
            <CustomButton
              backgroundColor={'#F45303'}
              title="Logout"
              onPress={handleLogout}
              image={undefined}
              width={undefined}
              height={undefined}
              borderRadius={undefined}
              disabled={undefined}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#1a1a1a',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
  },
  editButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FF6B35',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#1a1a1a',
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userEmail: {
    marginBottom: 4,
  },
  userHandle: {
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    textAlign: 'center',
  },
});

export default Account;
