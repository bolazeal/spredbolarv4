import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { useNetwork } from '../../contexts/NetworkContext';
import { NetworkUtils } from '../../utils/networkUtils';
import { ApiTestUtils } from '../../utils/apiTestUtils';
import { apiConfig } from '../../helpers/api/apiConfig';
import { store } from '../../store';
import { customHeaders } from '../../helpers/api/apiConfig';

interface ConnectionErrorProps {
  onRetry?: () => void;
}

const ConnectionError: React.FC<ConnectionErrorProps> = ({ onRetry }) => {
  const { testConnection } = useNetwork();
  const [isTesting, setIsTesting] = useState(false);
  const [testDetails, setTestDetails] = useState<{
    internetConnected: boolean;
    apiReachable: boolean;
    error: string | null;
  } | null>(null);

  const handleTestAndRetry = async () => {
    setIsTesting(true);
    setTestDetails(null);
    
    try {
      // Step 1: Use the context testConnection method first
      await testConnection();
      
      // Step 2: Test internet connectivity
      const internetConnected = await NetworkUtils.testInternetConnectivity(10000); // Increased timeout
      
      // Step 3: Test API connectivity with multiple domains
      let apiReachable = false;
      let error: string | null = null;
      let testedDomains: string[] = [];
      
      if (internetConnected) {
        // Get current token if available
        const state = store.getState();
        const token = state.auth?.token || '';
        
        // Try each domain in the config
        for (const domain of apiConfig.domains) {
          testedDomains.push(domain);
          try {
            const endpointUrl = `https://${domain}/api/Catalogue/Category/get-all-Categories`;
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            
            const response = await fetch(endpointUrl, {
              method: 'HEAD',
              signal: controller.signal,
              headers: customHeaders(token) // Include auth headers for better testing
            });
            
            clearTimeout(timeoutId);
            
            if (response.ok || response.status === 401) {
              apiReachable = true;
              error = null;
              break;
            }
          } catch (err) {
            console.log(`Domain test failed for ${domain}:`, err);
            // Continue to next domain
          }
        }
        
        if (!apiReachable) {
          // All domains failed
          error = `Tried ${testedDomains.length} server domains, but none responded. The Spred service may be down for maintenance.`;
        }
      }
      
      setTestDetails({
        internetConnected,
        apiReachable,
        error
      });
      
      // If everything is working, trigger the retry callback
      if (internetConnected && apiReachable && onRetry) {
        onRetry();
      }
    } catch (err) {
      setTestDetails({
        internetConnected: false,
        apiReachable: false,
        error: String(err)
      });
    } finally {
      setIsTesting(false);
    }
  };

  const getMessage = () => {
    if (testDetails) {
      if (!testDetails.internetConnected) {
        return "Your device isn't connected to the internet. Please check your Wi-Fi or mobile data connection and ensure it's working properly.";
      } else if (!testDetails.apiReachable) {
        return `Connected to Wi-Fi, but can't reach our servers. The Spred service may be temporarily unavailable. ${testDetails.error || 'Please try again later.'}`;
      } else if (testDetails.error) {
        return `Connected to our servers, but there was an error: ${testDetails.error}`;
      }
    }
    
    return "Connected via Wi-Fi, but unable to load content from server. Tap 'Test & Retry' to diagnose the issue.";
  };
  
  const openHelpLink = () => {
    Linking.openURL('https://spred.cc/help/connection-issues');
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name={ICONS.ALERT} size={32} color="#FFFFFF" />
      </View>
      
      <CustomText
        style={styles.title}
        fontWeight="bold"
        fontSize={20}
      >
        Connection Error
      </CustomText>
      
      <CustomText
        style={styles.message}
        fontSize={14}
      >
        {getMessage()}
      </CustomText>
      
      {isTesting ? (
        <View style={styles.testingContainer}>
          <ActivityIndicator size="small" color="#F45303" />
          <CustomText
            style={styles.testingText}
            fontSize={14}
          >
            Testing connection...
          </CustomText>
        </View>
      ) : (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleTestAndRetry}
            activeOpacity={0.8}
          >
            <CustomText
              style={styles.retryText}
              fontWeight="bold"
              fontSize={14}
            >
              Test & Retry
            </CustomText>
          </TouchableOpacity>
          
          {testDetails && !testDetails.apiReachable && (
            <TouchableOpacity
              style={styles.helpButton}
              onPress={openHelpLink}
              activeOpacity={0.8}
            >
              <CustomText
                style={styles.helpButtonText}
                fontSize={14}
              >
                Get Help
              </CustomText>
            </TouchableOpacity>
          )}
        </View>
      )}
      
      {testDetails && (
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Icon 
              name={testDetails.internetConnected ? ICONS.CHECK : ICONS.X} 
              size={16} 
              color={testDetails.internetConnected ? '#4CAF50' : '#F44336'} 
            />
            <CustomText style={styles.detailText}>
              Internet Connection
            </CustomText>
          </View>
          
          <View style={styles.detailRow}>
            <Icon 
              name={testDetails.apiReachable ? ICONS.CHECK : ICONS.X} 
              size={16} 
              color={testDetails.apiReachable ? '#4CAF50' : '#F44336'} 
            />
            <CustomText style={styles.detailText}>
              Server Connection
            </CustomText>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#343333',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  retryButton: {
    backgroundColor: '#F45303',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    minWidth: 150,
    alignItems: 'center',
  },
  retryText: {
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  helpButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    minWidth: 150,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  helpButtonText: {
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  testingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  testingText: {
    marginLeft: 8,
    color: '#FFFFFF',
  },
  detailsContainer: {
    marginTop: 32,
    width: '100%',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  detailText: {
    marginLeft: 12,
    color: '#FFFFFF',
    fontSize: 14,
  },
});

export default ConnectionError;