import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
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
import { spacing, color, typography } from '../../theme/design-system/utils';
import { RadiusTokens } from '../../theme/design-system/tokens';

// Import radius from tokens for styles
const radius = RadiusTokens.sizes;

const DesignSystemDemoScreen: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [progressValue, setProgressValue] = useState(65);

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        <DesignText variant="heading-1" style={styles.sectionTitle}>
          Spred Design System Demo
        </DesignText>

        {/* Typography Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Typography</DesignText>
          <DesignText variant="title">Title Text</DesignText>
          <DesignText variant="subtitle">Subtitle Text</DesignText>
          <DesignText variant="body">Body text example with normal styling for regular content.</DesignText>
          <DesignText variant="caption">Caption text for smaller, less important information.</DesignText>
          <DesignText variant="label">Label text for form fields.</DesignText>
          <DesignText variant="overline">Overline text</DesignText>
        </DesignCard>

        {/* Buttons Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Buttons</DesignText>
          <View style={styles.buttonRow}>
            <DesignButton variant="primary" onPress={() => console.log('Primary pressed')}>
              Primary
            </DesignButton>
            <DesignButton variant="secondary" onPress={() => console.log('Secondary pressed')}>
              Secondary
            </DesignButton>
          </View>
          <View style={styles.buttonRow}>
            <DesignButton variant="outline" onPress={() => console.log('Outline pressed')}>
              Outline
            </DesignButton>
            <DesignButton variant="ghost" onPress={() => console.log('Ghost pressed')}>
              Ghost
            </DesignButton>
          </View>
          <View style={styles.buttonRow}>
            <DesignButton variant="destructive" onPress={() => console.log('Destructive pressed')}>
              Delete
            </DesignButton>
            <DesignButton variant="link" onPress={() => console.log('Link pressed')}>
              Link Button
            </DesignButton>
          </View>
          <View style={styles.buttonRow}>
            <DesignButton size="sm" onPress={() => console.log('Small pressed')}>
              Small
            </DesignButton>
            <DesignButton size="lg" onPress={() => console.log('Large pressed')}>
              Large
            </DesignButton>
          </View>
          <View style={styles.buttonRow}>
            <DesignButton loading onPress={() => console.log('Loading pressed')}>
              Loading
            </DesignButton>
            <DesignButton disabled onPress={() => console.log('Disabled pressed')}>
              Disabled
            </DesignButton>
          </View>
        </DesignCard>

        {/* Cards Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Cards</DesignText>
          <View style={styles.cardRow}>
            <DesignCard variant="default" style={styles.smallCard}>
              <DesignText variant="title">Default Card</DesignText>
              <DesignText variant="body">This is a default card with elevation and border.</DesignText>
            </DesignCard>
            <DesignCard variant="elevated" style={styles.smallCard}>
              <DesignText variant="title">Elevated Card</DesignText>
              <DesignText variant="body">This card has more elevation for better prominence.</DesignText>
            </DesignCard>
          </View>
          <View style={styles.cardRow}>
            <DesignCard variant="outlined" style={styles.smallCard}>
              <DesignText variant="title">Outlined Card</DesignText>
              <DesignText variant="body">This card has a border but no elevation.</DesignText>
            </DesignCard>
            <DesignCard variant="filled" style={styles.smallCard}>
              <DesignText variant="title">Filled Card</DesignText>
              <DesignText variant="body">This card has a filled background.</DesignText>
            </DesignCard>
          </View>
        </DesignCard>

        {/* Forms Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Forms</DesignText>
          <DesignInput
            label="Email"
            placeholder="Enter your email"
            variant="default"
            value={inputValue}
            onChangeText={setInputValue}
          />
          <DesignInput
            label="Password"
            placeholder="Enter your password"
            variant="outlined"
            secureTextEntry
          />
          <DesignInput
            label="Username"
            placeholder="Choose a username"
            variant="filled"
            helperText="Username must be unique"
          />
          <DesignInput
            label="Phone"
            placeholder="Enter phone number"
            variant="underlined"
            error="Invalid phone number format"
          />
        </DesignCard>

        {/* Badges Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Badges</DesignText>
          <View style={styles.badgeRow}>
            <DesignBadge variant="default">Default</DesignBadge>
            <DesignBadge variant="primary">Primary</DesignBadge>
            <DesignBadge variant="secondary">Secondary</DesignBadge>
          </View>
          <View style={styles.badgeRow}>
            <DesignBadge variant="success">Success</DesignBadge>
            <DesignBadge variant="warning">Warning</DesignBadge>
            <DesignBadge variant="error">Error</DesignBadge>
            <DesignBadge variant="info">Info</DesignBadge>
          </View>
          <View style={styles.badgeRow}>
            <DesignBadge size="sm">Small</DesignBadge>
            <DesignBadge size="md">Medium</DesignBadge>
            <DesignBadge size="lg">Large</DesignBadge>
          </View>
        </DesignCard>

        {/* Avatars Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Avatars</DesignText>
          <View style={styles.avatarRow}>
            <DesignAvatar name="John Doe" size="xs" />
            <DesignAvatar name="Jane Smith" size="sm" />
            <DesignAvatar name="Bob Johnson" size="md" />
            <DesignAvatar name="Alice Brown" size="lg" />
            <DesignAvatar name="Charlie Wilson" size="xl" />
          </View>
          <View style={styles.avatarRow}>
            <DesignAvatar name="John Doe" variant="circle" size="md" />
            <DesignAvatar name="Jane Smith" variant="rounded" size="md" />
            <DesignAvatar name="Bob Johnson" variant="square" size="md" />
          </View>
        </DesignCard>

        {/* Progress Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Progress</DesignText>
          <DesignProgress value={progressValue} showLabel />
          <DesignProgress value={progressValue} size="sm" />
          <DesignProgress value={progressValue} size="lg" color={color.secondary} />
          <DesignProgress value={75} showLabel color={color.semantic.success} />
          <DesignProgress value={30} showLabel color={color.semantic.error} />
          <DesignProgress variant="indeterminate" />

          <View style={styles.progressControls}>
            <DesignButton
              size="sm"
              onPress={() => setProgressValue(Math.max(0, progressValue - 10))}
            >
              -10%
            </DesignButton>
            <DesignButton
              size="sm"
              onPress={() => setProgressValue(Math.min(100, progressValue + 10))}
            >
              +10%
            </DesignButton>
          </View>
        </DesignCard>

        {/* Color Palette Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Color Palette</DesignText>
          <View style={styles.colorRow}>
            <View style={[styles.colorBox, { backgroundColor: color.primary }]}>
              <DesignText variant="caption" color="#FFFFFF">Primary</DesignText>
            </View>
            <View style={[styles.colorBox, { backgroundColor: color.secondary }]}>
              <DesignText variant="caption" color="#FFFFFF">Secondary</DesignText>
            </View>
          </View>
          <View style={styles.colorRow}>
            <View style={[styles.colorBox, { backgroundColor: color.background.primary }]}>
              <DesignText variant="caption" color="#FFFFFF">Background</DesignText>
            </View>
            <View style={[styles.colorBox, { backgroundColor: color.background.surface }]}>
              <DesignText variant="caption" color="#FFFFFF">Surface</DesignText>
            </View>
          </View>
        </DesignCard>

        {/* Spacing Section */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Spacing Scale</DesignText>
          <View style={styles.spacingDemo}>
            <View style={[styles.spacingBox, spacing.margin('xs')]}>
              <DesignText variant="caption">XS (4px)</DesignText>
            </View>
            <View style={[styles.spacingBox, spacing.margin('sm')]}>
              <DesignText variant="caption">SM (8px)</DesignText>
            </View>
            <View style={[styles.spacingBox, spacing.margin('md')]}>
              <DesignText variant="caption">MD (16px)</DesignText>
            </View>
            <View style={[styles.spacingBox, spacing.margin('lg')]}>
              <DesignText variant="caption">LG (24px)</DesignText>
            </View>
            <View style={[styles.spacingBox, spacing.margin('xl')]}>
              <DesignText variant="caption">XL (32px)</DesignText>
            </View>
          </View>
        </DesignCard>

        {/* Footer */}
        <DesignCard style={styles.section}>
          <DesignText variant="body" style={{ textAlign: 'center' }}>
            Spred Design System v2.0
          </DesignText>
          <DesignText variant="caption" style={{ textAlign: 'center', color: color.text.tertiary }}>
            Built with React Native and TypeScript
          </DesignText>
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
    padding: spacing.get('md'),
  },
  sectionTitle: {
    marginBottom: spacing.get('lg'),
    color: color.text.primary,
  },
  section: {
    marginBottom: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    marginBottom: spacing.get('md'),
    flexWrap: 'wrap',
  },
  cardRow: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    marginBottom: spacing.get('md'),
  },
  smallCard: {
    flex: 1,
    padding: spacing.get('md'),
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    marginBottom: spacing.get('md'),
    flexWrap: 'wrap',
  },
  avatarRow: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    marginBottom: spacing.get('md'),
    alignItems: 'center',
  },
  progressControls: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    marginTop: spacing.get('md'),
  },
  colorRow: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    marginBottom: spacing.get('md'),
  },
  colorBox: {
    flex: 1,
    height: 60,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacingDemo: {
    gap: spacing.get('xs'),
  },
  spacingBox: {
    backgroundColor: color.background.secondary,
    borderRadius: radius.sm,
    padding: spacing.get('sm'),
    alignItems: 'center',
  },
  bottomSpacing: {
    height: spacing.get('xl'),
  },
});

export default DesignSystemDemoScreen;