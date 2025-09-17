import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SimpleCategoryScreenPlaceholder = ({ route }: any) => {
  const { category } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Category Screen</Text>
      <Text style={styles.subtitle}>{category || 'Unknown Category'}</Text>
      <Text style={styles.message}>This screen is temporarily disabled for maintenance.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#ccc',
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default SimpleCategoryScreenPlaceholder;