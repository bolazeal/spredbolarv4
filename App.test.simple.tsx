import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

const SimpleApp = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#343333" />
      <Text style={styles.title}>Spred Mobile App</Text>
      <Text style={styles.subtitle}>App is running successfully!</Text>
      <Text style={styles.info}>✅ No crashes detected</Text>
      <Text style={styles.info}>✅ React Native initialized</Text>
      <Text style={styles.info}>✅ Basic UI rendering</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#343333',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F45303',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 32,
    textAlign: 'center',
  },
  info: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
});

export default SimpleApp;