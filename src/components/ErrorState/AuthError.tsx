import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface AuthErrorProps {
  onSignIn: () => void;
}

export const AuthError: React.FC<AuthErrorProps> = ({ onSignIn }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: colors.gray700 }]}>
        <Icon 
          name={ICONS.USER} 
          size={32} 
          color={colors.primary500} 
        />
      </View>
      
      <CustomText
        style={[styles.title, { color: colors.text }]}
        fontWeight="bold"
        fontSize={18}
      >
        Sign In Required
      </CustomText>
      
      <CustomText
        style={[styles.message, { color: colors.textSecondary }]}
        fontSize={14}
      >
        Please sign in to access your content and continue watching.
      </CustomText>
      
      <TouchableOpacity
        style={[styles.signInButton, { backgroundColor: colors.primary500 }]}
        onPress={onSignIn}
        activeOpacity={0.8}
        accessibilityLabel="Sign in to continue"
        accessibilityRole="button"
      >
        <CustomText
          style={[styles.signInText, { color: colors.onPrimary }]}
          fontWeight="bold"
          fontSize={14}
        >
          Sign In
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    maxWidth: 280,
  },
  signInButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  signInText: {
    textAlign: 'center',
  },
});

export default AuthError;