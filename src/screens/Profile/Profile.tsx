import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import { CustomText } from '../../components/CustomText/CustomText';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';

const Profile = () => {
  const { colors } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <CustomText style={styles.title} fontSize={24} fontWeight="bold" color={colors.text}>
          Profile
        </CustomText>
      </View>

      <View style={styles.userInfo}>
        <CustomText style={styles.email} fontSize={18} color={colors.text}>
          {user?.email || 'User'}
        </CustomText>
        <CustomText style={styles.username} fontSize={14} color={colors.textMuted}>
          @{user?.username || 'username'}
        </CustomText>
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: colors.primary500 }]}
        onPress={handleLogout}
      >
        <Icon name={ICONS.LOGOUT} size={20} color="#FFFFFF" />
        <CustomText style={styles.logoutText} fontSize={16} fontWeight="bold" color="#FFFFFF">
          Logout
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    textAlign: 'center',
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  email: {
    marginBottom: 8,
  },
  username: {
    marginBottom: 4,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  logoutText: {
    marginLeft: 10,
  },
});

export default Profile;