import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import { CustomText } from '../../components/CustomText/CustomText';
import { NetworkUtils } from '../../utils/networkUtils';
import { ApiTestUtils } from '../../utils/apiTestUtils';

const NetworkTester = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [customEndpoint, setCustomEndpoint] = useState('https://spred.cc/api');

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] ${message}`, ...prev]);
  };

  const testGeneralConnectivity = async () => {
    setIsTesting(true);
    addLog('Testing general internet connectivity...');
    
    try {
      const result = await NetworkUtils.testInternetConnectivity();
      addLog(`Internet connectivity: ${result ? 'SUCCESS' : 'FAILED'}`);
    } catch (error) {
      addLog(`Error testing internet: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const testApiReachability = async () => {
    setIsTesting(true);
    addLog('Testing API reachability...');
    
    try {
      const result = await ApiTestUtils.testApiReachability();
      if (result.success) {
        addLog(`API reachable at ${result.endpoint}: SUCCESS`);
      } else {
        addLog(`API not reachable: ${result.error}`);
      }
    } catch (error) {
      addLog(`Error testing API: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const testApiEndpoint = async () => {
    setIsTesting(true);
    addLog('Testing API endpoint...');
    
    try {
      const result = await ApiTestUtils.testApiEndpoint();
      if (result.success) {
        addLog(`API endpoint working: SUCCESS`);
        addLog(`Received ${result.data ? Object.keys(result.data).length : 0} records`);
      } else {
        addLog(`API endpoint failed: ${result.error}`);
      }
    } catch (error) {
      addLog(`Error testing API endpoint: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const testCustomEndpoint = async () => {
    setIsTesting(true);
    addLog(`Testing custom endpoint: ${customEndpoint}`);
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(customEndpoint, {
        method: 'HEAD',
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      addLog(`Custom endpoint response: ${response.status} ${response.statusText}`);
    } catch (error) {
      addLog(`Custom endpoint error: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const clearLogs = () => {
    setLogs([]);
    addLog('Logs cleared');
  };

  return (
    <View style={styles.container}>
      <CustomText style={styles.title} fontWeight="bold" fontSize={20}>
        Network Testing Tool
      </CustomText>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#2196F3' }]}
          onPress={testGeneralConnectivity}
          disabled={isTesting}
        >
          <CustomText style={styles.buttonText}>
            Test Internet
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#4CAF50' }]}
          onPress={testApiReachability}
          disabled={isTesting}
        >
          <CustomText style={styles.buttonText}>
            Test API Reachability
          </CustomText>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#FF9800' }]}
          onPress={testApiEndpoint}
          disabled={isTesting}
        >
          <CustomText style={styles.buttonText}>
            Test API Endpoint
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#607D8B' }]}
          onPress={clearLogs}
          disabled={isTesting}
        >
          <CustomText style={styles.buttonText}>
            Clear Logs
          </CustomText>
        </TouchableOpacity>
      </View>

      <View style={styles.customEndpointContainer}>
        <TextInput
          style={styles.input}
          value={customEndpoint}
          onChangeText={setCustomEndpoint}
          placeholder="Enter custom endpoint URL"
          placeholderTextColor="#999"
        />
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#9C27B0', marginTop: 8 }]}
          onPress={testCustomEndpoint}
          disabled={isTesting}
        >
          <CustomText style={styles.buttonText}>
            Test Custom Endpoint
          </CustomText>
        </TouchableOpacity>
      </View>

      {isTesting && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#F45303" />
          <CustomText style={styles.loadingText}>
            Testing in progress...
          </CustomText>
        </View>
      )}

      <CustomText style={styles.logsTitle} fontWeight="bold" fontSize={16}>
        Test Logs
      </CustomText>

      <ScrollView style={styles.logs}>
        {logs.map((log, index) => (
          <CustomText key={index} style={styles.logText}>
            {log}
          </CustomText>
        ))}
        {logs.length === 0 && (
          <CustomText style={styles.emptyLogsText}>
            No logs yet. Run some tests to see results here.
          </CustomText>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#343333',
  },
  title: {
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  customEndpointContainer: {
    marginVertical: 12,
  },
  input: {
    backgroundColor: '#4A4A4A',
    borderRadius: 6,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  loadingText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontSize: 14,
  },
  logsTitle: {
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 8,
  },
  logs: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 6,
    padding: 12,
  },
  logText: {
    color: '#E0E0E0',
    fontSize: 12,
    marginBottom: 4,
  },
  emptyLogsText: {
    color: '#777777',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default NetworkTester;