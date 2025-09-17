import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import NavigationService from '../services/NavigationService';

const DesignSystemDemoButton: React.FC = () => {
  const handlePress = () => {
    try {
      // Use the NavigationService to navigate
      NavigationService.navigate('DesignSystemDemo');
    } catch (error) {
      Alert.alert(
        'Navigation Error',
        'Unable to navigate to Design System Demo. Please check the navigation setup.',
        [{ text: 'OK' }]
      );
      console.error('Navigation error:', error);
    }
  };

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handlePress}
    >
      <Text style={styles.text}>🎨 Design System Demo</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#F45303',
    padding: 12,
    borderRadius: 8,
    margin: 16,
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default DesignSystemDemoButton;