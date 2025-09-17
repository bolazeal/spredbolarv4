import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface AuthRequiredProps {
  title?: string;
  message?: string;
  onSignIn?: () => void;
}

const AuthRequired: React.FC<AuthRequiredProps> = ({
  title = 'Authentication Required',
  message = 'This content requires a valid account to access.',
  onSignIn
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔐</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      
      {onSignIn && (
        <TouchableOpacity style={styles.signInButton} onPress={onSignIn}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
      )}
      
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          The Spred API requires proper authentication to access content.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    backgroundColor: '#1a1a1a',
  },
  icon: {
    fontSize: 48,
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  signInButton: {
    backgroundColor: '#F45303',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 30,
  },
  signInText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: 'rgba(244, 83, 3, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(244, 83, 3, 0.3)',
    borderRadius: 8,
    padding: 16,
    maxWidth: 300,
  },
  infoText: {
    color: '#F45303',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default AuthRequired;