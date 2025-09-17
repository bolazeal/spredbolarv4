import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { DesignSystemProvider } from '../../theme/design-system/context/DesignSystemContext';
import {
  DesignText,
  DesignButton,
  DesignCard,
  DesignInput,
  DesignBadge,
  DesignAvatar,
  DesignProgress,
} from '../../theme/design-system/components';
import { spacing, color } from '../../theme/design-system/utils';

const ProfileExample: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@spred.app',
    phone: '+1 (555) 123-4567',
    bio: 'Content creator and streamer passionate about gaming and creative content',
    location: 'San Francisco, CA',
    website: 'sarahjohnson.com',
  });

  const handleSave = () => {
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        {/* Header with Avatar */}
        <View style={styles.header}>
          <DesignAvatar name={userData.name} size="xl" />
          <View style={styles.headerText}>
            <DesignText variant="heading-2">{userData.name}</DesignText>
            <DesignText variant="body" style={styles.subtitle}>
              Content Creator
            </DesignText>
            <View style={styles.badgeContainer}>
              <DesignBadge variant="primary">PRO</DesignBadge>
              <DesignBadge variant="success">Verified</DesignBadge>
            </View>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              1.2K
            </DesignText>
            <DesignText variant="caption">Followers</DesignText>
          </DesignCard>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              89
            </DesignText>
            <DesignText variant="caption">Videos</DesignText>
          </DesignCard>
          <DesignCard style={styles.statCard}>
            <DesignText variant="heading-3" style={styles.statNumber}>
              4.8
            </DesignText>
            <DesignText variant="caption">Rating</DesignText>
          </DesignCard>
        </View>

        {/* Profile Information */}
        <DesignCard style={styles.section}>
          <View style={styles.sectionHeader}>
            <DesignText variant="heading-3">Profile Information</DesignText>
            <DesignButton
              variant={isEditing ? "ghost" : "outline"}
              size="sm"
              onPress={isEditing ? handleCancel : handleEdit}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </DesignButton>
          </View>

          {isEditing ? (
            <View style={styles.editForm}>
              <DesignInput
                label="Full Name"
                value={userData.name}
                onChangeText={(text) => setUserData({...userData, name: text})}
              />
              <DesignInput
                label="Email"
                value={userData.email}
                onChangeText={(text) => setUserData({...userData, email: text})}
                keyboardType="email-address"
              />
              <DesignInput
                label="Phone"
                value={userData.phone}
                onChangeText={(text) => setUserData({...userData, phone: text})}
                keyboardType="phone-pad"
              />
              <DesignInput
                label="Location"
                value={userData.location}
                onChangeText={(text) => setUserData({...userData, location: text})}
              />
              <DesignInput
                label="Website"
                value={userData.website}
                onChangeText={(text) => setUserData({...userData, website: text})}
              />
              <DesignInput
                label="Bio"
                value={userData.bio}
                onChangeText={(text) => setUserData({...userData, bio: text})}
                multiline
                numberOfLines={4}
              />
              <DesignButton
                variant="primary"
                onPress={handleSave}
                style={styles.saveButton}
              >
                Save Changes
              </DesignButton>
            </View>
          ) : (
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <DesignText variant="label" style={styles.infoLabel}>Email</DesignText>
                <DesignText variant="body">{userData.email}</DesignText>
              </View>
              <View style={styles.infoRow}>
                <DesignText variant="label" style={styles.infoLabel}>Phone</DesignText>
                <DesignText variant="body">{userData.phone}</DesignText>
              </View>
              <View style={styles.infoRow}>
                <DesignText variant="label" style={styles.infoLabel}>Location</DesignText>
                <DesignText variant="body">{userData.location}</DesignText>
              </View>
              <View style={styles.infoRow}>
                <DesignText variant="label" style={styles.infoLabel}>Website</DesignText>
                <DesignText variant="body">{userData.website}</DesignText>
              </View>
              <View style={styles.infoRow}>
                <DesignText variant="label" style={styles.infoLabel}>Bio</DesignText>
                <DesignText variant="body">{userData.bio}</DesignText>
              </View>
            </View>
          )}
        </DesignCard>

        {/* Account Settings */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Account Settings</DesignText>
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <View>
                <DesignText variant="body">Email Notifications</DesignText>
                <DesignText variant="caption">Receive email updates about your account</DesignText>
              </View>
              <DesignBadge variant="success">Enabled</DesignBadge>
            </View>
            <View style={styles.settingItem}>
              <View>
                <DesignText variant="body">Two-Factor Authentication</DesignText>
                <DesignText variant="caption">Add an extra layer of security</DesignText>
              </View>
              <DesignButton variant="outline" size="sm">Setup</DesignButton>
            </View>
            <View style={styles.settingItem}>
              <View>
                <DesignText variant="body">Privacy Settings</DesignText>
                <DesignText variant="caption">Control who can see your content</DesignText>
              </View>
              <DesignButton variant="outline" size="sm">Manage</DesignButton>
            </View>
          </View>
        </DesignCard>

        {/* Usage Statistics */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">This Month's Activity</DesignText>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <DesignText variant="label">Videos Watched</DesignText>
              <DesignProgress value={75} showLabel style={styles.progress} />
            </View>
            <View style={styles.statItem}>
              <DesignText variant="label">Content Created</DesignText>
              <DesignProgress value={45} showLabel color={color.secondary} style={styles.progress} />
            </View>
            <View style={styles.statItem}>
              <DesignText variant="label">Engagement Rate</DesignText>
              <DesignProgress value={90} showLabel color={color.semantic.success} style={styles.progress} />
            </View>
          </View>
        </DesignCard>

        {/* Action Buttons */}
        <DesignCard style={styles.section}>
          <DesignButton
            variant="secondary"
            style={styles.actionButton}
            onPress={() => Alert.alert('Export Data', 'Data export initiated')}
          >
            Export My Data
          </DesignButton>
          <DesignButton
            variant="outline"
            style={styles.actionButton}
            onPress={() => Alert.alert('Help', 'Help center opened')}
          >
            Get Help
          </DesignButton>
          <DesignButton
            variant="destructive"
            style={styles.actionButton}
            onPress={() => Alert.alert('Delete Account', 'This action cannot be undone')}
          >
            Delete Account
          </DesignButton>
        </DesignCard>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </DesignSystemProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.get('lg'),
    backgroundColor: color.background.secondary,
  },
  headerText: {
    marginLeft: spacing.get('lg'),
    flex: 1,
  },
  subtitle: {
    color: color.text.secondary,
    marginTop: spacing.get('xs'),
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    marginTop: spacing.get('sm'),
  },
  statsRow: {
    flexDirection: 'row',
    padding: spacing.get('lg'),
    gap: spacing.get('md'),
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.get('md'),
  },
  statNumber: {
    marginBottom: spacing.get('xs'),
  },
  section: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  editForm: {
    gap: spacing.get('md'),
  },
  saveButton: {
    marginTop: spacing.get('lg'),
  },
  infoContainer: {
    gap: spacing.get('lg'),
  },
  infoRow: {
    gap: spacing.get('sm'),
  },
  infoLabel: {
    color: color.text.tertiary,
  },
  settingsList: {
    gap: spacing.get('lg'),
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.get('md'),
    borderBottomWidth: 1,
    borderBottomColor: color.border.default,
  },
  statsContainer: {
    gap: spacing.get('lg'),
  },
  statItem: {
    gap: spacing.get('sm'),
  },
  progress: {
    marginTop: spacing.get('sm'),
  },
  actionButton: {
    marginBottom: spacing.get('md'),
  },
  bottomSpacing: {
    height: spacing.get('xl'),
  },
});

export default ProfileExample;