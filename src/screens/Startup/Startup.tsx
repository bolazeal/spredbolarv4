import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

const Startup = () => {
  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: '#353535', 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>
      <Text style={{
        fontSize: 36,
        fontWeight: 'bold',
        color: '#F45303',
        marginBottom: 20,
      }}>
        SPRED STAR
      </Text>
      <ActivityIndicator size="large" color="#F45303" />
      <Text style={{
        color: '#999999',
        fontSize: 14,
        marginTop: 20,
      }}>
        Loading...
      </Text>
    </View>
  );
};

export default Startup;