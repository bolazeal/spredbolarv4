import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthService from '../../services/AuthService';

const AuthChecker = () => {
  const navigation = useNavigation();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Force clear all auth data for fresh start
      await AsyncStorage.clear();
      console.log('🧹 Cleared all stored data');
      
      // Always redirect to login
      setTimeout(() => {
        navigation.navigate('LoginScreen' as never);
      }, 1000);
      
    } catch (error) {
      console.error('Error checking auth:', error);
      navigation.navigate('LoginScreen' as never);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>SPRED STAR</Text>
      <Text style={styles.text}>Initializing...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 20,
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});

export default AuthChecker;