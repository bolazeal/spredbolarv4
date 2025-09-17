import { StyleSheet, Platform } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, DIMENSIONS } from './PlayVideos.constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
    marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.05,
  },
  scrollContent: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 80,
    left: SPACING.md,
    zIndex: 20,
  },
  backButtonIcon: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    padding: SPACING.sm,
  },
  fixedVideoContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 56,
    left: 0,
    right: 0,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.25,
    zIndex: 15,
  },
  // Header Section
  headerSection: {
    paddingVertical: SPACING.md,
    marginBottom: SPACING.sm,
  },
  titleSection: {
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  movieTitle: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.extrabold,
    lineHeight: TYPOGRAPHY.fontSize.xxl * TYPOGRAPHY.lineHeight.tight,
    marginBottom: SPACING.xs,
  },
  genreYear: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  statsSection: {
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  statsText: {
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
  },
  actionButtonsRow: {
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  mainButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginHorizontal: SPACING.md,
  },
  downloadButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  downloadButtonText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  spredButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.text,
  },
  spredButtonText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    letterSpacing: 0.5,
  },
  // Tab Navigation
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    justifyContent: 'flex-start',
  },
  tab: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    marginRight: SPACING.md,
  },
  activeTab: {
    backgroundColor: COLORS.surface,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    textAlign: 'center',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  tabIndicator: {
    height: 3,
    backgroundColor: COLORS.primary,
    width: 60,
    marginBottom: SPACING.lg,
    borderRadius: 1.5,
  },
  contentSection: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  // Loading and Error States
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  errorText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.md,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: 8,
  },
  retryText: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
});