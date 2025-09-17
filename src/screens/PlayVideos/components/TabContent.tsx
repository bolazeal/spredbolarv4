import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../PlayVideos.constants';
import { TabContentProps, TABS } from '../PlayVideos.types';

const styles = StyleSheet.create({
  tabContent: {
    paddingVertical: SPACING.md,
  },
  description: {
    color: COLORS.textLight,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
    marginBottom: SPACING.lg,
  },
  detailsSection: {
    marginTop: SPACING.lg,
  },
  detailsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginBottom: SPACING.md,
  },
  castsText: {
    color: COLORS.textLight,
    fontSize: TYPOGRAPHY.fontSize.md,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
  },
  commentsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontStyle: 'italic',
  },
});

export const TabContent: React.FC<TabContentProps> = ({ activeTab, videoData }) => {
  switch (activeTab) {
    case 'ABOUT':
      return (
        <View style={styles.tabContent}>
          <Text style={styles.description}>
            {videoData.description}
          </Text>
          <View style={styles.detailsSection}>
            <Text style={styles.detailsText}>
              {`Language: ${videoData.details.language}\n\n`}
              {`Genre: ${videoData.details.genre}\n\n`}
              {`Cast: ${videoData.details.cast}\n\n`}
              {`Director: ${videoData.details.director}`}
            </Text>
          </View>
        </View>
      );
    case 'CASTS & BTS':
      return (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Cast & Crew</Text>
          <Text style={styles.castsText}>
            {videoData.details.cast}
          </Text>
        </View>
      );
    case 'COMMENTS':
      return (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Comments</Text>
          <Text style={styles.commentsText}>Comments section coming soon...</Text>
        </View>
      );
    default:
      return null;
  }
};