import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Icon } from '../../../components/Icon/Icon';
import { ICONS } from '../../../constants/icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../PlayVideos.constants';
import { ProfileSectionProps } from '../PlayVideos.types';

const styles = StyleSheet.create({
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.sm,
    backgroundColor: '#4A4A4A',
    marginHorizontal: SPACING.md,
    borderRadius: 8,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  userDetails: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  userName: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.extrabold,
    marginBottom: SPACING.xs,
  },
  subscriberCount: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  subscribeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 6,
    minWidth: 100,
    alignItems: 'center',
  },
  subscribeText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
});

export const ProfileSection: React.FC<ProfileSectionProps> = ({ userData, onSubscribePress }) => {
  return (
    <View style={styles.profileSection}>
      <View style={styles.profileInfo}>
        <Image
          source={{ uri: userData.avatar }}
          style={styles.avatar}
          accessibilityRole="image"
          accessibilityLabel={`${userData.name} avatar`}
        />
        <View style={styles.userDetails}>
          <Text style={styles.userName} numberOfLines={1}>
            {userData.name}
          </Text>
          <Text style={styles.subscriberCount} numberOfLines={1}>
            {userData.subscribers}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.subscribeButton}
        onPress={onSubscribePress}
        accessibilityRole="button"
        accessibilityLabel="Subscribe to channel"
      >
        <Text style={styles.subscribeText}>SUBSCRIBE</Text>
      </TouchableOpacity>
    </View>
  );
};