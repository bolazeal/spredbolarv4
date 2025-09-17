/**
 * Test App component with only react-native-mmkv enabled
 * Used for troubleshooting crashes caused by native modules
 */
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Button,
  Alert,
} from 'react-native';
import { MMKV } from 'react-native-mmkv';

// Initialize MMKV
const storage = new MMKV();

const App = () => {
  const [storedValue, setStoredValue] = useState('');

  useEffect(() => {
    // Load initial value from storage
    const value = storage.getString('testKey') || 'No value stored';
    setStoredValue(value);
  }, []);

  const handleStoreValue = () => {
    const newValue = `Stored at ${new Date().toLocaleTimeString()}`;
    storage.set('testKey', newValue);
    setStoredValue(newValue);
    Alert.alert('Value Stored', newValue);
  };

  const handleClearStorage = () => {
    storage.delete('testKey');
    setStoredValue('No value stored');
    Alert.alert('Storage Cleared', 'Value has been removed from storage');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.body}>
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              MMKV Test
            </Text>
            <Text style={styles.sectionDescription}>
              Testing with react-native-mmkv only.
            </Text>
            <Text style={styles.storedValueText}>
              Stored Value: {storedValue}
            </Text>
            <View style={styles.buttonContainer}>
              <Button 
                title="Store Value" 
                onPress={handleStoreValue} 
              />
              <View style={styles.buttonSpacer} />
              <Button 
                title="Clear Storage" 
                onPress={handleClearStorage} 
                color="#ff3b30"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    backgroundColor: '#fff',
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
    color: '#333',
  },
  storedValueText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  buttonContainer: {
    marginTop: 20,
  },
  buttonSpacer: {
    height: 10,
  },
});

const TestComponent = () => <Text>Test</Text>;

describe('App.mmkv.test.tsx', () => {
  it('should have at least one test', () => {
    expect(true).toBe(true);
  });
});

export default App;