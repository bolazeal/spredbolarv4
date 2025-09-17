import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { DesignSystemProvider } from '../../theme/design-system/context/DesignSystemContext';
import {
  DesignText,
  DesignButton,
  DesignCard,
  DesignInput,
  DesignBadge,
} from '../../theme/design-system/components';
import { spacing, color } from '../../theme/design-system/utils';

const LoginFormExample: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Login successful!');
    }, 2000);
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Password reset link sent to your email');
  };

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <DesignText variant="heading-1" style={styles.title}>
              Welcome Back
            </DesignText>
            <DesignText variant="body" style={styles.subtitle}>
              Sign in to continue to Spred
            </DesignText>
          </View>

          {/* Login Form */}
          <DesignCard style={styles.formCard}>
            <DesignInput
              label="Email Address"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              helperText="We'll never share your email with anyone else"
            />

            <DesignInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              helperText="Use at least 8 characters"
            />

            <View style={styles.rememberRow}>
              <View style={styles.checkboxContainer}>
                <View style={styles.checkbox} />
                <DesignText variant="body" style={styles.rememberText}>
                  Remember me
                </DesignText>
              </View>
              <DesignButton
                variant="link"
                onPress={handleForgotPassword}
                style={styles.forgotButton}
              >
                Forgot Password?
              </DesignButton>
            </View>

            <DesignButton
              variant="primary"
              onPress={handleLogin}
              loading={isLoading}
              style={styles.loginButton}
            >
              Sign In
            </DesignButton>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <DesignText variant="caption" style={styles.dividerText}>
                OR CONTINUE WITH
              </DesignText>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <DesignButton variant="outline" style={styles.socialButton}>
                Google
              </DesignButton>
              <DesignButton variant="outline" style={styles.socialButton}>
                Facebook
              </DesignButton>
            </View>
          </DesignCard>

          {/* Sign Up Link */}
          <View style={styles.signupContainer}>
            <DesignText variant="body">Don't have an account? </DesignText>
            <DesignButton variant="link" onPress={() => Alert.alert('Sign Up', 'Redirect to sign up')}>
              Sign up
            </DesignButton>
          </View>

          {/* Features */}
          <View style={styles.features}>
            <DesignCard style={styles.featureCard}>
              <DesignText variant="title" style={styles.featureTitle}>
                🔐 Secure Login
              </DesignText>
              <DesignText variant="body">
                Your data is protected with industry-standard encryption
              </DesignText>
            </DesignCard>

            <DesignCard style={styles.featureCard}>
              <DesignText variant="title" style={styles.featureTitle}>
                ⚡ Fast Access
              </DesignText>
              <DesignText variant="body">
                Get instant access to your Spred dashboard
              </DesignText>
            </DesignCard>

            <DesignCard style={styles.featureCard}>
              <DesignText variant="title" style={styles.featureTitle}>
                🎯 Personalized
              </DesignText>
              <DesignText variant="body">
                Customized experience based on your preferences
              </DesignText>
            </DesignCard>
          </View>
        </View>
      </ScrollView>
    </DesignSystemProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background.primary,
  },
  content: {
    padding: spacing.get('lg'),
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.get('xl'),
    marginTop: spacing.get('xl'),
  },
  title: {
    marginBottom: spacing.get('sm'),
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: color.text.secondary,
  },
  formCard: {
    padding: spacing.get('xl'),
    marginBottom: spacing.get('lg'),
  },
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: color.border.default,
    borderRadius: 4,
    marginRight: spacing.get('sm'),
  },
  rememberText: {
    fontSize: 14,
  },
  forgotButton: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  loginButton: {
    marginBottom: spacing.get('lg'),
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: color.border.default,
  },
  dividerText: {
    marginHorizontal: spacing.get('md'),
    color: color.text.tertiary,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: spacing.get('md'),
  },
  socialButton: {
    flex: 1,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.get('xl'),
  },
  features: {
    gap: spacing.get('md'),
  },
  featureCard: {
    padding: spacing.get('md'),
    alignItems: 'center',
  },
  featureTitle: {
    marginBottom: spacing.get('sm'),
    textAlign: 'center',
  },
});

export default LoginFormExample;