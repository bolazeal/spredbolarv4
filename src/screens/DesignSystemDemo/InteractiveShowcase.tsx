import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Switch } from 'react-native';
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

const InteractiveShowcase: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [progressValue, setProgressValue] = useState(50);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [switchEnabled, setSwitchEnabled] = useState(false);
  const [selectedColor, setSelectedColor] = useState('primary');
  const [buttonSize, setButtonSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleButtonClick = () => {
    setButtonLoading(true);
    setTimeout(() => {
      setButtonLoading(false);
      Alert.alert('Success', 'Button clicked successfully!');
    }, 2000);
  };

  const colorOptions = [
    { name: 'Primary', value: 'primary', color: color.primary },
    { name: 'Secondary', value: 'secondary', color: color.secondary },
    { name: 'Success', value: 'success', color: color.semantic.success },
    { name: 'Error', value: 'error', color: color.semantic.error },
    { name: 'Warning', value: 'warning', color: color.semantic.warning },
  ];

  const buttonVariants = ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const;

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        <DesignCard style={styles.section}>
          <DesignText variant="heading-2">Interactive Component Showcase</DesignText>
          <DesignText variant="body">
            Try out different component states and interactions in real-time.
          </DesignText>
        </DesignCard>

        {/* Interactive Controls */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Controls Panel</DesignText>

          <View style={styles.controlRow}>
            <View style={styles.controlItem}>
              <DesignText variant="label">Button Loading</DesignText>
              <Switch
                value={buttonLoading}
                onValueChange={setButtonLoading}
                trackColor={{ false: color.border.default, true: color.primary }}
                thumbColor={buttonLoading ? color.primary : color.background.surface}
              />
            </View>

            <View style={styles.controlItem}>
              <DesignText variant="label">Show Advanced</DesignText>
              <Switch
                value={showAdvanced}
                onValueChange={setShowAdvanced}
                trackColor={{ false: color.border.default, true: color.secondary }}
                thumbColor={showAdvanced ? color.secondary : color.background.surface}
              />
            </View>
          </View>

          <View style={styles.controlRow}>
            <View style={styles.controlItem}>
              <DesignText variant="label">Button Size</DesignText>
              <View style={styles.sizeButtons}>
                {(['sm', 'md', 'lg'] as const).map((size) => (
                  <DesignButton
                    key={size}
                    variant={buttonSize === size ? 'primary' : 'outline'}
                    size="sm"
                    onPress={() => setButtonSize(size)}
                    style={styles.sizeButton}
                  >
                    {size.toUpperCase()}
                  </DesignButton>
                ))}
              </View>
            </View>
          </View>

          {showAdvanced && (
            <View style={styles.advancedControls}>
              <DesignText variant="label">Color Theme</DesignText>
              <View style={styles.colorOptions}>
                {colorOptions.map((colorOption) => (
                  <DesignButton
                    key={colorOption.value}
                    variant={selectedColor === colorOption.value ? 'primary' : 'outline'}
                    size="sm"
                    onPress={() => setSelectedColor(colorOption.value)}
                    style={styles.colorButton}
                  >
                    <View style={[styles.colorDot, { backgroundColor: colorOption.color }]} />
                    {colorOption.name}
                  </DesignButton>
                ))}
              </View>
            </View>
          )}
        </DesignCard>

        {/* Interactive Buttons */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Interactive Buttons</DesignText>
          <DesignText variant="body" style={styles.sectionDescription}>
            Test different button variants and states
          </DesignText>

          <View style={styles.buttonGrid}>
            {buttonVariants.map((variant) => (
              <View key={variant} style={styles.buttonItem}>
                <DesignText variant="caption" style={styles.buttonLabel}>
                  {variant}
                </DesignText>
                <DesignButton
                  variant={variant}
                  size={buttonSize}
                  loading={buttonLoading}
                  onPress={handleButtonClick}
                  style={styles.interactiveButton}
                >
                  {variant}
                </DesignButton>
              </View>
            ))}
          </View>
        </DesignCard>

        {/* Interactive Progress */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Interactive Progress</DesignText>
          <DesignText variant="body" style={styles.sectionDescription}>
            Adjust the progress value and see different progress styles
          </DesignText>

          <View style={styles.progressContainer}>
            <DesignProgress
              value={progressValue}
              showLabel
              color={color.primary}
              style={styles.progressBar}
            />

            <View style={styles.progressControls}>
              <DesignButton
                variant="outline"
                size="sm"
                onPress={() => setProgressValue(Math.max(0, progressValue - 10))}
              >
                -10%
              </DesignButton>
              <DesignText variant="body">{progressValue}%</DesignText>
              <DesignButton
                variant="outline"
                size="sm"
                onPress={() => setProgressValue(Math.min(100, progressValue + 10))}
              >
                +10%
              </DesignButton>
            </View>

            <View style={styles.progressVariants}>
              <View style={styles.progressVariant}>
                <DesignText variant="caption">Success</DesignText>
                <DesignProgress value={75} color={color.semantic.success} showLabel />
              </View>
              <View style={styles.progressVariant}>
                <DesignText variant="caption">Warning</DesignText>
                <DesignProgress value={45} color={color.semantic.warning} showLabel />
              </View>
              <View style={styles.progressVariant}>
                <DesignText variant="caption">Error</DesignText>
                <DesignProgress value={25} color={color.semantic.error} showLabel />
              </View>
            </View>
          </View>
        </DesignCard>

        {/* Interactive Input */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Interactive Input</DesignText>
          <DesignText variant="body" style={styles.sectionDescription}>
            Type in the input field to see real-time validation and character count
          </DesignText>

          <DesignInput
            label="Your Name"
            placeholder="Enter your name"
            value={inputValue}
            onChangeText={setInputValue}
            helperText={`${inputValue.length}/50 characters`}
            error={inputValue.length > 50 ? "Maximum 50 characters allowed" : undefined}
          />

          <View style={styles.inputStats}>
            <DesignBadge variant={inputValue.length > 0 ? 'success' : 'secondary'}>
              Characters: {inputValue.length}
            </DesignBadge>
            <DesignBadge variant={inputValue.length > 20 ? 'warning' : 'secondary'}>
              {inputValue.length > 20 ? 'Getting long' : 'Good length'}
            </DesignBadge>
          </View>
        </DesignCard>

        {/* Interactive Avatar */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Interactive Avatar</DesignText>
          <DesignText variant="body" style={styles.sectionDescription}>
            Try different avatar sizes and shapes
          </DesignText>

          <View style={styles.avatarGrid}>
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
              <View key={size} style={styles.avatarItem}>
                <DesignAvatar name="User" size={size} />
                <DesignText variant="caption">{size}</DesignText>
              </View>
            ))}
          </View>

          <View style={styles.avatarShapes}>
            <View style={styles.avatarShapeItem}>
              <DesignAvatar name="Circle" variant="circle" size="lg" />
              <DesignText variant="caption">Circle</DesignText>
            </View>
            <View style={styles.avatarShapeItem}>
              <DesignAvatar name="Rounded" variant="rounded" size="lg" />
              <DesignText variant="caption">Rounded</DesignText>
            </View>
            <View style={styles.avatarShapeItem}>
              <DesignAvatar name="Square" variant="square" size="lg" />
              <DesignText variant="caption">Square</DesignText>
            </View>
          </View>
        </DesignCard>

        {/* Interactive Badges */}
        <DesignCard style={styles.section}>
          <DesignText variant="heading-3">Interactive Badges</DesignText>
          <DesignText variant="body" style={styles.sectionDescription}>
            Click badges to see them change state
          </DesignText>

          <View style={styles.badgeGrid}>
            {colorOptions.map((colorOption) => (
              <DesignBadge
                key={colorOption.value}
                variant={colorOption.value as any}
                onPress={() => Alert.alert('Badge Clicked', `${colorOption.name} badge clicked!`)}
                style={styles.interactiveBadge}
              >
                {colorOption.name}
              </DesignBadge>
            ))}
          </View>
        </DesignCard>

        {/* Component States Demo */}
        {showAdvanced && (
          <DesignCard style={styles.section}>
            <DesignText variant="heading-3">Component States</DesignText>
            <View style={styles.statesGrid}>
              <View style={styles.stateItem}>
                <DesignText variant="caption">Enabled</DesignText>
                <DesignButton variant="primary" size="sm">
                  Enabled
                </DesignButton>
              </View>
              <View style={styles.stateItem}>
                <DesignText variant="caption">Disabled</DesignText>
                <DesignButton variant="primary" size="sm" disabled>
                  Disabled
                </DesignButton>
              </View>
              <View style={styles.stateItem}>
                <DesignText variant="caption">Loading</DesignText>
                <DesignButton variant="primary" size="sm" loading>
                  Loading
                </DesignButton>
              </View>
              <View style={styles.stateItem}>
                <DesignText variant="caption">Ghost</DesignText>
                <DesignButton variant="ghost" size="sm">
                  Ghost
                </DesignButton>
              </View>
            </View>
          </DesignCard>
        )}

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
  section: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  sectionDescription: {
    color: color.text.secondary,
    marginBottom: spacing.get('lg'),
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.get('lg'),
    gap: spacing.get('lg'),
  },
  controlItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.get('sm'),
  },
  sizeButtons: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
  },
  sizeButton: {
    flex: 1,
  },
  advancedControls: {
    marginTop: spacing.get('lg'),
    gap: spacing.get('md'),
  },
  colorOptions: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    flexWrap: 'wrap',
  },
  colorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.get('xs'),
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.get('md'),
  },
  buttonItem: {
    alignItems: 'center',
    minWidth: 100,
  },
  buttonLabel: {
    marginBottom: spacing.get('xs'),
    textAlign: 'center',
  },
  interactiveButton: {
    minWidth: 80,
  },
  progressContainer: {
    gap: spacing.get('lg'),
  },
  progressBar: {
    height: 8,
  },
  progressControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressVariants: {
    gap: spacing.get('lg'),
  },
  progressVariant: {
    gap: spacing.get('sm'),
  },
  inputStats: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    marginTop: spacing.get('md'),
  },
  avatarGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  avatarItem: {
    alignItems: 'center',
    gap: spacing.get('xs'),
  },
  avatarShapes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  avatarShapeItem: {
    alignItems: 'center',
    gap: spacing.get('xs'),
  },
  badgeGrid: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    flexWrap: 'wrap',
  },
  interactiveBadge: {
    marginBottom: spacing.get('sm'),
  },
  statesGrid: {
    flexDirection: 'row',
    gap: spacing.get('md'),
    flexWrap: 'wrap',
  },
  stateItem: {
    alignItems: 'center',
    minWidth: 80,
    gap: spacing.get('xs'),
  },
  bottomSpacing: {
    height: spacing.get('xl'),
  },
});

export default InteractiveShowcase;