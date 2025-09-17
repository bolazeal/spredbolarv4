import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  Alert, 
  View 
} from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';


interface LogoutButtonProps {
  title?: string;
  style?: any;
  textStyle?: any;
  showConfirmation?: boolean;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({
  title = 'Sign Out',
  style,
  textStyle,
  showConfirmation = true,
}) => {
  const { logout, isAuthenticated } = useAuth();
  const navigation = useNavigation();

  const handleLogout = () => {
    if (showConfirmation) {
      Alert.alert(
        'Sign Out',
        'Are you sure you want to sign out?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Sign Out',
            style: 'destructive',
            onPress: performLogout,
          },
        ],
        { cancelable: true }
      );
    } else {
      performLogout();
    }
  };

  const performLogout = async () => {
    try {
      await logout();
      Alert.alert('Success', 'You have been signed out successfully');
      // Navigate to sign in screen
      navigation.navigate('SignIn' as never);
    } catch (error) {
      Alert.alert('Error', 'Error signing out. Please try again.');
    }
  };

  // Don't show logout button if user is not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.logoutButton, style]}
      onPress={handleLogout}
      accessible={true}
      accessibilityLabel={title}
      accessibilityRole="button"
    >
      <Text style={[styles.logoutText, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default LogoutButton;