import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthService from '../../services/AuthService';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState(null);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      // Production authentication only
      const success = await AuthService.getInstance().login(email, password);
      if (success) {
        navigation.navigate('Homepage' as never);
      } else {
        Alert.alert('Login Failed', 'Invalid email or password. Please contact support for access.');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      Alert.alert(
        'Connection Error', 
        'Unable to connect to Spred servers. Please check your internet connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <View style={styles.header}>
        <Text style={styles.logo}>SPRED STAR</Text>
        <Text style={styles.subtitle}>Welcome back</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#666"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#666"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.productionInfo}>
        <Text style={styles.productionTitle}>Production Login</Text>
        <Text style={styles.productionText}>Use your Spred account credentials</Text>
        <TouchableOpacity 
          onPress={async () => {
            const { testSpredAPI } = require('../../utils/apiTest');
            const results = await testSpredAPI();
            setTestResults(results);
          }}
          style={styles.testButton}
        >
          <Text style={styles.testButtonText}>Test API Endpoints</Text>
        </TouchableOpacity>
        
        {testResults && (
          <ScrollView style={styles.resultsContainer}>
            {testResults.map((result, index) => (
              <View key={index} style={styles.resultItem}>
                <Text style={styles.resultUrl}>{result.url}</Text>
                <Text style={styles.resultStatus}>Status: {result.status}</Text>
                <Text style={styles.resultResponse}>{result.response}</Text>
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account?</Text>
        <TouchableOpacity>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 30,
  },
  header: {
    alignItems: 'center',
    marginTop: 100,
    marginBottom: 60,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    opacity: 0.8,
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#444',
  },
  loginButton: {
    backgroundColor: '#F45303',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 20,
  },
  forgotPasswordText: {
    color: '#F45303',
    fontSize: 16,
  },
  productionInfo: {
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.3)',
    borderRadius: 8,
    padding: 16,
    marginTop: 20,
    alignItems: 'center',
  },
  productionTitle: {
    color: '#F45303',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  productionText: {
    color: '#F45303',
    fontSize: 12,
    textAlign: 'center',
  },
  testButton: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginTop: 10,
  },
  testButtonText: {
    color: '#F45303',
    fontSize: 11,
    textAlign: 'center',
  },
  resultsContainer: {
    maxHeight: 200,
    marginTop: 10,
    backgroundColor: '#222',
    borderRadius: 6,
    padding: 8,
  },
  resultItem: {
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  resultUrl: {
    color: '#F45303',
    fontSize: 10,
    fontWeight: 'bold',
  },
  resultStatus: {
    color: '#fff',
    fontSize: 9,
  },
  resultResponse: {
    color: '#999',
    fontSize: 8,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 50,
  },
  footerText: {
    color: '#999',
    fontSize: 16,
  },
  signUpText: {
    color: '#F45303',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default LoginScreen;