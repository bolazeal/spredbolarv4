/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import AppBar from '../../AppBar/AppBar';
import HomeHeader from '../HomeHeader/HomeHeader';
import axios from 'axios';
import { api } from '../../../src/helpers/api/api';
import { getDataJson, storeDataJson } from '../../../src/helpers/api/Asyncstorage';

const Homepage = ({ route }: { route: any }) => {
  const navigation = useNavigation();
  const [moviearray, setMovieArray] = useState([]);
  const [user, setUser] = useState({});
  const [userInfo, setUserInfo] = useState();
  const [cats, setCats] = useState([]);
  const [contentTypes, setContentTypes] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);
  const [category, setCategory] = useState('all');
  const [contentType, setContentType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const token = user?.token;
  const id = user?.id;

  useEffect(() => {
    get();
    getStoredUserData();
    getWalletDetails();
    getAllCategories();
    getAllContentTypes();
  }, [token]);

  const getStoredUserData = async () => {
    const gotten = await getDataJson('User');
    const gotten2 = await getDataJson('UserInfo');
    setUser(gotten);
    setUserInfo(gotten2);
  };

  const config = {
    headers: {
      mobileAppByPassIVAndKey: 'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
      username: 'SpredMediaAdmin',
      password: 'SpredMediaLoveSpreding@2023',
      Authorization: `Bearer ${token}`,
    },
  };

  const getWalletDetails = async () => {
    try {
      let response = await axios.get(`${api.getWalletDetails}/${id && id}`, config);
      storeDataJson('WalletDetails', response?.data?.data);
    } catch (error) { }
  };
  const getAllCategories = async () => {
    try {
      setCategoriesLoading(true);
      let response = await axios.get(`${api.getAllCategories}`, config);
      setCats(response?.data?.data);
    } catch (error) { 
      console.log('Error fetching categories:', error);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const getAllContentTypes = async () => {
    try {
      let response = await axios.get(`${api.getAllContentTypes}`, config);
      setContentTypes(response?.data?.data);
    } catch (error) { 
      console.log('Error fetching content types:', error);
    }
  };

  const get = async () => {
    try {
      setLoading(true);
      let response = await axios.get(api.getAllMovies, config);
      setMovieArray(response?.data?.data);
    } catch (error) { 
      console.log('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };



  if (loading || categoriesLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#353535', paddingTop: 50 }}>
        <AppBar userInfo={userInfo} />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#ffffff" />
          <Text style={{ color: '#ffffff', marginTop: 10, fontSize: 16 }}>
            Loading content...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={{ flexDirection: 'column', backgroundColor: '#353535', flex: 1, paddingTop: 50, paddingBottom: 100 }}>
      <AppBar userInfo={userInfo} />
      <HomeHeader
        onChange={(current, catid) => {
          setCurrentTab(current);
          setContentType(catid);
        }}
        cats={cats}
        contentTypes={contentTypes}
        currentTab={currentTab}
        changeCat={(cat) => {
          console.log('Category changed to:', cat);
          setCategory(cat);
        }}
      />
      {currentTab === 0 ? (
        <CategorizedContent cats={cats} data={moviearray} navigation={navigation} />
      ) : (
        <VideoType category={category} contentType={contentType} data={moviearray} navigation={navigation} />
      )}
    </ScrollView>
  );
};
const CategorizedContent = ({ cats, data, navigation }) => {
  const renderCategorySection = (category) => {
    const categoryVideos = data.filter(item => item.categoryId === category._ID);
    
    if (categoryVideos.length === 0) return null;

    return (
      <View key={category._ID} style={{ marginBottom: 30 }}>
        <Text style={{ 
          fontWeight: '700', 
          fontSize: 16, 
          color: '#ffffff', 
          paddingHorizontal: 12, 
          paddingVertical: 15,
          textTransform: 'uppercase'
        }}>
          {category.name}
        </Text>
        <View style={{ height: 171 }}>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={categoryVideos.slice(0, 10)}
            contentContainerStyle={{ paddingHorizontal: 10 }}
            keyExtractor={(item) => item._ID || item.key || Math.random().toString()}
            renderItem={({ item }) => (
              <TouchableOpacity 
                onPress={() => navigation.navigate('PlayVideos', { item })}
                style={{ marginRight: 8 }}
              >
                <Image 
                  source={{ uri: item?.thumbnailUrl }} 
                  style={{ 
                    width: 100, 
                    height: 150, 
                    resizeMode: 'cover',
                    borderRadius: 8
                  }} 
                />
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    );
  };

  if (!data || data.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 50 }}>
        <Text style={{ color: 'white', fontSize: 16 }}>No content available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: '#353535', flex: 1, paddingBottom: 100 }}>
      <View style={{ height: 20 }} />
      
      {/* Featured Video */}
      {data[0] && (
        <View style={{ backgroundColor: '#353535', paddingHorizontal: 10, marginBottom: 20 }}>
          <TouchableOpacity onPress={() => navigation.navigate('PlayVideos', { item: data[0] })}>
            <View style={{ height: 212, width: '100%', backgroundColor: '#ffffff', borderRadius: 8 }}>
              <Image 
                style={{ 
                  resizeMode: 'cover', 
                  height: 212, 
                  width: '100%', 
                  borderRadius: 8 
                }} 
                source={{ uri: data[0]?.thumbnailUrl }} 
              />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Category Sections */}
      {cats && cats.length > 0 ? (
        cats.map(category => renderCategorySection(category))
      ) : (
        <View style={{ paddingHorizontal: 12, paddingVertical: 20 }}>
          <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>
            No categories available
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const VideoType = ({ contentType, category, data, navigation }) => {
  let todisplay = data;
  if (category === 'all') {
    todisplay = data.filter(
      (item: { contentTypeId: string }) => item?.contentTypeId === contentType,
    );
  } else {
    todisplay = data.filter(
      (item: { categoryId: any; contentTypeId: string }) =>
        item?.contentTypeId === contentType && item?.categoryId === category,
    );
  }

  return (
    <View
      style={{
        flexDirection: 'column',
        backgroundColor: '#353535',
        flex: 1,
        paddingBottom: 100,
      }}
    >
      <View style={{ height: 20 }} />
      {/* First scroll sectiion starts */}
      <View>
        {todisplay.length === 0 ? (
          <View style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 50 }}>
            <Text style={{ color: 'white', fontSize: 16 }}>No videos available</Text>
          </View>
        ) : (
          <FlatList
            numColumns={3}
            data={todisplay}
            keyExtractor={(item) => item._ID || item.key || Math.random().toString()}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('PlayVideos', {
                      item: item,
                    })
                  }
                >
                  <Image
                    source={{ uri: item?.thumbnailUrl }}
                    style={{
                      width: 120,
                      height: 170,
                      resizeMode: 'cover',
                      marginHorizontal: 8,
                      marginVertical: 12,
                      borderRadius: 8,
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>
    </View>
  );
};

export default Homepage;

const styles = StyleSheet.create({});
